const fs = require('fs');
const path = require('path');

const walk = dir => fs.readdirSync(dir).flatMap(f => {
    let p = path.join(dir, f);
    return fs.statSync(p).isDirectory() ? walk(p) : p.endsWith('.jsx') ? [p] : [];
});

let files = walk('src');
let changes = 0;

files.forEach(file => {
    let old = fs.readFileSync(file, 'utf8');
    let content = old;

    // clamp
    content = content.replace(/clamp\((\d+)px,\s*([0-9.]+vw),\s*(\d+)px\)/g, (m, p1, p2, p3) => {
        // Only reduce the larger headings (e.g. min > 15)
        if (parseInt(p1) > 15) {
            let min = Math.max(0, parseInt(p1) - 2);
            let max = Math.max(0, parseInt(p3) - 2);
            return `clamp(${min}px, ${p2}, ${max}px)`;
        }
        return m;
    });

    if (old !== content) {
        fs.writeFileSync(file, content);
        changes++;
        console.log('Updated', file);
    }
});
console.log('Modified', changes, 'files');
