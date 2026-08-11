const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// 1. Define the images to optimize based on our analysis of data/services.ts
// We could parse the file, but it's easier to just list the files we saw were used or exist in the directories.
// The user has a pattern of folders in public/services/. 
// I will walk public/services and optimize ALL webp images found there to a standard size/quality.
// I will skip files that already have '_final' in them to avoid loops if re-run.

const publicDir = path.join(__dirname, '../public/services');
const MAX_WIDTH = 1000;
const QUALITY = 75;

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
    console.log("Starting optimization...");
    const files = getAllFiles(publicDir);

    for (const file of files) {
        if (!file.endsWith('.webp')) continue;
        if (file.includes('_final')) continue; // Skip already optimized outputs

        const dir = path.dirname(file);
        const name = path.basename(file, '.webp');

        // We will create a new file with _final suffix
        // If the file was 'hero.webp', we make 'hero_final.webp'
        // If it was 'hero_opt.webp', we make 'hero_opt_final.webp' -> clearer to just replace the base name if we can,
        // but to update services.ts safely, let's just append _final.

        const outputName = path.join(dir, `${name}_final.webp`);

        try {
            const metadata = await sharp(file).metadata();

            // Only resize if width is larger than MAX_WIDTH
            let pipeline = sharp(file);
            if (metadata.width > MAX_WIDTH) {
                console.log(`Resizing ${path.basename(file)} from ${metadata.width} to ${MAX_WIDTH}`);
                pipeline = pipeline.resize({ width: MAX_WIDTH });
            } else {
                console.log(`Processing ${path.basename(file)} (width ${metadata.width} <= ${MAX_WIDTH})`);
            }

            await pipeline
                .webp({ quality: QUALITY })
                .toFile(outputName);

            console.log(`Saved: ${outputName}`);
        } catch (err) {
            console.error(`Error processing ${file}:`, err);
        }
    }
    console.log("Optimization complete.");
}

optimizeImages();
