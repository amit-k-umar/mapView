const fs = require('fs');
const path = require('path');

const nanniesFile = path.join(__dirname, 'public/data/nannies.json');
const parentsFile = path.join(__dirname, 'public/data/parents.json');

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function trimFile(filePath, maxCount) {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    const json = JSON.parse(data);
    
    if (Array.isArray(json)) {
      shuffleArray(json);
      const trimmed = json.slice(0, maxCount);
      fs.writeFileSync(filePath, JSON.stringify(trimmed, null, 4));
      console.log(`Trimmed ${filePath} down to ${trimmed.length} records.`);
    } else {
      console.error(`${filePath} is not an array`);
    }
  } catch (err) {
    console.error(`Error processing ${filePath}:`, err);
  }
}

trimFile(nanniesFile, 40);
trimFile(parentsFile, 100);
