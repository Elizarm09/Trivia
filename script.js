const preguntas = {
  harrypotter: [
    {p:"¿Quién es el padre de Harry Potter?", r:["James Potter","Sirius Black","Severus Snape","Albus Dumbledore"], c:0},
    {p:"¿Cuál es el nombre del dragón de Hagrid?", r:["Norberto","Fawkes","Aragog","Buckbeak"], c:0},
    {p:"¿Qué significa 'Expecto Patronum'?", r:["Protección","Ataque","Espero un patronus","Trae la luz"], c:0},
    {p:"¿Quién mató a Dumbledore?", r:["Severus Snape","Draco Malfoy","Bellatrix Lestrange","Lord Voldemort"], c:0},
    {p:"¿Cuál es la casa de Luna Lovegood?", r:["Ravenclaw","Hufflepuff","Gryffindor","Slytherin"], c:0},
    {p:"¿Cómo se llama el banco de los magos?", r:["Gringotts","Ollivanders","Flourish y Blotts","Madame Malkin's"], c:0},
    {p:"¿Cuál es el patronus de Harry?", r:["Ciervo","Fénix","Nutria","Liebre"], c:0},
    {p:"¿Quién es el elfo doméstico que Harry libera?", r:["Dobby","Kreacher","Winky","Hokey"], c:0},
    {p:"¿Qué objeto destruyó Ron en la Cámara de los Secretos?", r:["Colmillo de basilisco","Espada de Gryffindor","Diario de Riddle","Copa de Hufflepuff"], c:0},
    {p:"¿Cómo se llama la lechuza de Harry?", r:["Hedwig","Pigwidgeon","Errol","Crookshanks"], c:0}
  ],
  general: [
    {p:"¿Cuál es la capital de Francia?", r:["París","Londres","Roma","Madrid"], c:0},
    {p:"¿Quién pintó la Mona Lisa?", r:["Leonardo da Vinci","Michelangelo","Picasso","Van Gogh"], c:0},
    {p:"¿En qué año llegó el hombre a la Luna?", r:["1969","1975","1965","1957"], c:0},
    {p:"¿Cuál es el planeta más grande del sistema solar?", r:["Júpiter","Saturno","Neptuno","Urano"], c:0},
    {p:"¿Quién escribió 'Cien años de soledad'?", r:["Gabriel García Márquez","Mario Vargas Llosa","Pablo Neruda","Julio Cortázar"], c:0},
    {p:"¿Cuántos lados tiene un hexágono?", r:["6","8","5","7"], c:0},
    {p:"¿Cuál es el océano más grande?", r:["Pacífico","Atlántico","Índico","Ártico"], c:0},
    {p:"¿En qué continente está Egipto?", r:["África","Asia","Europa","Oceanía"], c:0},
    {p:"¿Quién descubrió la penicilina?", r:["Alexander Fleming","Louis Pasteur","Marie Curie","Albert Einstein"], c:0},
    {p:"¿Cuál es el símbolo químico del oro?", r:["Au","Ag","Fe","Cu"], c:0}
  ]
};

let tema='',idx=0,puntos=0,correctas=0,falladas=[],segundaChance=false;
let timerInterval,tiempoRestante=20,respondiendo=false;

function mezclarArray(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}

document.querySelectorAll('.temas button').forEach(b=>b.addEventListener('click',()=>{tema=b.dataset.tema;document.getElementById('seleccion').classList.add('hidden');document.getElementById('juego').classList.remove('hidden');document.getElementById('titulo-tema').textContent=tema==='harrypotter'?'HARRY POTTER':'CULTURA GENERAL';nuevaPregunta();}));

function nuevaPregunta(){
  respondiendo=false;const q=preguntas[tema][idx];const mezcladas=mezclarArray(q.r);const posCorrecta=mezcladas.indexOf(q.r[q.c]);
  document.getElementById('pregunta').textContent=q.p;document.getElementById('actual').textContent=idx+1;
  const botones=document.querySelectorAll('.opcion');botones.forEach((btn,i)=>{btn.textContent=mezcladas[i];btn.className='opcion';btn.onclick=()=>{if(respondiendo)return;responder(i,posCorrecta,q.p,mezcladas[i],q.r[q.c]);};});
  tiempoRestante=20;document.getElementById('timer').textContent=tiempoRestante;clearInterval(timerInterval);timerInterval=setInterval(()=>{tiempoRestante--;document.getElementById('timer').textContent=tiempoRestante;if(tiempoRestante<=0){clearInterval(timerInterval);responder(-1,posCorrecta,q.p,"¡Tiempo agotado!",q.r[q.c]);}},1000);
  segundaChance=false;document.querySelectorAll('.ayuda').forEach(a=>a.classList.remove('usada'));
}

function responder(seleccionada,correcta,preguntaTxt,tuResp,respCorrecta){
  if(respondiendo)return;respondiendo=true;clearInterval(timerInterval);
  const ops=document.querySelectorAll('.opcion');ops.forEach(b=>b.onclick=null);
  if(seleccionada!==-1){ops[seleccionada].classList.add(seleccionada===correcta?'correcta':'incorrecta');}
  ops[correcta].classList.add('correcta');
  let acierto=false;if(seleccionada===correcta){puntos+=100;correctas++;acierto=true;}else if(segundaChance&&seleccionada!==-1){puntos+=50;correctas++;acierto=true;}
  if(!acierto&&(seleccionada!==-1||tiempoRestante<=0)){falladas.push({pregunta:preguntaTxt,tu:tuResp,correcta:respCorrecta});}
  document.getElementById('puntos').textContent=puntos;
  setTimeout(()=>{idx++;if(idx<preguntas[tema].length)nuevaPregunta();else finalizar();},2000);
}

document.getElementById('bomba').onclick=()=>{if(document.getElementById('bomba').classList.contains('usada')||puntos<200)return;puntos-=200;document.getElementById('puntos').textContent=puntos;document.getElementById('bomba').classList.add('usada');let e=0;document.querySelectorAll('.opcion').forEach(op=>{if(e<2&&op.textContent!==preguntas[tema][idx].r[preguntas[tema][idx].c]){op.classList.add('eliminada');op.onclick=null;e++;}});};
document.getElementById('doble').onclick=()=>{if(document.getElementById('doble').classList.contains('usada')||puntos<100)return;puntos-=100;document.getElementById('puntos').textContent=puntos;segundaChance=true;document.getElementById('doble').classList.add('usada');};
document.getElementById('hallar').onclick=()=>{if(document.getElementById('hallar').classList.contains('usada')||puntos<500)return;puntos-=500;document.getElementById('puntos').textContent=puntos;document.getElementById('hallar').classList.add('usada');clearInterval(timerInterval);const correctaBtn=[...document.querySelectorAll('.opcion')].find(btn=>btn.textContent===preguntas[tema][idx].r[preguntas[tema][idx].c]);const i=[...document.querySelectorAll('.opcion')].indexOf(correctaBtn);responder(i,i,preguntas[tema][idx].p,correctaBtn.textContent,preguntas[tema][idx].r[preguntas[tema][idx].c]);};

function finalizar(){
  document.getElementById('juego').classList.add('hidden');document.getElementById('final').classList.remove('hidden');
  document.getElementById('correctas-final').textContent=correctas;document.getElementById('total-final').textContent=preguntas[tema].length;document.getElementById('puntos-final').textContent=puntos;
  confetti({particleCount:500,spread:120,origin:{y:0.6}});
  const lista=document.getElementById('falladas');
  if(falladas.length===0){lista.innerHTML=`<p style="font-size:2.8rem;color:#90ee90;margin:50px 0;">¡PERFECTO!<br>Acertaste todas</p>`;}else{lista.innerHTML=falladas.map((f,i)=>`<div style="background:rgba(255,255,255,0.12);padding:25px;margin:20px 0;border-radius:25px;border-left:8px solid #ff6b6b;"><p style="font-weight:bold;color:#fff;">${i+1}. ${f.pregunta}</p><p style="color:#ff9999;">Tú: <strong>${f.tu}</strong></p><p style="color:#90ee90;">Correcta: <strong>${f.correcta}</strong></p></div>`).join('');}
}