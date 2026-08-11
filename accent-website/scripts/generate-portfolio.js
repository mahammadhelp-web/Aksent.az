const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const PORTFOLIO_ROOT = path.join(__dirname, '../public/Portfolio');
const OUTPUT_FILE = path.join(__dirname, '../data/portfolio-generated.json');

// Consolidated Category Mappings
const CATEGORY_MAP = {
    'Branding': 'Branding',
    'Logolar': 'Logolar',
    'Layihələr/Çöl reklamları': 'Çöl reklamları',
    'Layihələr/İç məkan reklamları': 'İç məkan reklamları',
    'Layihələr/Nəqliyyat reklamları': 'Nəqliyyat reklamları',
    'Layihələr/Sərgi stendləri': 'Sərgi stendləri',
    'Layihələr/Pilonlar': 'Pilonlar',
    // Merges
    'Layihələr/Displey ve stendlər': 'İç məkan reklamları',
    'Layihələr/Prezident stendləri': 'Sərgi stendləri',
    'Layihələr/Vitrinlər': 'Çöl reklamları',
    'Layihələr/Promo məhsullar və poliqrafiya': 'İç məkan reklamları'
};

const FORCED_COLLECTIONS = [
    'Layihələr/Prezident stendləri',
    'Layihələr/Vitrinlər',
    'Layihələr/Promo məhsullar və poliqrafiya',
    'Layihələr/Displey ve stendlər'
];

async function processImage(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    if (!['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) return null;
    if (filePath.endsWith('-thumb.webp') || filePath.endsWith('-large.webp')) return null;

    const dir = path.dirname(filePath);
    const name = path.basename(filePath, ext);

    // Skip if it's not a source image 
    // (In our sanitized world, we might have converted everything to source webp? No, we just renamed)

    // Define paths
    const thumbPath = path.join(dir, `${name}-thumb.webp`);
    const largePath = path.join(dir, `${name}-large.webp`);

    // Helper to check existing or convert
    const convert = async (destPath, width, quality) => {
        if (fs.existsSync(destPath)) return destPath;
        // console.log(`Generating ${width}px: ${path.basename(destPath)}`);
        try {
            await sharp(filePath)
                .resize({ width, withoutEnlargement: true })
                .webp({ quality })
                .toFile(destPath);
            return destPath;
        } catch (err) {
            console.error(`Error converting ${filePath}:`, err);
            return null;
        }
    };

    // Parallel generation
    const [thumb, large] = await Promise.all([
        convert(thumbPath, 600, 80),
        convert(largePath, 1600, 85)
    ]);

    if (!thumb || !large) return null;

    // Return object with web paths
    const toWebPath = (p) => p.split('public')[1].replace(/\\/g, '/');
    // Ensure properly encoded URI, but if filenames are sanitized, we don't strictly need encodeURI for special chars anymore
    // Keeping it for safety.
    return {
        thumb: encodeURI(toWebPath(thumb)),
        large: encodeURI(toWebPath(large))
    };
}

// Check if file is a source image (not a generated webp)
function isSourceImage(filename) {
    const ext = path.extname(filename).toLowerCase();
    return ['.png', '.jpg', '.jpeg', '.webp'].includes(ext)
        && !filename.endsWith('-thumb.webp')
        && !filename.endsWith('-large.webp');
}

// Helper to get title from metadata
function getTitle(dirPath, fallbackName) {
    const metaPath = path.join(dirPath, 'meta.json');
    if (fs.existsSync(metaPath)) {
        try {
            const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
            if (meta.title) return meta.title;
        } catch (e) { }
    }
    // Fallback:prettify slug
    // e.g. "oic-labour-center" -> "Oic Labour Center"
    return fallbackName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

async function scanDirectory(dirPath) {
    if (!fs.existsSync(dirPath)) return { imageObjects: [], subfolders: [] };

    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    const imageObjects = [];
    const subfolders = [];

    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);
        if (entry.isDirectory()) {
            subfolders.push(entry.name);
        } else if (entry.isFile() && isSourceImage(entry.name)) {
            const processed = await processImage(fullPath);
            if (processed) {
                imageObjects.push(processed);
            }
        }
    }
    return { imageObjects, subfolders };
}

async function generate() {
    const items = [];
    let idCounter = 1;

    const addItem = (title, category, type, imageObjs, groups = []) => {
        if (imageObjs.length === 0 && groups.length === 0) return;

        // Cover is first image's thumb/large, or first group's first image
        const cover = imageObjs[0] || (groups[0]?.images[0]);

        items.push({
            id: idCounter++,
            title,
            category,
            type,
            coverImage: cover, // { thumb, large }
            images: imageObjs, // [{ thumb, large }, ...]
            groups, // [{ title, images: [{thumb, large}...] }]
            tags: []
        });
    };

    // 1. Branding (Direct Project Folders)
    const brandingRoot = path.join(PORTFOLIO_ROOT, 'Branding');
    if (fs.existsSync(brandingRoot)) {
        const { subfolders } = await scanDirectory(brandingRoot);
        for (const projectSlug of subfolders) {
            const projectPath = path.join(brandingRoot, projectSlug);
            const { imageObjects } = await scanDirectory(projectPath);

            const title = getTitle(projectPath, projectSlug);

            addItem(title, 'Branding', 'project', imageObjects);
        }
    }

    // 2. Logolar (Files in one folder)
    const logosRoot = path.join(PORTFOLIO_ROOT, 'Logolar');
    if (fs.existsSync(logosRoot)) {
        // Load metadata map
        let logoMeta = {};
        try {
            logoMeta = JSON.parse(fs.readFileSync(path.join(logosRoot, '_metadata.json'), 'utf8'));
        } catch (e) { }

        const { imageObjects } = await scanDirectory(logosRoot);

        // We need to map images back to their original titles if we want to list them as items?
        // Wait, the original script treated Logolar as ONE Item with MANY images?
        // "addItem('Logolar', 'Logolar', 'logos', imageObjects);"
        // Yes. So it's one item.
        // We don't need individual titles for the 'Logolar' ITEM itself.
        // But the ProjectIndexSection expands them: 
        // "p.images.forEach... title = fileName..."
        // The sanitize script renamed the files. So fileName is now "foo-bar.webp".
        // We need to pass the METADATA map to the frontend? 
        // OR we can embed the title in the image object?
        // The current data structure: { thumb: "...", large: "..." }
        // We can add a "caption" or "originalName" field to the image object!

        // Let's enhance scanDirectory to return objects with meta?
        // scanDirectory calls processImage which returns {thumb, large}.
        // Let's modify processImage/scanDirectory for Logolar specifically or globally?
        // If we modify global structure, we might break other things. 
        // But ProjectModal might use it.

        // Let's stick to the current structure but maybe inject the map into the Item?
        // No, let's keep it simple. The 'Logolar' category in frontend extracts title from filename.
        // If filename is slug, title is slug. "avaz.webp" -> "Avaz".
        // If we want "Avaz" properly, we can rely on simple slug-to-title conversion in frontend 
        // OR pass the lookup map.
        // Given constraints, letting the frontend Uppercase the slug is probably "Fine" for logos 
        // if we don't want to overengineer. 
        // BUT valid names were like "OİC LABOUR CENTER".
        // Slug: "oic-labour-center". Frontend: "Oic labour center". 
        // If client cares about casing, we have a problem.
        // Solution: Add a new field `imageMetadata` to the Item.

        const logoImageMeta = {};
        imageObjects.forEach(img => {
            // Extract filename from path
            // img.thumb = "/Portfolio/Logolar/foo-bar-thumb.webp"
            const baseName = decodeURI(img.thumb).split('/').pop().replace('-thumb.webp', '');
            if (logoMeta[baseName]) {
                logoImageMeta[baseName] = logoMeta[baseName];
            }
        });

        // We can't easily attach this to `imageObjects` array without changing schema.
        // Let's attach it to the ITEM.

        // Actually, let's just create ONE item for Logolar.
        const logolarItem = {
            id: idCounter++,
            title: 'Logolar',
            category: 'Logolar',
            type: 'logos',
            coverImage: imageObjects[0],
            images: imageObjects,
            groups: [],
            tags: [],
            // Custom field for logo titles lookup
            imageMap: logoImageMeta
        };
        items.push(logolarItem);
    }

    // 3. Layihələr (Categories -> Projects)
    const layihelerRoot = path.join(PORTFOLIO_ROOT, 'Layihələr');
    if (fs.existsSync(layihelerRoot)) {
        const { subfolders: categories } = await scanDirectory(layihelerRoot);

        for (const catFolder of categories) {
            const catPath = path.join(layihelerRoot, catFolder);
            // catFolder is likely still "Çöl reklamları" etc. unless we renamed them.
            // My script DID NOT rename them.

            const relKey = `Layihələr/${catFolder}`;
            const mappedCategory = CATEGORY_MAP[relKey];

            if (!mappedCategory) continue;

            if (FORCED_COLLECTIONS.includes(relKey)) {
                // This is a Collection (Items are Groups of images)
                const { subfolders: projectSubfolders } = await scanDirectory(catPath);

                // For direct images in the category root? (Usually empty or cover?)
                const { imageObjects: rootImages } = await scanDirectory(catPath);

                const groups = [];
                if (projectSubfolders.length > 0) {
                    for (const sub of projectSubfolders) {
                        const subPath = path.join(catPath, sub);
                        const { imageObjects: subImages } = await scanDirectory(subPath);

                        // Get Title for the Group from meta
                        const subTitle = getTitle(subPath, sub);

                        if (subImages.length > 0) {
                            groups.push({ title: subTitle, images: subImages });
                        }
                    }
                }

                // For collections, the Item Title is the Category Name usually?
                // "Displey ve stendlər" -> Item Title "Displey ve stendlər"
                addItem(catFolder, mappedCategory, 'collection', rootImages, groups);
            } else {
                // Standard Projects in Category
                const { subfolders: projects } = await scanDirectory(catPath);
                for (const proj of projects) {
                    const projPath = path.join(catPath, proj);
                    const { imageObjects } = await scanDirectory(projPath);

                    const title = getTitle(projPath, proj);

                    addItem(title, mappedCategory, 'project', imageObjects);
                }
            }
        }
    }

    // 4. Pilonlar (Added in new data check)
    const pilonlarRoot = path.join(PORTFOLIO_ROOT, 'Pilonlar');
    if (fs.existsSync(pilonlarRoot)) {
        const { subfolders } = await scanDirectory(pilonlarRoot);
        for (const projectSlug of subfolders) {
            const projectPath = path.join(pilonlarRoot, projectSlug);
            const { imageObjects } = await scanDirectory(projectPath);
            const title = getTitle(projectPath, projectSlug);
            addItem(title, 'Pilonlar', 'project', imageObjects);
        }
    }

    const outputContent = JSON.stringify(items, null, 2);
    fs.writeFileSync(OUTPUT_FILE, outputContent);
    console.log(`Generated ${items.length} items to ${OUTPUT_FILE}`);
}

generate().catch(console.error);
