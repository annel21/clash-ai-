
import express from "express";
import multer from "multer";

const app = express();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) =>
    file.mimetype?.startsWith("image/")
      ? cb(null, true)
      : cb(new Error("Sube una imagen válida."))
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
.mapbox{display:none;margin-top:16px;background:#091321;border:1px solid #29405d;padding:12px;border-radius:14px}
.mapnote{font-size:11px;color:#9aabc2;margin:5px 0 10px}
svg{width:100%;height:auto;display:block}
.small{font-size:11px;color:#8ea1b9;line-height:1.45;margin-top:12px}
.legend{display:flex;gap:15px;flex-wrap:wrap;font-size:11px;color:#cbd8e8;margin-top:8px}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px}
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
<p class="muted">Selecciona una captura completa de Clash Royale. La IA analizará las cartas, tropas y posiciones visibles.</p>
<label for="shot">＋<br><b>Elegir captura de pantalla</b><br><span class="muted">Desde Fotos de tu iPhone</span></label>
<input id="shot" type="file" accept="image/*">
<img id="preview" alt="Vista previa">
<button id="go" disabled>Analizar con CLASH AI</button>
<div id="result" class="result"></div>
<div id="mapbox" class="mapbox">
<h2>Mapa táctico aproximado</h2>
<p class="mapnote">Círculo azul: punto recomendado de despliegue. Rojo: amenaza enemiga.</p>
<svg id="arena" viewBox="0 0 300 440" role="img" aria-label="Mapa esquemático de la arena">
<defs>
<marker id="blueArrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
<path d="M0,0 L6,3 L0,6" fill="#32b7ff"/>
</marker>
<marker id="redArrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto">
<path d="M0,0 L6,3 L0,6" fill="#ff5364"/>
</marker>
</defs>
<rect x="8" y="8" width="284" height="424" rx="13" fill="#153a36" stroke="#527b70" stroke-width="2"/>
<rect x="8" y="8" width="284" height="204" fill="#28504a" opacity=".55"/>
<rect x="8" y="220" width="284" height="212" fill="#173d38" opacity=".7"/>
<path d="M8 215 H292" stroke="#b4d6c9" stroke-width="3" stroke-dasharray="7 5"/>
<path d="M8 180 H292 M8 250 H292" stroke="#72978b" stroke-width="1" opacity=".5"/>
<rect x="139" y="196" width="22" height="40" rx="3" fill="#b59a65"/>
<rect x="38" y="52" width="42" height="35" rx="5" fill="#9a6262" stroke="#e7c5a0"/>
<rect x="220" y="52" width="42" height="35" rx="5" fill="#9a6262" stroke="#e7c5a0"/>
<rect x="38" y="352" width="42" height="35" rx="5" fill="#477d9d" stroke="#b9dff5"/>
<rect x="220" y="352" width="42" height="35" rx="5" fill="#477d9d" stroke="#b9dff5"/>
<rect x="122" y="375" width="56" height="43" rx="6" fill="#477d9d" stroke="#b9dff5"/>
<g fill="#f4f7fb" font-size="10" text-anchor="middle">
<text x="150" y="25">ZONA ENEMIGA</text>
<text x="150" y="428">TU LADO</text>
<text x="150" y="216" fill="#172b28">RÍO</text>
</g>
<g id="arrows"></g>
<g id="markers"></g>
</svg>
<div id="mapnotes" class="muted"></div>
<div class="legend">
<span><i class="dot" style="background:#32b7ff"></i>Tu jugada</span>
<span><i class="dot" style="background:#ff5364"></i>Amenaza</span>
</div>
</div>
<p class="small">Análisis por captura, no en tiempo real. La clave API permanece en el servidor.</p>
</section>
</main>
<script>
const shot=document.querySelector("#shot");
const preview=document.querySelector("#preview");
const go=document.querySelector("#go");
const result=document.querySelector("#result");
const mapbox=document.querySelector("#mapbox");
const arrows=document.querySelector("#arrows");
const markers=document.querySelector("#markers");
const mapnotes=document.querySelector("#mapnotes");

shot.addEventListener("change",()=>{
  const f=shot.files?.[0];
  if(!f)return;
  preview.src=URL.createObjectURL(f);
  preview.style.display="block";
  go.disabled=false;
  result.style.display="none";
  mapbox.style.display="none";
});

function drawTactics(items){
  arrows.innerHTML="";
  markers.innerHTML="";
  mapnotes.innerHTML="";
  const valid=Array.isArray(items)?items:[];
  if(valid.length===0){
    mapnotes.textContent="No se pudo determinar una posición segura con esta captura. Prueba con una imagen más clara.";
    mapbox.style.display="block";
    return;
  }

  valid.forEach(t=>{
    const x1=15+t.x1*2.7;
    const y1=15+t.y1*4.1;
    const x2=15+t.x2*2.7;
    const y2=15+t.y2*4.1;
    const threat=t.kind==="threat";
    const color=threat?"#ff5364":"#32b7ff";
    const marker=threat?"url(#redArrow)":"url(#blueArrow)";

    const line=document.createElementNS("http://www.w3.org/2000/svg","line");
    line.setAttribute("x1",x1);
    line.setAttribute("y1",y1);
    line.setAttribute("x2",x2);
    line.setAttribute("y2",y2);
    line.setAttribute("stroke",color);
    line.setAttribute("stroke-width","4");
    line.setAttribute("stroke-linecap","round");
    line.setAttribute("marker-end",marker);
    arrows.appendChild(line);

    const circle=document.createElementNS("http://www.w3.org/2000/svg","circle");
    circle.setAttribute("cx",x2);
    circle.setAttribute("cy",y2);
    circle.setAttribute("r",threat?"6":"10");
    circle.setAttribute("fill","none");
    circle.setAttribute("stroke",color);
    circle.setAttribute("stroke-width","3");
    markers.appendChild(circle);

    if(!threat){
      const center=document.createElementNS("http://www.w3.org/2000/svg","circle");
      center.setAttribute("cx",x2);
      center.setAttribute("cy",y2);
      center.setAttribute("r","3");
      center.setAttribute("fill",color);
      markers.appendChild(center);
    }

    const note=document.createElement("p");
    note.textContent=(threat?"Amenaza: ":"Coloca aquí: ")+t.label+" — "+t.reason;
    mapnotes.appendChild(note);
  });
  mapbox.style.display="block";
}

go.addEventListener("click",async()=>{
  const f=shot.files?.[0];
  if(!f)return;
  go.disabled=true;
  go.textContent="Analizando…";
  result.style.display="block";
  mapbox.style.display="none";
  result.textContent="Enviando captura al servidor…";
  try{
    const form=new FormData();
    form.append("screenshot",f);
    const r=await fetch("/api/analyze",{method:"POST",body:form});
    const d=await r.json();
    if(!r.ok)throw new Error(d.error||"Error");
    result.textContent=d.analysis||"No se recibió análisis.";
    drawTactics(d.tactics);
  }catch(e){
    result.textContent="No se pudo analizar: "+e.message;
  }finally{
    go.disabled=false;
    go.textContent="Analizar con CLASH AI";
  }
});
</script>
</body>
</html>`;

app.get("/", (_req,res)=>res.type("html").send(page));
app.get("/api/status", (_req,res)=>res.json({ready:Boolean(process.env.OPENAI_API_KEY)}));

app.post("/api/analyze", upload.single("screenshot"), async (req,res)=>{
  try{
    if(!process.env.OPENAI_API_KEY){
      return res.status(503).json({error:"Falta configurar OPENAI_API_KEY en Environment del servidor."});
    }
    if(!req.file){
      return res.status(400).json({error:"No se recibió una captura."});
    }

    const image="data:"+req.file.mimetype+";base64,"+req.file.buffer.toString("base64");

    const prompt=`
Eres CLASH AI, entrenador experto de Clash Royale.
Analiza la captura y responde en español.
No inventes cartas, tropas, elixir, salud ni tiempo.
Identifica las cuatro cartas disponibles en la mano del jugador, si son visibles.
Recomienda solamente cartas que estén visibles en la mano.
Explica qué carta usar y por qué.
Si no puedes distinguir una carta, dilo claramente.

Crea hasta tres indicaciones tácticas cuando la imagen lo permita.
Las coordenadas son porcentajes de la arena:
x=0 izquierda, x=100 derecha.
y=0 borde enemigo, y=100 lado del jugador.
kind="play" para jugada propia y kind="threat" para amenaza.
x2,y2 debe ser el punto donde colocar la carta si kind es play.
x1,y1 es el inicio de la flecha.
Para amenazas, x2,y2 debe señalar la posición visible de la amenaza.
Usa posiciones aproximadas y prudentes.
No inventes posiciones si no hay evidencia.
Si no se distingue una batalla, devuelve tactics vacío.
`;

    const schema={
      type:"object",
      additionalProperties:false,
      properties:{
        analysis:{type:"string"},
        tactics:{
          type:"array",
          maxItems:3,
          items:{
            type:"object",
            additionalProperties:false,
            properties:{
              kind:{type:"string",enum:["play","threat"]},
              x1:{type:"number"},
              y1:{type:"number"},
              x2:{type:"number"},
              y2:{type:"number"},
              label:{type:"string"},
              reason:{type:"string"}
            },
            required:["kind","x1","y1","x2","y2","label","reason"]
          }
        }
      },
      required:["analysis","tactics"]
    };

    const response=await fetch("https://api.openai.com/v1/responses",{
      method:"POST",
      headers:{
        "Authorization":"Bearer "+process.env.OPENAI_API_KEY,
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        model:"gpt-4.1",
        text:{
          format:{
            type:"json_schema",
            name:"clash_tactics",
            strict:true,
            schema
          }
        },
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
    if(!response.ok){
      return res.status(response.status).json({
        error:data?.error?.message||"OpenAI no pudo analizar la imagen."
      });
    }

    const output=data.output_text||
      (data.output||[])
        .flatMap(item=>item.content||[])
        .filter(item=>item.type==="output_text")
        .map(item=>item.text)
        .join("\n");

    let parsed;
    try{
      parsed=JSON.parse(output);
    }catch{
      const match=output.match(/\{[\s\S]*\}/);
      if(match)parsed=JSON.parse(match[0]);
    }

    if(!parsed||typeof parsed.analysis!=="string"){
      return res.status(502).json({error:"La IA no devolvió un análisis válido. Intenta otra vez."});
    }

    const tactics=Array.isArray(parsed.tactics)
      ?parsed.tactics.filter(t=>
        t&&
        ["play","threat"].includes(t.kind)&&
        ["x1","y1","x2","y2"].every(k=>
          Number.isFinite(t[k])&&t[k]>=0&&t[k]<=100
        )&&
        typeof t.label==="string"&&
        typeof t.reason==="string"
      ).slice(0,3)
      :[];

    res.json({analysis:parsed.analysis,tactics});
  }catch(e){
    res.status(500).json({error:e.message||"Error del servidor."});
  }
});

app.use((err,_req,res,_next)=>
  res.status(400).json({error:err.message||"Error al procesar imagen."})
);

app.listen(process.env.PORT||10000,"0.0.0.0",()=>{
  console.log("CLASH AI listo");
});
