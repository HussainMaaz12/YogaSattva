import fs from 'fs';
import path from 'path';
import https from 'https';

// Helper to safely get all files
function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(filePath));
    } else if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.js') || file.endsWith('.jsx')) {
      results.push(filePath);
    }
  });
  return results;
}

const PUBLIC_IMG_DIR = path.join(process.cwd(), 'public', 'images');
if (!fs.existsSync(PUBLIC_IMG_DIR)) {
  fs.mkdirSync(PUBLIC_IMG_DIR, { recursive: true });
}

function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return downloadImage(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: ${res.statusCode}`));
        return;
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
      file.on('error', (err) => {
        fs.unlink(dest, () => {});
        reject(err);
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

async function run() {
  const srcDir = path.join(process.cwd(), 'src');
  const files = walk(srcDir);
  const regex = /https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9\-]+(\?[^"'\s]+)?/g;
  
  const uniqueUrls = new Set();
  
  // Find all URLs
  files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const matches = content.match(regex);
    if (matches) {
      matches.forEach(m => uniqueUrls.add(m));
    }
  });
  
  console.log(`Found ${uniqueUrls.size} unique Unsplash URLs.`);
  
  const urlToLocal = {};
  
  let i = 1;
  for (const url of uniqueUrls) {
    // Extract photo ID
    const match = url.match(/photo-([a-zA-Z0-9\-]+)/);
    if (!match) continue;
    
    const photoId = match[1];
    const filename = `unsplash-${photoId}.jpg`;
    const dest = path.join(PUBLIC_IMG_DIR, filename);
    const localPath = `/images/${filename}`;
    urlToLocal[url] = localPath;
    
    if (!fs.existsSync(dest)) {
      console.log(`[${i}/${uniqueUrls.size}] Downloading ${photoId}...`);
      try {
        await downloadImage(url, dest);
      } catch (err) {
        console.error(`Failed to download ${url}:`, err);
      }
    } else {
      console.log(`[${i}/${uniqueUrls.size}] Skipped ${photoId} (already exists)`);
    }
    i++;
  }
  
  console.log('Replacing URLs in source files...');
  let filesModified = 0;
  
  files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;
    
    // Sort by longest first to avoid partial replacements if there are overlapping URLs
    const sortedUrls = Object.keys(urlToLocal).sort((a, b) => b.length - a.length);
    
    for (const url of sortedUrls) {
      // Escape for regex, or just use string split/join
      content = content.split(url).join(urlToLocal[url]);
    }
    
    if (content !== original) {
      fs.writeFileSync(file, content, 'utf8');
      filesModified++;
    }
  });
  
  console.log(`Done! Modified ${filesModified} files.`);
}

run().catch(console.error);
