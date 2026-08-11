const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '../public');
const THRESHOLD_BYTES = 500 * 1024; // 500KB

function getAllFiles(dirPath, arrayOfFiles) {
    const files = fs.readdirSync(dirPath);

    arrayOfFiles = arrayOfFiles || [];

    files.forEach(function (file) {
        if (fs.statSync(dirPath + '/' + file).isDirectory()) {
            arrayOfFiles = getAllFiles(dirPath + '/' + file, arrayOfFiles);
        } else {
            arrayOfFiles.push(path.join(dirPath, '/', file));
        }
    });

    return arrayOfFiles;
}

async function optimizeImages() {
    const files = getAllFiles(publicDir);
    const replacements = [];

    for (const file of files) {
        const ext = path.extname(file).toLowerCase();

        // Process WebP files that are NOT already optimized versions (avoid loop)
        if (ext === '.webp' && !file.includes('_opt.webp')) {
            try {
                const stats = fs.statSync(file);
                if (stats.size > THRESHOLD_BYTES) {
                    const relativePath = path.relative(publicDir, file).replace(/\\/g, '/');
                    console.log(`Optimizing: ${relativePath} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);

                    const dir = path.dirname(file);
                    const name = path.basename(file, ext);
                    const newFilename = `${name}_opt${ext}`;
                    const newFilePath = path.join(dir, newFilename);

                    // Resize to max 1920 AND compress
                    await sharp(file)
                        .resize({ width: 1920, withoutEnlargement: true })
                        .webp({ quality: 75, effort: 6 })
                        .toFile(newFilePath);

                    const newStats = fs.statSync(newFilePath);
                    console.log(`Generated: ${newFilename} (${(newStats.size / 1024 / 1024).toFixed(2)} MB)`);

                    replacements.push({
                        original: relativePath,
                        optimized: path.relative(publicDir, newFilePath).replace(/\\/g, '/')
                    });
                }
            } catch (err) {
                console.error(`Error processing ${file}:`, err);
            }
        }
    }

    // Output the replacement map as JSON so we can parse it
    console.log('REPLACEMENT_MAP_START');
    console.log(JSON.stringify(replacements, null, 2));
    console.log('REPLACEMENT_MAP_END');
}

optimizeImages();
