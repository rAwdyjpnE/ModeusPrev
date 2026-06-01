const fs = require('fs');
const path = require('path');

function removeComments(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            removeComments(fullPath);
        } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            
            // Remove JSX comments {/* ... */}
            content = content.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
            
            // Remove multi-line comments /* ... */
            content = content.replace(/\/\*[\s\S]*?\*\//g, '');
            
            // Remove single line comments // ...
            // We have to be careful with URLs (http://)
            content = content.replace(/(?<!https?:)\/\/.*$/gm, '');
            
            // Clean up multiple empty lines
            content = content.replace(/\n\s*\n\s*\n/g, '\n\n');
            
            fs.writeFileSync(fullPath, content);
        }
    }
}

removeComments(path.join(__dirname, 'src'));
console.log('Comments removed from src/');
