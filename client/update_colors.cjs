const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function walk(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walk(dirPath, callback) : callback(path.join(dir, f));
  });
}

walk(srcDir, function(filePath) {
  if (filePath.endsWith('.jsx') || filePath.endsWith('.css') || filePath.endsWith('.js')) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Safe replacements using word boundaries or specific patterns where needed
    content = content.replace(/navy/g, 'primary-navy');
    content = content.replace(/mid-blue/g, 'primary-blue');
    content = content.replace(/amber/g, 'accent-blue');
    content = content.replace(/blue-gray/g, 'bg-light');
    content = content.replace(/dark-slate/g, 'body-text');
    content = content.replace(/light-gray/g, 'muted');
    
    // Fix up border colors
    content = content.replace(/border-gray-[23]00/g, 'border-border-light');
    
    // index.css variable replacements
    content = content.replace(/--color-primary-navy: #0B2340;/, '--color-primary-navy: #001C48;');
    content = content.replace(/--color-primary-blue: #1769A5;/, '--color-primary-blue: #075AC8;');
    content = content.replace(/--color-bg-light: #F4F7FA;/, '--color-bg-light: #F5F9FF;');
    content = content.replace(/--color-accent-blue: #FFB74D;/, '--color-accent-blue: #087FF5;');
    content = content.replace(/--color-body-text: #263238;/, '--color-body-text: #475569;');
    content = content.replace(/--color-muted: #707C86;/, '--color-muted: #7C8A9F;');

    fs.writeFileSync(filePath, content, 'utf8');
  }
});

console.log("Replaced colors in src files.");
