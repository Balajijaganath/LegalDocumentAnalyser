// server.js

const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { extractText } = require('./ocr');
const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const Tesseract = require('tesseract.js');
const {analyzeWithOllama} =require('../../AiModel/ollama')

const app = express();
app.use(cors());
const uploadDir = 'C:/DocumentAnalysis/uploads';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

// Multer config → stores uploaded files in /uploads
// const uploadDir = 'C:/DocumentAnalysis/uploads';
const upload = multer({ dest:uploadDir});

/**
 * SESSION 1B API
 * Purpose: Convert document → text
 * 
 */
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
  });
app.post('/api/ocr', upload.single('file'), async (req, res) => {
  try {
    // Safety check
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    // Core logic: extract text
    const text = await extractText(req.file);

    // Return ONLY readable text
    res.json({
      success: true,
      text: text
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

app.post('/api/analyze',express.json(),async(req,res)=>{
    try{
        const {content}=req.body;
        if(!content){
            return res.status(400).json({error:'Np content provided'})
        }
        const aiResult=await analyzeWithOllama(content);
        res.json({
            success:true,
            analysis:aiResult
        });
    }
    catch(error){
        res.status(500).json({
            success:false,
            error:error.message
        });
    }
});


