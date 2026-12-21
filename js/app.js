const $ = (s) => document.querySelector(s);
const mainNav = $("#mainNav");
$("#menuBtn").addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mainNav.classList.remove("open")));
$("#year").textContent = new Date().getFullYear();
$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  $("#themeToggle").textContent = document.body.classList.contains("light-theme") ? "☾" : "☼";
});

const modal = $("#gameModal"), content = $("#gameContent"), title = $("#modalTitle");
$("#closeModal").addEventListener("click", closeGame);
modal.addEventListener("click", e => { if(e.target === modal) closeGame(); });
document.addEventListener("keydown", e => { if(e.key === "Escape" && !modal.hidden) closeGame(); });
function closeGame(){ modal.hidden = true; content.innerHTML = ""; }
function openGame(name){ modal.hidden = false; content.innerHTML = ""; ({typing:typingGame,memory:memoryGame,shortcuts:shortcutGame,math:mathGame}[name] || (()=>{}))(); }

document.querySelectorAll("[data-game]").forEach(b => b.addEventListener("click", () => openGame(b.dataset.game)));

function typingGame(){
 title.textContent = "Typing Sprint";
 const phrases = ["Practice makes progress.","Small steps build big skills.","Keep your focus and keep learning.","The quick brown fox jumps over the lazy dog."];
 const phrase = phrases[Math.floor(Math.random()*phrases.length)];
 content.innerHTML = `<div class="game-area"><p>Type the sentence below as accurately as you can.</p><div class="game-word" id="typingPhrase"></div><input id="typingInput" placeholder="Start typing…" autocomplete="off"><p class="feedback" id="typingFeedback">Timer starts when you type.</p><button id="typingAgain">New sentence</button></div>`;
 $("#typingPhrase").textContent = phrase;
 const input=$("#typingInput"), feedback=$("#typingFeedback"); let start=null, done=false;
 input.addEventListener("input",()=>{if(!start)start=Date.now(); if(input.value===phrase&&!done){done=true;const sec=Math.max(1,(Date.now()-start)/1000);const wpm=Math.round(phrase.split(" ").length/(sec/60));feedback.textContent=`Completed! Approx. ${wpm} words per minute.`;}else feedback.textContent=phrase.startsWith(input.value)?"Keep going…":"Check your typing and try to match the sentence.";});
 $("#typingAgain").onclick=typingGame; input.focus();
}
function memoryGame(){
 title.textContent="Memory Match";
 const symbols=["◆","●","▲","★","✚","♥","☀","■"]; let deck=[...symbols,...symbols].sort(()=>Math.random()-.5), first=null, lock=false, matched=0, moves=0;
 content.innerHTML=`<div class="game-area"><p>Find all 8 matching pairs. Select two cards at a time.</p><p id="memoryScore">Moves: 0 · Pairs: 0/8</p><div class="memory-board" id="memoryBoard"></div><p class="feedback" id="memoryFeedback"></p><button id="memoryAgain">Shuffle and restart</button></div>`;
 const board=$("#memoryBoard");
 deck.forEach((symbol,i)=>{const btn=document.createElement("button");btn.className="memory-tile";btn.textContent="?";btn.setAttribute("aria-label","Hidden card");btn.onclick=()=>{if(lock||btn.classList.contains("matched")||btn===first||btn.textContent!=="?")return;btn.textContent=symbol;btn.setAttribute("aria-label",symbol);if(!first){first=btn;return;}moves++;if(first.textContent===symbol){first.classList.add("matched");btn.classList.add("matched");matched++;first=null;$("#memoryFeedback").textContent=matched===8?"Great work — all pairs found!": "A match!";}else{lock=true;const prev=first;first=null;setTimeout(()=>{prev.textContent="?";btn.textContent="?";prev.setAttribute("aria-label","Hidden card");btn.setAttribute("aria-label","Hidden card");lock=false;},650);}$("#memoryScore").textContent=`Moves: ${moves} · Pairs: ${matched}/8`;};board.appendChild(btn);});
 $("#memoryAgain").onclick=memoryGame;
}
const shortcutQuestions=[
 {q:"Which shortcut copies selected text or a file?",o:["Ctrl + C","Ctrl + V","Ctrl + Z","Ctrl + P"],a:0,why:"Ctrl + C is the common Copy shortcut."},
 {q:"Which shortcut pastes copied content?",o:["Ctrl + X","Ctrl + V","Ctrl + A","Ctrl + S"],a:1,why:"Ctrl + V pastes copied or cut content."},
 {q:"Which shortcut selects everything in the current area?",o:["Ctrl + A","Ctrl + F","Ctrl + N","Ctrl + W"],a:0,why:"Ctrl + A means Select All."},
 {q:"Which shortcut usually saves the current file?",o:["Ctrl + P","Ctrl + S","Ctrl + D","Ctrl + R"],a:1,why:"Ctrl + S saves the current document or file."},
 {q:"Which shortcut undoes the last action?",o:["Ctrl + Y","Ctrl + U","Ctrl + Z","Ctrl + H"],a:2,why:"Ctrl + Z is Undo."}
];
function shortcutGame(){
 title.textContent="Shortcut Master";let index=0,score=0;
 function render(){const q=shortcutQuestions[index];content.innerHTML=`<div class="game-area"><p>Question ${index+1} of ${shortcutQuestions.length} · Score ${score}</p><h3>${q.q}</h3><div class="choice-list">${q.o.map((v,i)=>`<button data-choice="${i}">${v}</button>`).join("")}</div><p class="feedback" id="shortcutFeedback"></p></div>`;content.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>{content.querySelectorAll("[data-choice]").forEach(x=>x.disabled=true);const correct=Number(b.dataset.choice)===q.a;if(correct)score++;$("#shortcutFeedback").textContent=(correct?"Correct! ":"Not quite. ")+q.why;const next=document.createElement("button");next.textContent=index===shortcutQuestions.length-1?"See result":"Next question";next.onclick=()=>{index++;if(index<shortcutQuestions.length)render();else content.innerHTML=`<div class="game-area"><h3>Round complete!</h3><div class="game-word">${score} / ${shortcutQuestions.length}</div><p>You got ${score} correct answers.</p><button id="shortcutAgain">Play again</button></div>`,$("#shortcutAgain").onclick=shortcutGame;};content.querySelector(".game-area").appendChild(next);});}
 render();
}
function mathGame(){
 title.textContent="Quick Math";let score=0,round=0,answer=0;
 function next(){round++;if(round>8){content.innerHTML=`<div class="game-area"><h3>Round complete!</h3><div class="game-word">${score} / 8</div><p>Your score. Keep practising to improve.</p><button id="mathAgain">Play again</button></div>`;$("#mathAgain").onclick=mathGame;return;}
 const a=2+Math.floor(Math.random()*18),b=2+Math.floor(Math.random()*12),op=Math.random()>.5?"+":"×";answer=op==="+"?a+b:a*b;
 content.innerHTML=`<div class="game-area"><p>Question ${round} of 8 · Score ${score}</p><div class="game-word">${a} ${op} ${b} = ?</div><input id="mathAnswer" type="number" inputmode="numeric" placeholder="Your answer"><p class="feedback" id="mathFeedback"></p><button id="mathSubmit">Check answer</button></div>`;
 const check=()=>{const val=Number($("#mathAnswer").value);if($("#mathAnswer").value.trim()==="")return; if(val===answer){score++;$("#mathFeedback").textContent="Correct!";}else $("#mathFeedback").textContent=`Good try. The answer was ${answer}.`;$("#mathSubmit").textContent="Next";$("#mathSubmit").onclick=next;};$("#mathSubmit").onclick=check;$("#mathAnswer").addEventListener("keydown",e=>{if(e.key==="Enter")check();});
 }
 next();
}

const defaultPython = `name = "Player"\nprint("Hello, " + name + "!")\nprint("Welcome to Gameplay2")`;
$("#resetPython").onclick=()=>{$("#pythonCode").value=defaultPython;$("#pythonOutput").textContent="Your output will appear here.";$("#outputStatus").textContent="Waiting for code…";$("#pyStatus").textContent="READY";};
let pyodidePromise=null;
async function getPython(){if(!pyodidePromise){$("#pyStatus").textContent="LOADING";pyodidePromise=loadPyodide();}return pyodidePromise;}
$("#runPython").addEventListener("click",async()=>{
 const run=$("#runPython"),out=$("#pythonOutput"),status=$("#outputStatus"),code=$("#pythonCode").value;
 run.disabled=true;run.textContent="Running…";$("#pyStatus").textContent="WORKING";status.textContent="Starting Python…";out.textContent="";
 try{const py=await getPython();let lines=[];py.setStdout({batched:s=>lines.push(s)});py.setStderr({batched:s=>lines.push(s)});await py.runPythonAsync(code);out.textContent=lines.join("\n")||"(Program finished with no printed output.)";status.textContent="Finished";$("#pyStatus").textContent="DONE";}
 catch(err){out.textContent=String(err);status.textContent="Check your code";$("#pyStatus").textContent="ERROR";}
 finally{run.disabled=false;run.textContent="▶ Run code";}
});
