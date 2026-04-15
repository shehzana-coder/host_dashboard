const fs = require('fs');


const files = fs.readdirSync('e:/host_dashboard/vocalizeweb-marketing/src/pages/');

files.forEach(file => {
    if (!file.endsWith('.jsx')) return;
    const path = 'e:/host_dashboard/vocalizeweb-marketing/src/pages/' + file;
    let content = fs.readFileSync(path, 'utf8');
    let changed = false;

    // We want to remove any `const SK = { ... };` or `const C = { ... };` that spans multiple lines
    // and replace them with imports if necessary.
    
    // 1. Remove local SK definition
    const skRegex = /(?:\/\/[^\n]*\n)*const SK\s*=\s*\{[\s\S]*?\n\};\n/g;
    if (skRegex.test(content)) {
        content = content.replace(skRegex, '');
        changed = true;
    }

    // 2. Remove local C definition just in case
    const cRegex = /(?:\/\/[^\n]*\n)*const C\s*=\s*\{[\s\S]*?\n\};\n/g;
    if (cRegex.test(content)) {
        content = content.replace(cRegex, '');
        changed = true;
    }

    // Replace var(--font-body) and var(--font-display)
    if (content.includes('var(--font-')) {
        content = content.replace(/var\(--font-body\)/g, 'Roboto, sans-serif');
        content = content.replace(/var\(--font-display\)/g, 'Roboto, sans-serif');
        content = content.replace(/var\(--font-mono\)/g, 'monospace');
        changed = true;
    }
    
    // Clean up duplicate SK imports or add it if missing and used
    if (content.includes('SK.') && !content.includes('import { SK }')) {
        content = content.replace(/(import React[^;\n]*;?\n)/, `$1import { SK } from '../styles/tokens';\n`);
        changed = true;
    }

    // Replace C. with SK. conditionally for simple text colors (like C.textPrimary -> SK.textDark)
    // Actually, C could be still imported from tokens, but SK should be unified.
    // If we want to replace C entirely with SK:
    if (content.includes('C.')) {
        content = content.replace(/C\.white/g, 'SK.white');
        content = content.replace(/C\.black/g, 'SK.navy');
        content = content.replace(/C\.textPrimary/g, 'SK.textDark');
        content = content.replace(/C\.textSecondary/g, 'SK.textDarkMut');
        content = content.replace(/C\.surfaceMain/g, 'SK.sky50');
        content = content.replace(/C\.surfaceAlt/g, 'SK.sky100');
        content = content.replace(/C\.border/g, 'SK.borderDark');
        content = content.replace(/C\.bgAlt/g, 'SK.sky50');
        changed = true;
    }

    if (changed) {
        fs.writeFileSync(path, content, 'utf8');
        console.log('Audited', path);
    }
});
