const fs = require('fs');

const SK_IMPORT = `import { SK } from '../styles/tokens';\n`;

function refactorFile(path) {
    let content = fs.readFileSync(path, 'utf8');

    // Remove local constants
    content = content.replace(/\/\/ ── Palette[^\n]*\n(?:const [A-Z_]+\s*=\s*'[^']+';\s*\n)+/g, '');
    
    // Replace font variables
    content = content.replace(/var\(--font-body\)/g, 'Roboto, sans-serif');
    content = content.replace(/var\(--font-display\)/g, 'Roboto, sans-serif');
    content = content.replace(/var\(--font-mono\)/g, 'monospace');

    // Replace color variables mapping
    // Pure blue mapping to SK colors
    content = content.replace(/\bB\b/g, 'SK.sky500');
    content = content.replace(/\bBD\b/g, 'SK.sky400');
    content = content.replace(/\bBL\b/g, 'SK.sky50');
    content = content.replace(/\bBB\b/g, 'SK.sky200');
    content = content.replace(/\bW\b/g, 'SK.white');
    content = content.replace(/\bN\b/g, 'SK.textDark');
    content = content.replace(/\bM\b/g, 'SK.textDarkMut');
    content = content.replace(/\bS\b/g, 'SK.sky100');
    content = content.replace(/\bE\b/g, 'SK.borderDark');

    // Also replace hardcoded pure blues inline if any
    content = content.replace(/'#3b82f6'/g, 'SK.sky500');
    content = content.replace(/'#2563eb'/g, 'SK.sky400');
    content = content.replace(/'#eff6ff'/g, 'SK.sky50');
    content = content.replace(/'#bfdbfe'/g, 'SK.sky200');
    
    // Pricing page has some specific hardcoded colors
    content = content.replace(/'#0f2968'/g, 'SK.navy');
    content = content.replace(/'#1a3a82'/g, 'SK.navyMid');
    content = content.replace(/'#0d1f4e'/g, 'SK.deepNavy');
    content = content.replace(/'#185fa5'/g, 'SK.sky500');
    content = content.replace(/'#4a6fa5'/g, 'SK.textDarkMut');
    content = content.replace(/'#1e3a6e'/g, 'SK.textDarkSub');
    content = content.replace(/'#93c5fd'/g, 'SK.sky300');
    content = content.replace(/rgba\(59,130,246,/g, 'rgba(14,165,233,');
    content = content.replace(/rgba\(13,31,78,/g, 'rgba(8,21,38,');
    content = content.replace(/rgba\(147,197,253,/g, 'rgba(125,211,252,');
    
    // Add import if not exists
    if (!content.includes('import { SK }')) {
        content = content.replace(/(import React[^;\n]*;?\n)/, `$1${SK_IMPORT}`);
    }

    // specific to hero / top section linear gradients
    content = content.replace(/background:\s*SK\.white,\s*padding:\s*'100px 0 80px'/g, "background: `linear-gradient(160deg, ${SK.navy} 0%, ${SK.navyMid} 50%, ${SK.deepNavy} 100%)`, padding: '100px 0 80px'");

    fs.writeFileSync(path, content, 'utf8');
    console.log('Refactored', path);
}

['src/pages/AboutPage.jsx', 'src/pages/ContactPage.jsx', 'src/pages/PricingPage.jsx', 'src/pages/FeaturesPage.jsx', 'src/pages/DemoPage.jsx', 'src/pages/LoginPage.jsx', 'src/pages/SignupPage.jsx'].forEach(p => {
    try {
        refactorFile('e:/host_dashboard/vocalizeweb-marketing/' + p);
    } catch (e) {
        console.error('Error on', p, e.message);
    }
});
