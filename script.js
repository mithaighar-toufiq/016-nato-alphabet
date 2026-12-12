"use strict";
const NATO={A:["Alfa","AL-fah"],B:["Bravo","BRAH-voh"],C:["Charlie","CHAR-lee"],D:["Delta","DEL-tah"],
E:["Echo","ECK-oh"],F:["Foxtrot","FOKS-trot"],G:["Golf","GOLF"],H:["Hotel","hoh-TEL"],
I:["India","IN-dee-ah"],J:["Juliett","JEW-lee-ett"],K:["Kilo","KEE-loh"],L:["Lima","LEE-mah"],
M:["Mike","MIKE"],N:["November","no-VEM-ber"],O:["Oscar","OSS-kah"],P:["Papa","pah-PAH"],
Q:["Quebec","keh-BECK"],R:["Romeo","ROW-mee-oh"],S:["Sierra","see-AIR-rah"],T:["Tango","TANG-go"],
U:["Uniform","YOO-nee-form"],V:["Victor","VIK-tah"],W:["Whiskey","WISS-kee"],X:["Xray","ECKS-ray"],
Y:["Yankee","YANG-kee"],Z:["Zulu","ZOO-loo"],
"0":["Zero","ZEE-roh"],"1":["One","WUN"],"2":["Two","TOO"],"3":["Three","TREE"],"4":["Four","FOW-er"],
"5":["Five","FIFE"],"6":["Six","SIKS"],"7":["Seven","SEV-en"],"8":["Eight","AIT"],"9":["Nine","NIN-er"]};
const REVERSE={};
Object.entries(NATO).forEach(([ch,[word]])=>{REVERSE[word.toLowerCase()]=ch;});
REVERSE["alpha"]="A";REVERSE["juliet"]="J";REVERSE["x-ray"]="X";
const $=id=>document.getElementById(id);
function esc(s){const d=document.createElement("div");d.textContent=s;return d.innerHTML;}
function toNato(text){
  return [...text].map(ch=>{
    if(ch===" ")return '<span style="color:#999">(space)</span>';
    const hit=NATO[ch.toUpperCase()];
    if(hit)return "<b>"+esc(hit[0])+"</b>";
    return esc(ch);
  }).join(" · ");
}
function plainNato(text){
  return [...text].map(ch=>{
    if(ch===" ")return "/";
    const hit=NATO[ch.toUpperCase()];
    return hit?hit[0]:ch;
  }).join(" ");
}
function renderConvert(){
  const text=$("inText").value;
  $("outNato").innerHTML=text.trim()?toNato(text):"Your NATO spelling will appear here.";
}
$("inText").addEventListener("input",renderConvert);renderConvert();
$("copyBtn").onclick=async()=>{
  const text=$("inText").value.trim();
  if(!text){$("copyMsg").textContent="Type something first.";return;}
  try{await navigator.clipboard.writeText(plainNato(text));$("copyMsg").textContent="Copied to clipboard.";}
  catch(e){$("copyMsg").textContent="Copy not available in this browser — select the text manually.";}
};
function speak(text){
  if(!("speechSynthesis" in window))return false;
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);u.rate=0.85;
  speechSynthesis.speak(u);return true;
}
$("speakBtn").onclick=()=>{
  const text=$("inText").value.trim();
  if(!text){$("copyMsg").textContent="Type something first.";return;}
  if(!speak(plainNato(text).replace(/\//g," space ")))
    $("copyMsg").textContent="Speech is not available in this browser.";
};
function renderReverse(){
  const raw=$("inNato").value.trim();
  if(!raw){$("outText").textContent="Decoded text will appear here.";$("revErr").textContent="";return;}
  const words=raw.split(/[\s,]+/).filter(Boolean);
  let out="",bad=[];
  words.forEach(w=>{
    if(w==="/"){out+=" ";return;}
    const ch=REVERSE[w.toLowerCase()];
    if(ch)out+=ch;else bad.push(w);
  });
  $("outText").innerHTML=out?"<b>"+esc(out)+"</b>":"Nothing decoded yet.";
  $("revErr").textContent=bad.length?"Not NATO words: "+bad.join(", ")+" — check spelling (Alfa, Juliett, Xray).":"";
}
$("inNato").addEventListener("input",renderReverse);
// Chart
$("chart").innerHTML=Object.entries(NATO).map(([ch,[word,pron]])=>
 '<div class="cell" data-say="'+word+'" tabindex="0" role="button" aria-label="'+ch+" "+word+'">'+
 '<div class="L">'+ch+'</div><div class="W">'+word+'</div><div class="P">'+pron+"</div></div>").join("");
$("chart").addEventListener("click",e=>{
  const cell=e.target.closest("[data-say]");if(cell)speak(cell.dataset.say);
});
// Tabs
document.querySelectorAll(".tabs button").forEach(btn=>{
  btn.onclick=()=>{
    document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("active",b===btn));
    ["convert","reverse","chart","quiz"].forEach(t=>$("tab-"+t).hidden=t!==btn.dataset.tab);
  };
});
// Quiz
const quiz={score:0,total:0,streak:0,best:0,answer:null,locked:false};
try{quiz.best=Number(localStorage.getItem("tousi-nato-best-streak"))||0;}catch(e){}
function quizHud(){
  $("quizScore").textContent="Score: "+quiz.score+" / "+quiz.total+" · Streak: "+quiz.streak+" · Best streak: "+quiz.best;
}
function nextQuestion(){
  const letters=Object.keys(NATO).filter(c=>/[A-Z]/.test(c));
  const answer=letters[Math.floor(Math.random()*letters.length)];
  quiz.answer=answer;quiz.locked=false;
  const askWord=Math.random()<0.5;
  $("quizQ").textContent=askWord?
    'What is the NATO word for "'+answer+'"?':
    '"'+NATO[answer][0]+'" stands for which letter?';
  const options=new Set([answer]);
  while(options.size<4)options.add(letters[Math.floor(Math.random()*letters.length)]);
  const shuffled=[...options].sort(()=>Math.random()-0.5);
  $("quizOpts").innerHTML=shuffled.map(ch=>
    '<button data-ch="'+ch+'">'+(askWord?NATO[ch][0]:ch)+"</button>").join("");
  $("quizMsg").textContent="";
  quizHud();
}
$("quizOpts").addEventListener("click",e=>{
  const btn=e.target.closest("[data-ch]");
  if(!btn||quiz.locked||!quiz.answer)return;
  quiz.locked=true;quiz.total++;
  const correct=btn.dataset.ch===quiz.answer;
  btn.classList.add(correct?"right":"wrong");
  if(!correct){
    const rightBtn=$("quizOpts").querySelector('[data-ch="'+quiz.answer+'"]');
    if(rightBtn)rightBtn.classList.add("right");
  }
  if(correct){quiz.score++;quiz.streak++;
    if(quiz.streak>quiz.best){quiz.best=quiz.streak;
      try{localStorage.setItem("tousi-nato-best-streak",String(quiz.best));}catch(e){}}
    $("quizMsg").textContent="Correct — "+quiz.answer+" is "+NATO[quiz.answer][0]+".";
  }else{quiz.streak=0;
    $("quizMsg").textContent="Not quite — "+quiz.answer+" is "+NATO[quiz.answer][0]+".";}
  quizHud();
  setTimeout(nextQuestion,1400);
});
$("quizStart").onclick=()=>{
  quiz.score=0;quiz.total=0;quiz.streak=0;
  $("quizStart").textContent="Restart quiz";
  nextQuestion();
};
quizHud();
