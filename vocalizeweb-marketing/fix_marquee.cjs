const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'pages', 'FeaturesPage.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// ── Fix 1: Replace the outer feature-ticker style block ──────────────────────
// Remove overflow:'hidden', padding:'0 24px' and update mask to 17px lighter
const oldOuterStyle = /style=\{\s*\{\s*\n\s+position: 'relative',\s*\n\s+boxSizing: 'border-box',\s*\n\s+overflow: 'hidden',\s*\n\s+padding: '0 24px',\s*\n\s+WebkitMaskImage: '[^']*',\s*\n\s+maskImage: '[^']*',\s*\n\s+\}\}/;

const newOuterStyle = `style={{
                position: 'relative',
                boxSizing: 'border-box',
                WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0.25) 0px, black 17px, black calc(100% - 17px), rgba(0,0,0,0.25) 100%)',
                maskImage: 'linear-gradient(to right, rgba(0,0,0,0.25) 0px, black 17px, black calc(100% - 17px), rgba(0,0,0,0.25) 100%)',
            }}`;

// ── Fix 2: Replace inner div — add overflow:hidden, remove minWidth ──────────
const oldInnerDiv = /\<div style=\{\{\s*\n\s+width: '100%',\s*\n\s+boxSizing: 'border-box',\s*\n\s+\}\}\>/;

const newInnerDiv = `<div style={{
                overflow: 'hidden',
                width: '100%',
                boxSizing: 'border-box',
            }}>`;

// ── Fix 3: Remove minWidth from marquee div ──────────────────────────────────
const oldMarqueeMinWidth = /\s+minWidth: '100%',\n/;

let changed = false;

if (oldOuterStyle.test(content)) {
    content = content.replace(oldOuterStyle, newOuterStyle);
    console.log('✅ Fixed outer style (mask + removed overflow/padding)');
    changed = true;
} else {
    console.log('⚠️  Outer style pattern not matched');
}

if (oldInnerDiv.test(content)) {
    content = content.replace(oldInnerDiv, newInnerDiv);
    console.log('✅ Fixed inner div (added overflow:hidden)');
    changed = true;
} else {
    console.log('⚠️  Inner div pattern not matched');
}

if (oldMarqueeMinWidth.test(content)) {
    content = content.replace(oldMarqueeMinWidth, '\n');
    console.log('✅ Removed minWidth from marquee');
    changed = true;
} else {
    console.log('ℹ️  minWidth already absent or not matched');
}

if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('✅ File saved successfully');
} else {
    console.log('❌ No changes written — check patterns above');
}
