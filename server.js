import express from "express";
import multer from "multer";

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) =>
    file.mimetype?.startsWith("image/")
      ? cb(null, true)
      : cb(new Error("Sube una imagen."))
});

const page = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#080d18">
<title>CLASH AI</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at top,#17365a,#080d18 55%);color:#f4f7fb;font-family:-apple-system,BlinkMacSystemFont,sans-serif}
main{max-width:520px;margin:auto;padding:25px 16px 40px}
.head{text-align:center;padding:12px 0 22px}
.tag{color:#f4c65e;letter-spacing:.25em;font-size:11px;font-weight:800}
.brand{font-size:36px;font-weight:950;margin:8px}
.brand span{color:#28a9ff}
.sub{color:#9aabc2;font-size:11px;letter-spacing:.12em}
.card{background:linear-gradient(150deg,#142238,#0e1727);border:1px solid #24344d;border-radius:18px;padding:17px;margin:12px 0}
h2{font-size:16px;margin:0 0 8px}
.muted{color:#9aabc2;font-size:13px;line-height:1.45}
label{display:block;border:1.5px dashed #3d6c9b;border-radius:14px;padding:22px;text-align:center;background:#0b1525;margin-top:14px;color:#dce9f7}
input{display:none}
button{width:100%;padding:14px;border:0;border-radius:13px;margin-top:12px;background:linear-gradient(100deg,#38b7ff,#f4c65e);font-weight:850;color:#07111e;font-size:14px}
button:disabled{opacity:.45}
img{display:none;width:100%;max-height:300px;object-fit:contain;margin-top:12px;border-radius:12px}
.result{white-space:pre-wrap;line-height:1.55;font-size:14px;background:#091321;border:1px solid #29405d;padding:14px;border-radius:12px;margin-top:14px;display:none}
.small{font-size:11px;color:#8ea1b9;line-height:1.45;margin-top:12px}
.tactics{display:none;margin-top:14px;background:#091321;border:1px solid #29405d;padding:12px;border-radius:12px}
.arena{width:100%;display:block;border-radius:10px;background:#163d38}
.legend{display:flex;gap:12px;flex-wrap:wrap;color:#b9c9dc;font-size:11px;margin-top:8px}
.legend span{display:flex;align-items:center;gap:5px}
.dot{width:9px;height:9px;border-radius:50%;display:inline-block}
.tactic-note{font-size:13px;color:#dce9f7;line-height:1.45;margin-top:9px;white-space:pre-line}
</style>
</head>
<body>
<main>
<header class="head">
<div class="tag">ASISTENTE INTELIGENTE</div>
<div class="brand">CLASH <span>AI</span></div>
<div class="sub">ANALIZA · PLANEA · MEJORA</div>
</header>

<section class="card">
<h2>Analizar una batalla</h2>
<p class="muted">Selecciona una captura completa de Clash Royale. La IA analizará solo lo que pueda distinguir.</p>
<label for="shot">＋<br><b>Elegir captura de pantalla</b><br><span class="muted">Desde Fotos de tu iPhone</span></label>
<input id="shot" type="file" accept="image/*">
<img id="preview" alt="Vista previa">
<button id="go" disabled>Analizar con CLASH AI</button>
<div id="result" class="result"></div>

<section id="tactics" class="tactics">
<h2>Mapa táctico aproximado</h2>
<p class="muted">Las flechas muestran la jugada sugerida. Es un esquema orientativo, no una guía exacta de píxeles.</p>
<svg id="arena" class="arena" viewBox="0 0 300 440" role="img" aria-label="Mapa táctico de la arena">
<defs>
<marker id="arrowBlue" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#35b8ff"/></marker>
<marker id="arrowRed" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#ff5b68"/></marker>
</defs>
<rect x="2" y="2" width="296" height="436" rx="12" fill="#27634f" stroke="#a8d8b2" stroke-width="2"/>
<path d="M2 220H298" stroke="#5ca7d7" stroke-width="20"/>
<path d="M2 220H298" stroke="#b7e3ed" stroke-width="1.5" stroke-dasharray="5 5"/>
<rect x="72" y="205" width="34" height="30" rx="3" fill="#9c7448"/>
<rect x="194" y="205" width="34" height="30" rx="3" fill="#9c7448"/>
<g fill="#b6d6e8" stroke="#eaf7ff" stroke-width="1.5">
<rect x="38" y="22" width="36" height="30" rx="5"/>
<rect x="226" y="22" width="36" height="30" rx="5"/>
<rect x="132" y="7" width="36" height="30" rx="5"/>
</g>
<g fill="#4e8ff0" stroke="#d9eaff" stroke-width="1.5">
<rect x="38" y="388" width="36" height="30" rx="5"/>
<rect x="226" y="388" width="36" height="30" rx="5"/>
<rect x="132" y="403" width="36" height="30" rx="5"/>
</g>
<g fill="#eaf7ff" font-size="9" text-anchor="middle">
<text x="150" y="190">RÍO</text>
<text x="150" y="215">PUENTES</text>
<text x="150" y="55">TORRES RIVALES</text>
<text x="150" y="380">TUS TORRES</text>
</g>
<g id="arrows"></g>
</svg>
<div class="legend">
<span><i class="dot" style="background:#35b8ff"></i>Tu jugada</span>
<span><i class="dot" style="background:#ff5b68"></i>Amenaza</span>
</div>
<div id="tacticNotes" class="tactic-note"></div>
</section>

<p class="small">Análisis por captura, no en tiempo real. La clave API permanece en el servidor.</p>
</section>

<script>
const shot=document.querySelector('#shot');
const preview=document.querySelector('#preview');
const go=document.querySelector('#go');
const result=document.querySelector('#result');
const tactics=document.querySelector('#tactics');
const arrows=document.querySelector('#arrows');
const tacticNotes=document.querySelector('#tacticNotes');

shot.addEventListener('change',()=>{
 const f=shot.files?.[0];
 if(!f)return;
 preview.src=URL.createObjectURL(f);
 preview.style.display='block';
 go.disabled=false;
 result.style.display='none';
 tactics.style.display='none';
});

function drawTactics(items){
 arrows.innerHTML='';
 let notes=[];
 for(const item of (Array.isArray(items)?items:[]).slice(0,4)){
  const vals=[item.x1,item.y1,item.x2,item.y2].map(Number);
  if(!vals.every(Number.isFinite)||vals.some(v=>v<0||v>100))continue;
  const [x1,y1,x2,y2]=vals;
  const X=v=>15+v*2.7;
  const Y=v=>15+v*4.1;
  const color=item.kind==='threat'?'#ff5b68':'#35b8ff';
  const marker=item.kind==='threat'?'url(#arrowRed)':'url(#arrowBlue)';
  const line=document.createElementNS('http://www.w3.org/2000/svg','line');
  line.setAttribute('x1',X(x1));
  line.setAttribute('y1',Y(y1));
  line.setAttribute('x2',X(x2));
  line.setAttribute('y2',Y(y2));
  line.setAttribute('stroke',color);
  line.setAttribute('stroke-width','4');
  line.setAttribute('stroke-linecap','round');
  line.setAttribute('marker-end',marker);
  arrows.appendChild(line);
  const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
  c.setAttribute('cx',X(x2));
  c.setAttribute('cy',Y(y2));
  c.setAttribute('r','6');
  c.setAttribute('fill',color);
  arrows.appendChild(c);
  if(item.label)notes.push('• '+item.label+(item.reason?' — '+item.reason:''));
 }
 tacticNotes.textContent=notes.join('\\n');
 tactics.style.display=notes.length?'block':'none';
}

go.addEventListener('click',async()=>{
 const f=shot.files?.[0];
 if(!f)return;
 go.disabled=true;
 go.textContent='Analizando…';
 result.style.display='block';
 result.textContent='Enviando captura al servidor…';
 tactics.style.display='none';
 try{
  const form=new FormData();
  form.append('screenshot',f);
  const r=await fetch('/api/analyze',{method:'POST',body:form});
  const d=await r.json();
  if(!r.ok)throw new Error(d.error||'Error');
  result.textContent=d.analysis||'No se recibió análisis.';
  drawTactics(d.tactics);
 }catch(e){
  result.textContent='No se pudo analizar: '+e.message;
 }finally{
  go.disabled=false;
  go.textContent='Analizar con CLASH AI';
 }
});
</script>
</main>
</body>
</html>`;

app.get("/",(_req,res)=>res.type("html").send(page));
app.get("/api/status",(_req,res)=>res.json({ready:Boolean(process.env.OPENAI_API_KEY)}));

app.post("/api/analyze",upload.single("screenshot"),async(req,res)=>{
 try{
  if(!process.env.OPENAI_API_KEY)
   return res.status(503).json({error:"Falta configurar OPENAI_API_KEY en Environment del servidor."});
  if(!req.file)
   return res.status(400).json({error:"No se recibió una captura."});

  const image=`data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
  const prompt=`Eres CLASH AI, asistente estratégico de Clash Royale. Examina solo lo que se vea claramente. Devuelve ÚNICAMENTE un objeto JSON válido, sin Markdown, con esta forma: {"analysis":"resumen y recomendación breve en español","tactics":[{"kind":"play","x1":50,"y1":85,"x2":50,"y2":65,"label":"carta y jugada","reason":"motivo breve"}]}. Usa hasta 3 elementos en tactics. kind debe ser "play" para una jugada propia o "threat" para una amenaza rival. Coordenadas x e y van de 0 a 100: x=0 izquierda, x=100 derecha; y=0 borde enemigo y y=100 borde de tus torres. x1,y1 es inicio de flecha y x2,y2 destino. Solo dibuja flechas si la captura muestra evidencia suficiente para recomendar una posición aproximada; si no, devuelve tactics: []. No inventes cartas, tropas, elixir, salud ni tiempo. Si no hay amenaza clara, recomienda conservar elixir. Indica dudas. Solo analizas esta captura, no la partida en directo.`;

  const response=await fetch("https://api.openai.com/v1/responses",{
   method:"POST",
   headers:{
    "Authorization":`Bearer ${process.env.OPENAI_API_KEY}`,
    "Content-Type":"application/json"
   },
   body:JSON.stringify({
    model:"gpt-4.1",
    input:[{
     role:"user",
     content:[
      {type:"input_text",text:prompt},
      {type:"input_image",image_url:image,detail:"high"}
     ]
    }]
   })
  });

  const data=await response.json();
  if(!response.ok)
   return res.status(response.status).json({error:data?.error?.message||"OpenAI no pudo analizar la imagen."});

  const output=data.output_text||(data.output||[])
   .flatMap(x=>x.content||[])
   .filter(x=>x.type==="output_text")
   .map(x=>x.text).join("\\n");

  let parsed;
  try{
   parsed=JSON.parse(output);
  }catch{
   parsed={analysis:output||"No se pudo leer la respuesta.",tactics:[]};
  }

  res.json({
   analysis:typeof parsed.analysis==="string"?parsed.analysis:(output||"No se pudo leer la respuesta."),
   tactics:Array.isArray(parsed.tactics)?parsed.tactics:[]
  });
 }catch(e){
  res.status(500).json({error:e.message||"Error del servidor."});
 }
});

app.use((err,_req,res,_next)=>
 res.status(400).json({error:err.message||"Error al procesar imagen."})
);

app.listen(process.env.PORT||10000,"0.0.0.0",()=>console.log("CLASH AI listo"));
