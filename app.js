(() => {
  const $ = id => document.getElementById(id);
  const source = $('sourceCode'), fileInput = $('fileInput'), dropZone = $('dropZone');
  const output = $('outputCode'), empty = $('outputEmpty'), run = $('obfuscateBtn'), download = $('downloadBtn'), copy = $('copyBtn');
  let outputText = '', loadedFileName = '';
  const MAX_BYTES = 40 * 1024 * 1024;
  function message(text, type='') { const el=$('message'); el.textContent=text; el.className='message '+type; }
  function updateCount(){ $('inputCount').textContent = source.value.length.toLocaleString()+' characters'; }
  function setFile(file){
    if(!file)return;
    if(file.size>MAX_BYTES){message('File exceeds the 40 MB upload limit.','');fileInput.value='';return;}
    if(!/\.(lua|luau)$/i.test(file.name)){message('Please choose a .lua or .luau file.');return;}
    const reader=new FileReader();
    reader.onload=()=>{source.value=String(reader.result||'');loadedFileName=file.name;$('fileName').textContent=file.name+' · '+(file.size/1024/1024).toFixed(2)+' MB';updateCount();message('File loaded successfully.','success');};
    reader.onerror=()=>message('Could not read this file. Try another file.');
    reader.readAsText(file);
  }
  $('browseBtn').addEventListener('click',()=>fileInput.click());
  fileInput.addEventListener('change',e=>setFile(e.target.files[0]));
  ['dragenter','dragover'].forEach(ev=>dropZone.addEventListener(ev,e=>{e.preventDefault();dropZone.classList.add('drag')}));
  ['dragleave','drop'].forEach(ev=>dropZone.addEventListener(ev,e=>{e.preventDefault();dropZone.classList.remove('drag')}));
  dropZone.addEventListener('drop',e=>setFile(e.dataTransfer.files[0]));
  source.addEventListener('input',()=>{loadedFileName='';$('fileName').textContent='';updateCount();});
  $('clearBtn').addEventListener('click',()=>{source.value='';loadedFileName='';$('fileName').textContent='';fileInput.value='';updateCount();message('Input cleared.');});
  run.addEventListener('click',()=>{
    const code=source.value;
    if(!code.trim()){message('Paste your Lua/Luau code or upload a .lua file.');return;}
    if(new Blob([code]).size>MAX_BYTES){message('Input exceeds the 40 MB limit.');return;}
    if(!window.AZTObfuscator){message('The obfuscation engine did not load. Check your internet connection and refresh.');return;}
    run.disabled=true;run.querySelector('span:first-child').textContent='Obfuscating...';message('Processing locally in your browser.');
    setTimeout(()=>{
      try{
        const result=window.AZTObfuscator.obfuscate(code,{rc4Layers:3,enableLazyConstants:true,enableChecksum512:true,enableAstRCRuntime:true,minifyOutput:true});
        outputText=result.code;output.innerHTML='';const codeEl=document.createElement('code');codeEl.textContent=outputText;output.appendChild(codeEl);empty.classList.add('hidden');
        $('outputCount').textContent=outputText.length.toLocaleString()+' characters';$('outputStatus').textContent='Completed in '+result.elapsedMs.toFixed(2)+' ms';copy.disabled=false;download.disabled=false;message('Obfuscation completed successfully.','success');
      }catch(err){outputText='';message('Obfuscation failed: '+(err&&err.message?err.message:String(err)));console.error(err);}
      finally{run.disabled=false;run.querySelector('span:first-child').textContent='Obfuscate code';}
    },30);
  });
  copy.addEventListener('click',async()=>{if(!outputText)return;try{await navigator.clipboard.writeText(outputText);message('Output copied to clipboard.','success');}catch(e){message('Clipboard access unavailable. Select and copy the output manually.');}});
  download.addEventListener('click',()=>{if(!outputText)return;const blob=new Blob([outputText],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=(loadedFileName?loadedFileName.replace(/\.(lua|luau)$/i,''):'fluxion-obfuscated')+'.obfuscated.lua';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);});
  updateCount();
})();