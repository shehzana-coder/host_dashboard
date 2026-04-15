const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        const dirPath = path.join(dir, f);
        const isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
    });
}

const colorMap = [
    { target: /'linear-gradient\(135deg, #0ea5e9 0%, #38bdf8 100%\)'/g, replace: "'linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)'" },
    { target: /'linear-gradient\(90deg, #0ea5e9, #38bdf8\)'/g, replace: "'linear-gradient(90deg, ${SK.sky500}, ${SK.sky400})'" },
    { target: /'linear-gradient\(180deg, #0ea5e9 0%, #38bdf8 100%\)'/g, replace: "'linear-gradient(180deg, ${SK.sky500} 0%, ${SK.sky400} 100%)'" },
    
    // Header/Footer specific gradients
    { target: /'linear-gradient\(135deg, #3b82f6 0%, #6366f1 100%\)'/g, replace: "'linear-gradient(135deg, ${SK.sky500} 0%, ${SK.sky400} 100%)'" },
    { target: /'linear-gradient\(160deg, #0d1f4e 0%, #0f2968 50%, #0a1a3d 100%\)'/g, replace: "'linear-gradient(160deg, ${SK.navy} 0%, ${SK.navyMid} 50%, ${SK.deepNavy} 100%)'" },
    { target: /'linear-gradient\(155deg, #0f2968 0%, #1a3a82 60%, #0d1f4e 100%\)'/g, replace: "'linear-gradient(155deg, ${SK.navy} 0%, ${SK.navyMid} 60%, ${SK.deepNavy} 100%)'" },
    { target: /'linear-gradient\(180deg, #f0f6ff 0%, #e8f1fd 100%\)'/g, replace: "'linear-gradient(180deg, ${SK.sky50} 0%, ${SK.sky100} 100%)'" },
    { target: /'linear-gradient\(180deg, #f0f6ff 0%, #e8f1fd 60%, #fff 100%\)'/g, replace: "'linear-gradient(180deg, ${SK.sky50} 0%, ${SK.sky100} 60%, ${SK.white} 100%)'" },
    { target: /'linear-gradient\(90deg, #3b82f6, #6366f1\)'/g, replace: "'linear-gradient(90deg, ${SK.sky500}, ${SK.sky400})'" },

    { target: /'#0ea5e9'/g, replace: "SK.sky500" },
    { target: /'#38bdf8'/g, replace: "SK.sky400" },
    { target: /'#3b82f6'/g, replace: "SK.sky500" },
    { target: /'#185fa5'/g, replace: "SK.sky500" },
    
    { target: /'#1e3a6e'/g, replace: "SK.textDarkSub" },
    { target: /'#4a6fa5'/g, replace: "SK.textDarkMut" },
    { target: /'#0d1f4e'/g, replace: "SK.deepNavy" },
    { target: /'#0a1a3d'/g, replace: "SK.deepNavy" },
    { target: /'#0f2968'/g, replace: "SK.navy" },
    { target: /'#1a3a82'/g, replace: "SK.navyMid" },
    
    { target: /'#f0f6ff'/g, replace: "SK.sky50" },
    { target: /'#e8f1fd'/g, replace: "SK.sky100" },
    { target: /'#e0f2fe'/g, replace: "SK.sky100" },
    
    { target: /'#ffffffff'/g, replace: "SK.white" },
    { target: /'#ffffff'/g, replace: "SK.white" },
    { target: /'#fff'/g, replace: "SK.white" },
    { target: /"#fff"/g, replace: "SK.white" },

    // RGBA proxies
    { target: /rgba\(59,130,246,/g, replace: "rgba(14,165,233," },
    { target: /rgba\(13,31,78,/g, replace: "rgba(8,21,38," },
    { target: /rgba\(147,197,253,/g, replace: "rgba(125,211,252," },

    // Fonts for layout
    { target: /var\(--font-body\)/g, replace: "Roboto, sans-serif" },
    { target: /var\(--font-display\)/g, replace: "Roboto, sans-serif" },
];

walkDir('e:/host_dashboard/vocalizeweb-marketing/src/', (file) => {
    if (!file.endsWith('.jsx')) return;
    
    let content = fs.readFileSync(file, 'utf8');
    let originalContent = content;

    // Apply color replacements
    colorMap.forEach(({ target, replace }) => {
        // We only use template literals when replacing gradients since we need ${}
        if (replace.includes('${') && !replace.startsWith('`')) {
            replace = '`' + replace.substring(1, replace.length - 1) + '`';
        }
        content = content.replace(target, replace);
    });
    
    if (content !== originalContent) {
        // Ensure SK is imported if we injected SK.
        if (content.includes('SK.') && !content.includes('import { SK }') && !content.includes('const SK =')) {
            content = content.replace(/(import React[^;\n]*;?\n)/, "$1import { SK } from '../styles/tokens';\n");
            // If it still didn't find React, try just pushing it to the top
            if (!content.includes('import { SK }')) {
                content = "import { SK } from '../styles/tokens';\n" + content;
            }
        }
        
        fs.writeFileSync(file, content, 'utf8');
        console.log('Fixed colors in', file);
    }
});
