const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '../public');

// Only resize WebP images
const extensions = ['.webp'];
const MAX_WIDTH = 1920;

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

async function resizeImages() {
    const files = getAllFiles(publicDir);

    for (const file of files) {
        const ext = path.extname(file).toLowerCase();

        if (extensions.includes(ext)) {
            try {
                const metadata = await sharp(file).metadata();

                if (metadata.width > MAX_WIDTH) {
                    console.log(`Resizing: ${file} (${metadata.width}px -> ${MAX_WIDTH}px)`);

                    // Resize effectively by reading, resizing, and writing back
                    // We use a temp file to avoid issues reading/writing same file
                    const tempFile = file + '.tmp';

                    await sharp(file)
                        .resize({ width: MAX_WIDTH })
                        .toFile(tempFile);

                    fs.renameSync(tempFile, file);
                    console.log(`Done: ${file}`);
                } else {
                    // console.log(`Skipping (size ok): ${file}`);
                }
            } catch (err) {
                console.error(`Error processing ${file}:`, err);
            }
        }
    }
}

resizeImages();
