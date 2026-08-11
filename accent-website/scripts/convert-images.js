const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '../public');

// Supported extensions to convert from
const extensions = ['.png', '.jpg', '.jpeg'];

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

async function convertImages() {
    const files = getAllFiles(publicDir);

    for (const file of files) {
        const ext = path.extname(file).toLowerCase();

        if (extensions.includes(ext)) {
            const dir = path.dirname(file);
            const name = path.basename(file, ext);
            const outputName = path.join(dir, `${name}.webp`);

            console.log(`Converting: ${file} -> ${outputName}`);

            try {
                await sharp(file)
                    .webp({ quality: 80 }) // consistent quality
                    .toFile(outputName);
                console.log(`Success: ${outputName}`);
            } catch (err) {
                console.error(`Error converting ${file}:`, err);
            }
        }
    }
}

convertImages();
