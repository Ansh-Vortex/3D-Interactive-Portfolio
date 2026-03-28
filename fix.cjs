const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    if (fs.statSync(dirPath).isDirectory()) {
      walkDir(dirPath, callback);
    } else {
      if(dirPath.endsWith('.tsx') || dirPath.endsWith('.ts')) {
        callback(dirPath);
      }
    }
  });
}

const targetDir = 'c:\\Users\\HP\\OneDrive\\Desktop\\Portolfio\\merged-portfolio\\src';

walkDir(targetDir, (filePath) => {
  let content = fs.readFileSync(filePath, 'utf-8');
  let originalContent = content;

  // Remove "use client" and 'use client'
  content = content.replace(/['"]use client['"];?\n?/g, '');

  // Replace `import Image from "next/image";`
  content = content.replace(/import Image from ["']next\/image["'];?\n?/g, '');
  
  // Replace `<Image ... />` with `<img ... />`
  // A simplistic replace that just changes Image to img
  content = content.replace(/<Image/g, '<img');
  content = content.replace(/<\/Image>/g, '</img>');

  // Replace `import Link from "next/link";`
  content = content.replace(/import Link from ["']next\/link["'];?\n?/g, '');

  thisIsAtrick = 0; // dummy line

  // Replace `<Link href=...>` with `<a href=...>`
  content = content.replace(/<Link/g, '<a');
  content = content.replace(/<\/Link>/g, '</a>');

  // Replace `@/components/` and `@/lib/` and `@/data/` with relative imports where needed.
  // We can just rely on Vite's alias or use relative paths.
  // Actually, setting up Vite alias is better! Let's just do that in vite.config.ts.

  if(content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Updated ${filePath}`);
  }
});
