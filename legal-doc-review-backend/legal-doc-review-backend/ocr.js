// ocr.js

const fs = require('fs');
const pdfParse = require('pdf-parse');
const Tesseract = require('tesseract.js');

/**
 * Decides how to extract text based on file type
 */
async function extractText(file) {
    if (!file || !file.path) {
        throw new Error('Invalid file');
      }
      if (file.mimetype && file.mimetype.includes('pdf')) {
        const dataBuffer = fs.readFileSync(file.path);
        const pdfData = await pdfParse(dataBuffer);
        fs.unlinkSync(file.path); // cleanup
        return pdfData.text;
      }

  // CASE 2: Image file (PNG, JPG, etc.)
  const result = await Tesseract.recognize(
    file.path,
    'eng',        // English language
    { logger: () => {} }
  );

  return result.data.text;
}

module.exports = { extractText };
