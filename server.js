import express from "express";
import multer from "multer";

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => file.mimetype?.startsWith("image/") ? cb(null, true) : cb(new Error("Sube una imagen."))
});

const page = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#080d18"><title>CLASH AI</title>
<style>
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at top,#17365a,#080d18 55%);color:#f4f7fb;font-family:-apple-system,BlinkMacSystemFont,sans-serif}main{max-width:520px;margin:auto;padding:25px 16px 40px}.head{text-align:center;padding:12px 0 22px}.tag{color:#f4c65e;letter-spacing:.25em;font-size:11px;font-weight:800}.brand{font-size:36px;font-weight:950;margin:8px}.brand span{color:#28a9ff}.sub{color:#9aabc2;font-size:11px;letter-spacing:.12em}.card{background:linear-gradient(150deg,#142238,#0e1727);border:1px solid #24344d;border-radius:18px;padding:17px;margin:12px 0}h2{font-size:16px;margin:0 0 8px}.muted{color:#9aabc2;font-size:13px;line-height:1.45}label{display:block;border:1.5px dashed #3d6c9b;border-radius:14px;padding:22px;text-align:center;background:#0b1525;margin-top:14px;color:#dce9f7}input{display:none}button{width:100%;padding:14px;border:0;border-radius:13px;margin-top:12px;background:linear-gradient(100deg,#38b7ff,#f4c65e);font-weight:850;color:#07111e;font-size:14px}button:disabled{opacity:.45}img{display:none;width:100%;max-height:300px;object-fit:contain;margin-top:12px;border-radius:12px}.result{white-space:pre-wrap;line-height:1.55;font-size:14px;background:#091321;border:1px solid #29405d;padding:14px;border-radius:12px;margin-top:14px;display:none}.small{font-size:11px;color:#8ea1b9;line-height:1.45;margin-top:12px}</style></head>
<body><main><header class="head"><div class="tag">ASISTENTE INTELIGENTE</div><div class="brand">CLASH <span>AI</span></div><div class="sub">ANALIZA · PLANEA · MEJORA</div></header>
<section class="card"><h2>Analizar una batalla</h2><p class="muted">Selecciona una captura completa de Clash Royale. La IA analizará solo lo que pueda distinguir.</p><label for="shot">＋<br><b>Elegir captura de pantalla</b><br><span class="muted">Desde Fotos de tu iPhone</span></label><input id="shot" type="file" accept="image/*"><img id="preview" alt="Vista previa"><button id="go" disabled>Analizar con CLASH AI</button><div id="result" class="result"></div><p class="small">Análisis por captura, no en tiempo real. La clave API permanece en el servidor.</p></section>
<script>
const shot=document.querySelector('#shot'),preview=document.querySelector('#preview'),go=document.querySelector('#go'),result=document.querySelector('#result');
shot.addEventListener('change',()=>{const f=shot.files?.[0];if(!f)return;preview.src=URL.createObjectURL(f);preview.style.display='block';go.disabled=false;result.style.display='none'});
go.addEventListener('click',async()=>{const f=shot.files?.[0];if(!f)return;go.disabled=true;go.textContent='Analizando…';result.style.display='block';result.textContent='Enviando captura al servidor…';try{const form=new FormData();form.append('screenshot',f);const r=await fetch('/api/analyze',{method:'POST',body:form});const d=await r.json();if(!r.ok)throw new Error(d.error||'Error');result.textContent=d.analysis||'No se recibió análisis.'}catch(e){result.textContent='No se pudo analizar: '+e.message}finally{go.disabled=false;go.textContent='Analizar con CLASH AI'}});
</script></main></body></html>`;

app.get("/", (_req,res)=>res.type("html").send(page));
app.get("/api/status", (_req,res)=>res.json({ready:Boolean(process.env.OPENAI_API_KEY)}));
app.post("/api/analyze", upload.single("screenshot"), async (req,res)=>{
  try {
    if(!process.env.OPENAI_API_KEY) return res.status(503).json({error:"Falta configurar OPENAI_API_KEY en Environment del servidor."});
    if(!req.file) return res.status(400).json({error:"No se recibió una captura."});
    const image=`data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
    const prompt=`Eres CLASH AI, asistente estratégico de Clash Royale. Analiza solo lo visible. No inventes cartas, tropas, elixir, salud ni tiempo. Responde en español: (1) datos confirmables, (2) amenazas/oportunidades, (3) recomendación prudente con carta y zona aproximada solo si hay evidencia, (4) dudas. Si no hay amenaza clara, recomienda conservar elixir. Solo analizas esta captura, no la partida en directo.`;
    const response=await fetch("https://api.openai.com/v1/responses",{
      method:"POST",
      headers:{"Authorization":`Bearer ${process.env.OPENAI_API_KEY}`,"Content-Type":"application/json"},
      body:JSON.stringify({model:"gpt-4.1",input:[{role:"user",content:[{type:"input_text",text:prompt},{type:"input_image",image_url:image,detail:"high"}]}]})
    });
    const data=await response.json();
    if(!response.ok)return res.status(response.status).json({error:data?.error?.message||"OpenAI no pudo analizar la imagen."});
    const text=data.output_text||(data.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==="output_text").map(x=>x.text).join("\\n");
    res.json({analysis:text||"No se pudo leer la respuesta."});
  }catch(e){res.status(500).json({error:e.message||"Error del servidor."});}
});
app.use((err,_req,res,_next)=>res.status(400).json({error:err.message||"Error al procesar imagen."}));
app.listen(process.env.PORT||10000,"0.0.0.0",()=>console.log("CLASH AI listo"));
