const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const today=new Date(); const localISO=d=>{const x=new Date(d);x.setMinutes(x.getMinutes()-x.getTimezoneOffset());return x.toISOString().slice(0,10)};
const TODAY=localISO(today), DEFAULT_START="2026-11-17";
const initial={
 startDate:DEFAULT_START,name:"",waterGoal:2000,glassSize:704,water:{},records:{
  "2026-11-17":{status:"unknown",note:"Inicio del plan Fit90. Se definieron objetivos y rutina inicial."},
  "2026-11-18":{status:"done",note:"Confirmaste haber realizado ejercicios adicionales de brazos y abdomen. Se practicaron movimientos con botella y ejercicios suaves."},
  "2026-11-19":{status:"unknown",note:"Se propuso una rutina de movilidad y recuperación; no hay confirmación de realización."},
  "2026-11-20":{status:"unknown",note:"Se indicó una rutina de cuerpo completo; no hay confirmación de realización."},
  "2026-11-21":{status:"missed",note:"No hiciste ejercicio hoy. Registrar un día de descanso también forma parte del seguimiento."}
 },notes:[],notifications:false};
let data;try{data={...initial,...JSON.parse(localStorage.getItem("fit90pro")||"{}")};data.records={...initial.records,...(data.records||{})};data.water=data.water||{};}catch(e){data=structuredClone(initial)}
function save(){localStorage.setItem("fit90pro",JSON.stringify(data));renderAll()}
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function parseDate(s){const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)}
function fmt(s,opt={day:"numeric",month:"long",year:"numeric"}){return parseDate(s).toLocaleDateString("es-GT",opt)}
function dayNum(){return Math.max(1,Math.min(90,Math.floor((parseDate(TODAY)-parseDate(data.startDate))/86400000)+1))}
function status(s){return data.records[s]?.status||"unknown"}
const schedule=[
 ["Lunes","Piernas y glúteos","Fuerza suave"],
 ["Martes","Abdomen + cardio","Bajo impacto"],
 ["Miércoles","Brazos y espalda","Fuerza suave"],
 ["Jueves","Movilidad","Recuperación"],
 ["Viernes","Cuerpo completo","Fuerza suave"],
 ["Sábado","Cardio suave","Resistencia"],
 ["Domingo","Descanso","Recuperación"]
];
const exercises=[
 {id:"march",name:"Marcha sentada",cat:"Movilidad",dose:"1 minuto",desc:"Siéntate erguida y levanta los pies alternadamente, como si caminaras en una silla.",caution:"Mantén un ritmo cómodo y sin dolor.",video:"marcha sentada ejercicio"},
 {id:"shoulders",name:"Círculos de hombros",cat:"Movilidad",dose:"1 minuto",desc:"Eleva suavemente los hombros, llévalos hacia atrás y bájalos. Repite en círculos pequeños.",caution:"No fuerces el cuello ni los brazos.",video:"círculos de hombros movilidad"},
 {id:"ankles",name:"Movilidad de tobillos",cat:"Piernas",dose:"1 minuto",desc:"Sentada, mueve las puntas de los pies hacia ti y luego al frente. Hazlo de forma controlada.",caution:"Movimiento pequeño y cómodo.",video:"movilidad tobillo sentado"},
 {id:"heels",name:"Elevación de talones",cat:"Piernas",dose:"2 × 12",desc:"De pie con apoyo firme o sentada, levanta los talones y bájalos lentamente.",caution:"Sujétate si lo haces de pie.",video:"elevación de talones ejercicio sentado"},
 {id:"extension",name:"Extensión de pierna sentada",cat:"Piernas",dose:"2 × 8 por pierna",desc:"Desde una silla, estira una pierna hasta donde resulte cómodo y vuelve lentamente.",caution:"No bloquees la rodilla ni fuerces el rango.",video:"extensión de rodilla sentado fisioterapia"},
 {id:"scapula",name:"Retracción de omóplatos",cat:"Brazos",dose:"2 × 10",desc:"Con brazos relajados, lleva los hombros ligeramente hacia atrás y junta los omóplatos.",caution:"No arquees la espalda ni eleves los hombros.",video:"retracción escapular ejercicio"},
 {id:"curl",name:"Flexión de bíceps",cat:"Brazos",dose:"1–2 × 10",desc:"Con una botella muy ligera (aprox. 500 ml), dobla el codo y baja despacio. Puedes hacerlo sin peso.",caution:"Si molesta el brazo, omite el peso o el ejercicio.",video:"curl bíceps botella sentado"},
 {id:"slide",name:"Deslizamiento de talón",cat:"Abdomen",dose:"2 × 8 por pierna",desc:"Acostada boca arriba, desliza un talón hacia ti y vuelve a estirar la pierna.",caution:"Mantén la espalda en posición cómoda; no arquees.",video:"heel slide ejercicio fisioterapia"},
 {id:"knee",name:"Elevación de rodilla sentada",cat:"Abdomen",dose:"1 × 10 por pierna",desc:"Sentada, eleva una rodilla unos centímetros, bájala y alterna.",caution:"No te inclines ni aguantes la respiración.",video:"seated knee raises exercise"},
 {id:"walk",name:"Caminata suave",cat:"Movilidad",dose:"3–5 minutos",desc:"Camina a un ritmo que te permita hablar sin quedarte sin aire.",caution:"Detente si aparece dolor, mareo o falta de aire inusual.",video:"caminata suave bajo impacto principiantes"}
];
function figure(type){const poses={
 march:'<circle cx="105" cy="32" r="12"/><path d="M105 45 L105 91 M105 57 L78 73 M105 57 L132 73 M105 91 L83 119 M105 91 L128 112"/>',
 shoulders:'<circle cx="105" cy="30" r="12"/><path d="M105 43 L105 96 M105 57 L72 66 M105 57 L138 66 M105 96 L85 126 M105 96 L125 126"/><path class="motion" d="M58 50 Q48 65 58 80 M152 50 Q162 65 152 80"/>',
 ankles:'<path d="M105 25 L105 85 M105 85 L80 108 L60 108 M105 85 L130 108 L150 108"/><path class="motion" d="M55 119 Q68 128 80 119 M130 119 Q142 128 155 119"/>',
 heels:'<circle cx="105" cy="24" r="11"/><path d="M105 36 L105 82 M105 50 L78 65 M105 50 L132 65 M105 82 L88 110 L74 110 M105 82 L122 110 L139 110"/><path class="motion" d="M60 119 L76 119 M134 119 L150 119"/>',
 extension:'<circle cx="83" cy="28" r="11"/><path d="M83 40 L83 82 L117 82 M83 52 L60 73 M83 52 L105 65 M117 82 L145 82 M117 82 L117 115"/><path class="motion" d="M128 70 L151 70"/>',
 scapula:'<circle cx="105" cy="25" r="11"/><path d="M105 37 L105 91 M105 52 L70 72 M105 52 L140 72 M105 91 L84 122 M105 91 L126 122"/><path class="motion" d="M72 47 Q58 54 70 62 M138 47 Q152 54 140 62"/>',
 curl:'<circle cx="105" cy="25" r="11"/><path d="M105 37 L105 91 M105 52 L72 72 L82 48 M105 52 L138 72 L128 48 M105 91 L84 123 M105 91 L126 123"/><path class="motion" d="M68 43 Q58 59 74 68 M142 43 Q152 59 136 68"/>',
 slide:'<circle cx="75" cy="72" r="10"/><path d="M86 76 L124 78 L148 99 M124 78 L112 105 L88 105 M86 76 L75 96"/><path class="motion" d="M143 111 L160 111"/>',
 knee:'<circle cx="105" cy="23" r="11"/><path d="M105 35 L105 81 M105 50 L76 69 M105 50 L134 69 M105 81 L83 109 M105 81 L132 99 L148 80"/><path class="motion" d="M146 65 Q164 74 153 91"/>',
 walk:'<circle cx="105" cy="24" r="11"/><path d="M105 36 L105 82 M105 50 L75 67 M105 50 L135 67 M105 82 L78 112 M105 82 L135 107"/><path class="motion" d="M60 122 L72 122 M139 119 L151 119"/>'
 };return `<svg viewBox="0 0 210 150" role="img" aria-label="Ilustración del movimiento"><g fill="none" stroke="#c9c1ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${poses[type]||poses.march}</g></svg>`}
function renderExercises(filter="Todos"){$("#exerciseGrid").innerHTML=exercises.filter(e=>filter==="Todos"||e.cat===filter).map(e=>`<article class="exercise-card"><div class="exercise-visual">${figure(e.id)}<span class="motion-label">GUÍA VISUAL</span></div><div class="exercise-content"><h3>${e.name}</h3><p>${e.desc}</p><div class="exercise-meta"><span>${e.dose}</span><a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.video)}">▶ Ver videos</a></div></div></article>`).join("")}
function renderRoutines(){let day=today.getDay(),idx=(day+6)%7;$("#routineDays").innerHTML=schedule.map((s,i)=>`<article class="routine-day ${i===idx?"current":""}"><div class="dow">${s[0].toUpperCase()} ${i===idx?"· HOY":""}</div><strong>${s[1]}</strong><small>${s[2]}</small></article>`).join("")}
function renderHome(){let recs=Object.entries(data.records),done=recs.filter(([k,v])=>v.status==="done").length,known=recs.filter(([k,v])=>v.status!=="unknown").length;$("#statDays").textContent=recs.filter(([k,v])=>v.status!=="unknown").length;$("#statWorkouts").textContent=done;$("#statRate").textContent=known?Math.round(done/known*100)+"%":"—";$("#streakSide").textContent=done;$("#dayPill").textContent=`DÍA ${dayNum()} / 90`;$("#todayDate").textContent=fmt(TODAY,{weekday:"long",day:"numeric",month:"long"});$("#todayLabel").textContent=TODAY=== "2026-11-21"?"SÁBADO · TU PROGRESO":"TU PLAN DE HOY";let st=status(TODAY),chip=$("#todayStatus");chip.className="status-chip "+(st==="done"?"done":st==="missed"?"missed":"neutral");chip.textContent=st==="done"?"Completado":st==="missed"?"Día sin ejercicio":"Sin registrar";$("#todayMessage").textContent=st==="done"?"¡Bien hecho! Tu actividad de hoy quedó registrada.":st==="missed"?"Hoy no hiciste ejercicio. Está bien: registra el día con honestidad y mañana puedes continuar.":"Todavía no has registrado tu actividad de hoy.";$("#markDone").textContent=st==="done"?"✓ Entrenamiento registrado":"Marcar entrenamiento";let water=data.water[TODAY]||0;$("#waterStat").textContent=water+" ml";$("#waterAmount").textContent=water+" ml";$("#waterGoal").textContent="Meta: "+data.waterGoal+" ml";$("#waterGoalText").textContent="Meta: "+data.waterGoal+" ml";$("#waterFill").style.width=Math.min(100,water/data.waterGoal*100)+"%";$("#addWater").textContent="+ 1 vaso ("+data.glassSize+" ml)";
let d=parseDate(TODAY);let start=new Date(d);start.setDate(d.getDate()-6);$("#weekStrip").innerHTML=Array.from({length:7},(_,i)=>{let x=new Date(start);x.setDate(start.getDate()+i);let k=localISO(x),s=status(k);return `<div class="week-day ${s} ${k===TODAY?"today":""}"><b>${x.toLocaleDateString("es-GT",{weekday:"short"}).replace(".","")}</b><strong>${s==="done"?"✓":s==="missed"?"×": "·"}</strong></div>`}).join("")}
let calMonth=new Date(today.getFullYear(),today.getMonth(),1),selected=TODAY;
function renderCalendar(){let y=calMonth.getFullYear(),m=calMonth.getMonth();$("#monthTitle").textContent=calMonth.toLocaleDateString("es-GT",{month:"long",year:"numeric"});let first=new Date(y,m,1).getDay(),offset=(first+6)%7,days=new Date(y,m+1,0).getDate();let html=["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"].map(x=>`<div class="cal-weekday">${x}</div>`).join("");for(let i=0;i<offset;i++)html+='<div class="cal-day empty"></div>';for(let d=1;d<=days;d++){let k=localISO(new Date(y,m,d)),s=status(k);html+=`<button class="cal-day ${s} ${k===selected?"selected":""} ${k===TODAY?"today":""}" data-date="${k}">${d}<span class="mark">${s==="done"?"✓":s==="missed"?"×":"·"}</span></button>`}$("#calendarGrid").innerHTML=html;$$(".cal-day[data-date]").forEach(b=>b.onclick=()=>{selected=b.dataset.date;renderCalendar()});$("#selectedDateTitle").textContent=fmt(selected,{weekday:"long",day:"numeric",month:"long",year:"numeric"});let r=data.records[selected],s=status(selected);$("#selectedDayInfo").innerHTML=`<span class="status-chip ${s==="done"?"done":s==="missed"?"missed":"neutral"}">${s==="done"?"✓ Entrenamiento realizado":s==="missed"?"× No hiciste ejercicio":"— Sin registro"}</span><p>${r?.note||"No hay información guardada para esta fecha. Puedes registrar lo que ocurrió."}</p>`}
function renderHistory(){let entries=Object.entries(data.records).sort((a,b)=>b[0].localeCompare(a[0]));$("#timeline").innerHTML=entries.map(([k,r])=>`<article class="timeline-item"><time>${fmt(k,{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</time><h3>${r.status==="done"?"Entrenamiento realizado":r.status==="missed"?"Día sin ejercicio":"Registro de seguimiento"}</h3><p>${r.note||"Actividad registrada en Fit90."}</p></article>`).join("")}
function renderAll(){renderHome();renderRoutines();renderCalendar();renderHistory();$("#startDate").value=data.startDate;$("#userName").value=data.name||"";$("#waterGoalInput").value=data.waterGoal;$("#glassSize").value=data.glassSize;$("#notifications").checked=!!data.notifications}
function go(page){$$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));$$("[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));let titles={home:"Resumen",workouts:"Entrenamientos",calendar:"Calendario",history:"Historial",settings:"Ajustes"};$("#pageTitle").textContent=titles[page]||"Fit90";window.scrollTo({top:0,behavior:"smooth"})}
$$("[data-page]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));$$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
$("#markDone").onclick=()=>{data.records[TODAY]={status:"done",note:"Entrenamiento marcado como completado desde Fit90."};save();toast("Entrenamiento registrado ✓")};
$("#markRest").onclick=()=>{data.records[TODAY]={status:"missed",note:"Día sin ejercicio registrado por ti."};save();toast("Día sin ejercicio registrado")};
$("#addWater").onclick=()=>{data.water[TODAY]=(data.water[TODAY]||0)+Number(data.glassSize);save();toast("Agua registrada")};
$("#undoWater").onclick=()=>{data.water[TODAY]=Math.max(0,(data.water[TODAY]||0)-Number(data.glassSize));save();toast("Registro actualizado")};
$("#prevMonth").onclick=()=>{calMonth.setMonth(calMonth.getMonth()-1);renderCalendar()};$("#nextMonth").onclick=()=>{calMonth.setMonth(calMonth.getMonth()+1);renderCalendar()};
$("#calendarDone").onclick=()=>{data.records[selected]={status:"done",note:"Entrenamiento marcado como completado desde el calendario."};save();toast("Día marcado como hecho")};
$("#calendarMissed").onclick=()=>{data.records[selected]={status:"missed",note:"Día sin ejercicio registrado desde el calendario."};save();toast("Día marcado con X")};
$("#calendarClear").onclick=()=>{delete data.records[selected];save();toast("Registro eliminado")};
$("#exerciseFilters").onclick=e=>{let b=e.target.closest("[data-filter]");if(!b)return;$$(".filter").forEach(x=>x.classList.toggle("active",x===b));renderExercises(b.dataset.filter)};
$("#saveSettings").onclick=()=>{data.startDate=$("#startDate").value||DEFAULT_START;data.name=$("#userName").value.trim();data.waterGoal=Math.max(500,Number($("#waterGoalInput").value)||2000);data.glassSize=Math.max(100,Number($("#glassSize").value)||704);save();toast("Ajustes guardados")};
$("#notifications").onchange=e=>{data.notifications=e.target.checked;save();if(e.target.checked&&"Notification"in window)Notification.requestPermission()};
$("#notifyTest").onclick=()=>{if(!("Notification"in window)){toast("Este navegador no admite notificaciones");return}Notification.requestPermission().then(p=>{if(p==="granted")new Notification("Fit90",{body:"¡Recuerda hacer una pausa y moverte un poco!"});else toast("Permite las notificaciones en el navegador")})};
$("#exportBtn").onclick=()=>{let blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="fit90-historial.json";a.click();URL.revokeObjectURL(a.href);toast("Historial exportado")};
$("#resetData").onclick=()=>{if(confirm("¿Seguro que deseas borrar tus registros y ajustes de Fit90 en este dispositivo?")){localStorage.removeItem("fit90pro");data=structuredClone(initial);save();toast("Datos reiniciados")}};
$("#profileBtn").onclick=()=>go("settings");
renderExercises();renderAll();
if("serviceWorker"in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
