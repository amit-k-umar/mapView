const fs = require('fs');
const path = require('path');

const nanniesFile = path.join(__dirname, 'public/data/nannies.json');
const parentsFile = path.join(__dirname, 'public/data/parents.json');

function maskPII(obj) {
  if (Array.isArray(obj)) {
    obj.forEach(maskPII);
  } else if (obj !== null && typeof obj === 'object') {
    for (const key in obj) {
      if (
        key === 'phoneNumber' || 
        key === 'emailId' || 
        key === 'email' || 
        key === 'aadhaarNumber' || 
        key === 'panNumber' || 
        key === 'voterNumber' || 
        key === 'emergencyContact'
      ) {
        if (typeof obj[key] === 'string' && obj[key].length > 0) {
          obj[key] = '***';
        } else if (obj[key] !== null) {
          // If it's not null but not a string, maybe still convert to *** if it's PII
          if (key === 'emergencyContact' || key === 'phoneNumber' || key === 'aadhaarNumber') {
             obj[key] = '***';
          }
        }
      } else {
        maskPII(obj[key]);
      }
    }
  }
}

function processFile(filePath) {
  try {
    const data = fs.readFileSync(filePath, 'utf8');
    const json = JSON.parse(data);
    maskPII(json);
    fs.writeFileSync(filePath, JSON.stringify(json, null, 4));
    console.log(`Processed ${filePath}`);
  } catch (err) {
    console.error(`Error processing ${filePath}:`, err);
  }
}

processFile(nanniesFile);
processFile(parentsFile);
