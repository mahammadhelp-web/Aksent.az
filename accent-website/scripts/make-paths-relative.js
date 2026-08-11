const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '../out');

function getAllHtmlFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            getAllHtmlFiles(filePath, fileList);
        } else {
            if (path.extname(file) === '.html') {
                fileList.push(filePath);
            }
        }
    });
    return fileList;
}

function getRelativePrefix(filePath) {
    const relativePath = path.relative(outDir, filePath);
    const depth = relativePath.split(path.sep).length - 1;
    if (depth === 0) return './';
    return '../'.repeat(depth);
}

function processHtmlFiles() {
    if (!fs.existsSync(outDir)) {
        console.error('Out directory not found!');
        process.exit(1);
    }

    const htmlFiles = getAllHtmlFiles(outDir);
    console.log(`Found ${htmlFiles.length} HTML files to process.`);

    htmlFiles.forEach(file => {
        let content = fs.readFileSync(file, 'utf8');
        const prefix = getRelativePrefix(file);

        // Replace absolute paths starting with / with relative paths
        // Targets: href="/...", src="/...", action="/..."
        // Exclude: // (protocol relative), https://, http://, data:

        // We use a regex that matches href=" or src=" followed by / (but not /)
        const regex = /(href|src|action)=(["'])(\/(?!\/)[^"']*)\2/g;

        content = content.replace(regex, (match, attr, quote, pathValue) => {
            // pathValue starts with /
            // Remove the leading / and prepend prefix
            const relativePath = prefix + pathValue.substring(1);
            return `${attr}=${quote}${relativePath}${quote}`;
        });

        // Also handle srcset which might have multiple URLs
        // srcset="/_next/... 1x, /_next/... 2x"
        // This is more complex. Simple regex for srcset:
        const srcsetRegex = /srcset=(["'])([^"']*)\1/g;
        content = content.replace(srcsetRegex, (match, quote, val) => {
            const parts = val.split(',').map(part => {
                part = part.trim();
                const [url, desc] = part.split(/\s+/);
                if (url && url.startsWith('/') && !url.startsWith('//')) {
                    const relativeUrl = prefix + url.substring(1);
                    return desc ? `${relativeUrl} ${desc}` : relativeUrl;
                }
                return part;
            });
            return `srcset=${quote}${parts.join(', ')}${quote}`;
        });

        // Handle inline styles with url('...')
        // CSS in HTML (style tags) or style attributes?
        // <div style="background-image: url('/...')" 
        // Usually rare in Next.js output (mostly classes), but good to handle.
        // Simplifying: skipping detailed inline style parsing for now unless needed.

        fs.writeFileSync(file, content);
        console.log(`Processed: ${path.relative(outDir, file)} (Prefix: ${prefix})`);
    });

    console.log('All HTML files processed to use relative paths.');
}

processHtmlFiles();
