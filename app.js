async function uploadFile(event) {
    event.preventDefault(); 
    try{
    const file = document.getElementById('fileInput').files[0];
    if (!file) return alert("Select a file");
    
  
    document.getElementById('status').innerText = "Processing OCR...";
  
    const formData = new FormData();
    formData.append("file", file);
  
    // OCR API
    const ocrRes = await fetch('http://localhost:3000/api/ocr', {
      method: 'POST',
      body: formData
    });
  
    const ocrData = await ocrRes.json();
    document.getElementById('ocrText').innerText = ocrData.text;
  
    document.getElementById('status').innerText = "Analyzing with AI...";
  
    // AI Analysis
    const aiRes = await fetch('http://localhost:3000/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content:ocrData.text})
    });
    // ocrData.text
    const aiData = await aiRes.json();
    renderAnalysis(aiData);
  
    document.getElementById('status').innerText = "Completed";
}
catch(error){
    console.error("ERROR:", error);
    alert("Something failed. Check console.");
}
  }
  function renderAnalysis(data) {
    const container = document.getElementById('analysis');
    container.innerHTML = '';
    console.log("AI DATA:", data);
  
    if (!data || !data.analysis) {
      container.innerText = 'No analysis available';
      return;
    }
  
    container.innerHTML = `
      <div class="ai-box">
        ${data.analysis.replace(/\n/g, '<br>')}
      </div>
    `;
  }
  
  
  