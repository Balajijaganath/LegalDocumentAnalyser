// const fetch = require('node-fetch'); // or global fetch if Node 18+
async function analyzeWithOllama(text) {
    //  text="This agreement can be terminated with 30 days notice."
    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama3",
        prompt: `You are a legal document analyzer.
  
  Extract:
  1. Important clauses
  2. Risks
  3. Summary
  
  Document:
  ${text}`,
        stream: false
      })
    });
  
    const data = await response.json();
    return data.response;
  }
  module.exports={analyzeWithOllama};