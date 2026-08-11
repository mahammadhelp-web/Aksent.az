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

    for (const file of files) {
        const ext = path.extname(file).toLowerCase();

        if (ext === '.webp') {
            try {
                const stats = fs.statSync(file);
                if (stats.size > THRESHOLD_BYTES) {
                    console.log(`Optimizing: ${file} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);

                    const tempFile = file + '.tmp';

                    // Resize to max 1920 (ensure it hasn't slipped through) AND compress
                    await sharp(file)
                        .resize({ width: 1920, withoutEnlargement: true })
                        .webp({ quality: 75, effort: 6 }) // lower quality, higher effort (better compression)
                        .toFile(tempFile);

                    const newStats = fs.statSync(tempFile);
                    console.log(`Result: ${(newStats.size / 1024 / 1024).toFixed(2)} MB`);

                    fs.renameSync(tempFile, file);
                }
            } catch (err) {
                console.error(`Error processing ${file}:`, err);
            }
        }
    }
}

optimizeImages();
