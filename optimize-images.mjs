import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const inputDir = path.join(process.cwd(), 'public', 'landscape');
const outputDir = path.join(process.cwd(), 'public', 'landscape-optimized');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const files = fs.readdirSync(inputDir).filter(f => f.endsWith('.jpg') || f.endsWith('.png'));

// We should map the files preserving their logical order based on the original names
// The original names seem to have numbers like KSP02404, KSP02409...
files.sort(); 

const newImages = [];

async function processImages() {
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const inputPath = path.join(inputDir, file);
    
    // Slugify filename: gym-01.webp, gym-02.webp
    const slugName = `gym-${String(i + 1).padStart(2, '0')}.webp`;
    const outputPath = path.join(outputDir, slugName);
    
    console.log(`Optimizing ${file} -> ${slugName}`);
    
    await sharp(inputPath)
      .resize(1600, null, { withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outputPath);
      
    newImages.push(slugName);
  }
  
  console.log('Optimization complete. New array for HeroSection.jsx:');
  console.log(JSON.stringify(newImages, null, 2));
}

processImages().catch(console.error);
