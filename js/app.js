var P=[
["Take a diagnostic mock|Record scores and difficult topics","Quant: fractions and percentages|Reasoning: inequalities|English: parts of speech","Quant: simplification|Reasoning: syllogisms|English: reading comprehension","Quant: number series|Reasoning: direction sense|English: subject–verb agreement","Quant: percentage practice|Reasoning: blood relations|English: error spotting","Sectional test: Quant|Sectional test: Reasoning|Sectional test: English","R"],
["Quant: ratio and proportion|Reasoning: coding-decoding|English: vocabulary in context","Quant: averages|Reasoning: order and ranking|English: cloze test","Quant: percentage word problems|Reasoning: inequalities and syllogisms|English: comprehension","Quant: simplification timed set|Reasoning: alphanumeric series|English: sentence correction","Mixed practice from Weeks 1–2|Review current-affairs notes","Prelims-style sectional test|Review each error","R"],
["Quant: profit and loss|Reasoning: linear seating arrangement|English: cloze test","Quant: discount|Reasoning: circular seating basics|English: para-jumbles","Quant: averages and ratios mixed practice|Reasoning: direction and blood relations|English: comprehension","Quant: number series timed set|Reasoning: seating arrangement practice|English: error spotting","Banking awareness: basic banking terms|Review current affairs|Practise all three subjects","One mock or three timed section tests|Review it","R"],
["Quant: time and work|Reasoning: floor puzzle basics|English: grammar revision","Quant: pipes and cisterns|Reasoning: box/floor puzzle|English: reading comprehension","Quant: time and distance|Reasoning: mixed seating arrangement|English: cloze test","Quant: trains and boats basics|Reasoning: syllogisms and inequalities|English: sentence rearrangement","Review arithmetic topics|Write a one-page current-affairs summary","Full Prelims mock|Review it carefully","R"],
["Quant: quadratic equations|Reasoning: puzzles|English: comprehension","Quant: data interpretation (tables)|Reasoning: input-output basics|English: error spotting","Quant: DI (bar graphs)|Reasoning: puzzles timed set|English: cloze test","Quant: arithmetic mixed set|Reasoning: coding-decoding and series|English: para-jumbles","Banking awareness and current affairs|Revise vocabulary","One mock|Record score, accuracy and time use","R"],
["Quant: DI (line graphs)|Reasoning: seating and puzzles|English: comprehension","Quant: DI (caselets basics)|Reasoning: input-output|English: grammar mixed set","Quant: time and work revision|Reasoning: syllogisms and inequalities|English: cloze test","Quant: time and distance revision|Reasoning: puzzle timed set|English: sentence correction","Review Weeks 1–5|Revise current-affairs notes","Full Prelims mock|Review every wrong and guessed answer","R"],
["Quant: arithmetic mixed practice|Reasoning: puzzle set|English: timed comprehension","Quant: DI (mixed charts)|Reasoning: seating arrangement|English: cloze and error spotting","Mains awareness: banking and financial terms|Quant: DI practice","Reasoning: longer puzzles|English: descriptive writing (if your exam includes it)","Quant and Reasoning weak-topic practice|Revise current affairs","One full mock|Update your mistake log","R"],
["Full Prelims mock|Review it","Practise your weakest Quant topics","Practise your weakest Reasoning topics","Practise your weakest English topics","Banking and current-affairs revision|One short descriptive answer, if relevant","Second full mock|Compare results with Day 1","R"],
["Timed Quant section|Review calculations and skipped questions","Timed Reasoning section|Review puzzle selection and time use","Timed English section|Review comprehension and grammar errors","Mains DI and banking-awareness practice","Mixed Prelims practice|Revise current affairs","Full mock|Review and note three priorities for next week","R"],
["Full mock|Review it","Weakest Quant topic|Short timed set","Weakest Reasoning topic|Short timed set","Weakest English topic|Short timed set","Banking awareness and current-affairs quiz|Revise errors","Full mock|Compare accuracy and time with Day 1","R"],
["Full mock|Detailed review","Revise formulas|Mixed Quant questions","Mixed Reasoning sets under time limits","English section practice|Review vocabulary and grammar notes","Revise banking and current affairs|Descriptive writing, if relevant","Full mock|Review repeat mistakes","R"],
["Full mock under exam conditions|Review it","Revise formulas, shortcuts and common calculation errors","Revise Reasoning question types and puzzle strategies","Revise English notes|Short timed English set","Revise current affairs and banking-awareness notes","Final mock early in the day|Review only key mistakes","Rest|Organise exam materials|Check the official exam instructions"]
];
var S={start:"",done:{},mocks:[],mist:[]},wk=0;
try{var raw=localStorage.getItem("bankprep.v1");if(raw)S=Object.assign(S,JSON.parse(raw))}catch(e){}
function save(){try{localStorage.setItem("bankprep.v1",JSON.stringify(S))}catch(e){}}
function $(i){return document.getElementById(i)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function tasks(w,d){var t=P[w][d];if(t==="R")return["Light revision or rest"];var a=t.split("|");if(d<6&&w!==7&&a.length>1&&a.every(function(x){return!/review|mock/i.test(x)}))a.push("Review mistakes (15 min)");return a}
function dayKey(w,d,i){return w+"-"+d+"-"+i}
function dayDone(w,d){var t=tasks(w,d);return t.every(function(_,i){return S.done[dayKey(w,d,i)]})}
function weekDone(w){for(var d=0;d<7;d++)if(!dayDone(w,d))return false;return true}
function todayIdx(){if(!S.start)return -1;var n=Math.floor((new Date(new Date().toDateString())-new Date(S.start+"T00:00:00"))/864e5);return n>=0&&n<84?n:-1}
function renderWeeks(){var h="";for(var w=0;w<12;w++)h+='<button data-w="'+w+'" class="'+(w===wk?"on ":"")+(weekDone(w)?"full":"")+'" aria-label="Week '+(w+1)+'">W'+(w+1)+'</button>';$("weeks").innerHTML=h}
function renderDays(){var ti=todayIdx(),h="";for(var d=0;d<7;d++){var t=tasks(wk,d),isT=ti===wk*7+d,dn=dayDone(wk,d);
 h+='<details class="day'+(dn?" done":"")+(isT?" today":"")+'"'+(isT||d===0&&ti<0||(ti>=0&&Math.floor(ti/7)!==wk&&d===0)?" open":"")+'><summary><span>Day '+(d+1)+(isT?" (today)":"")+'</span><span class="n">'+t.filter(function(_,i){return S.done[dayKey(wk,d,i)]}).length+"/"+t.length+'</span></summary><ul>';
 t.forEach(function(x,i){h+='<li><label><input type="checkbox" data-k="'+dayKey(wk,d,i)+'"'+(S.done[dayKey(wk,d,i)]?" checked":"")+'><span>'+esc(x)+'</span></label></li>'});
 h+='</ul></details>'}
 $("days").innerHTML=h}
function renderStats(){var tot=0,dn=0,days=0;for(var w=0;w<12;w++)for(var d=0;d<7;d++){var t=tasks(w,d);tot+=t.length;t.forEach(function(_,i){if(S.done[dayKey(w,d,i)])dn++});if(dayDone(w,d))days++}
 var p=Math.round(dn/tot*100);$("pbar").firstElementChild.style.width=p+"%";$("pbar").setAttribute("aria-valuenow",p);
 var last=S.mocks.length?S.mocks[S.mocks.length-1]:null;
 $("stats").innerHTML='<span><b>'+p+'%</b> of tasks done</span><span><b>'+days+'</b>/84 days complete</span><span><b>'+S.mocks.length+'</b> mocks logged</span>'+(last?'<span>Last mock <b>'+Math.round(last.s/last.o*100)+'%</b></span>':'')}
function renderMocks(){var m=S.mocks.slice().sort(function(a,b){return a.d<b.d?-1:1});
 if(!m.length){$("chart").innerHTML='<div class="empty">Add your first mock score to see your trend.</div>';$("mlist").innerHTML="";return}
 var W=640,H=180,pad=28,pts=m.map(function(x,i){var px=m.length>1?pad+i*(W-2*pad)/(m.length-1):W/2;return{x:px,y:H-pad-(x.s/x.o)*(H-2*pad),p:Math.round(x.s/x.o*100)}});
 var svg='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Mock score percentage over time" class="chart-svg"><line x1="'+pad+'" y1="'+(H-pad)+'" x2="'+(W-pad)+'" y2="'+(H-pad)+'" stroke="currentColor" opacity=".25"/>';
 svg+='<polyline fill="none" stroke="var(--acc)" stroke-width="3" points="'+pts.map(function(p){return p.x+","+p.y}).join(" ")+'"/>';
 pts.forEach(function(p){svg+='<circle cx="'+p.x+'" cy="'+p.y+'" r="5" fill="var(--acc)"/><text x="'+p.x+'" y="'+(p.y-10)+'" text-anchor="middle" font-size="13" fill="currentColor">'+p.p+'%</text>'});
 $("chart").innerHTML=svg+'</svg>';
 var h='<table><tr><th>Date</th><th>Mock</th><th>Score</th><th></th></tr>';
 S.mocks.slice().reverse().forEach(function(x){var i=S.mocks.indexOf(x);h+='<tr><td>'+esc(x.d)+'</td><td>'+esc(x.n)+'</td><td>'+x.s+'/'+x.o+' ('+Math.round(x.s/x.o*100)+'%)</td><td><button class="x" data-dm="'+i+'" aria-label="Delete mock">×</button></td></tr>'});
 $("mlist").innerHTML=h+'</table>'}
function renderMist(){if(!S.mist.length){$("xlist").innerHTML='<div class="empty">No mistakes logged yet. After each mock, note why you missed a question.</div>';return}
 var c={};S.mist.forEach(function(x){c[x.r]=(c[x.r]||0)+1});
 var h='<p class="rt">'+Object.keys(c).map(function(k){return k+": <b>"+c[k]+"</b>"}).join(" &nbsp; ")+'</p><table><tr><th>Topic</th><th>Reason</th><th>Note</th><th></th></tr>';
 S.mist.slice().reverse().forEach(function(x){var i=S.mist.indexOf(x);h+='<tr><td>'+esc(x.t)+'</td><td>'+esc(x.r)+'</td><td>'+esc(x.n)+'</td><td><button class="x" data-dx="'+i+'" aria-label="Delete mistake">×</button></td></tr>'});
 $("xlist").innerHTML=h+'</table>'}
function renderToday(){var ti=todayIdx(),el=$("today");
 if(ti<0){el.innerHTML='<div class="card"><h2>Today’s checklist</h2><p class="empty">Set your plan start date above and today’s tasks will appear here. You can also open the Full plan tab and tick off any day.</p></div>';return}
 var w=Math.floor(ti/7),d=ti%7,t=tasks(w,d),n=t.filter(function(_,i){return S.done[dayKey(w,d,i)]}).length;
 var h='<div class="card big"><h2>Week '+(w+1)+', Day '+(d+1)+'</h2><p class="sub">'+(n===t.length?'<span class="alldone">All done for today. Nice work.</span>':n+' of '+t.length+' tasks done')+'</p>';
 t.forEach(function(x,i){h+='<label><input type="checkbox" data-k="'+dayKey(w,d,i)+'"'+(S.done[dayKey(w,d,i)]?' checked':'')+'><span>'+esc(x)+'</span></label>'});
 el.innerHTML=h+'</div>'}
function all(){renderToday();renderWeeks();renderDays();renderStats();renderMocks();renderMist()}
$("today").addEventListener("change",function(e){var k=e.target.dataset.k;if(!k)return;if(e.target.checked)S.done[k]=1;else delete S.done[k];save();all()});
document.addEventListener("click",function(e){var t=e.target;
 if(t.dataset.w!==undefined){wk=+t.dataset.w;renderWeeks();renderDays()}
 if(t.dataset.t){["today","plan","mocks","mist"].forEach(function(k){$(k).hidden=k!==t.dataset.t});document.querySelectorAll("nav button").forEach(function(b){b.setAttribute("aria-selected",b===t)})}
 if(t.dataset.dm){S.mocks.splice(+t.dataset.dm,1);save();all()}
 if(t.dataset.dx){S.mist.splice(+t.dataset.dx,1);save();all()}
});
$("days").addEventListener("change",function(e){var k=e.target.dataset.k;if(!k)return;if(e.target.checked)S.done[k]=1;else delete S.done[k];save();var open=[].map.call(document.querySelectorAll(".day"),function(x){return x.open});renderToday();renderWeeks();renderDays();renderStats();document.querySelectorAll(".day").forEach(function(x,i){x.open=open[i]})});
$("start").value=S.start;$("md").value=new Date().toISOString().slice(0,10);
$("start").addEventListener("change",function(){S.start=this.value;save();var ti=todayIdx();if(ti>=0)wk=Math.floor(ti/7);all()});
$("goToday").addEventListener("click",function(){var ti=todayIdx();if(ti<0){alert("Set a plan start date within the last 12 weeks to jump to today.");return}wk=Math.floor(ti/7);all()});
$("addMock").addEventListener("click",function(){var s=+$("ms").value,o=+$("mo").value;if(!$("ms").value||!o){alert("Enter your score and the total marks.");return}S.mocks.push({d:$("md").value,n:$("mn").value||"Mock",s:s,o:o});$("ms").value="";$("mn").value="";save();all()});
$("addMist").addEventListener("click",function(){if(!$("xt").value.trim()){alert("Enter the topic.");return}S.mist.push({t:$("xt").value.trim(),r:$("xr").value,n:$("xn").value.trim()});$("xt").value="";$("xn").value="";save();all()});
var t0=todayIdx();if(t0>=0)wk=Math.floor(t0/7);
all();

$("exportBtn").addEventListener("click",function(){var b=new Blob([JSON.stringify(S,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="skill-tracker-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},1000)});
$("importFile").addEventListener("change",function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);if(!d||typeof d.done!=="object"||!Array.isArray(d.mocks)||!Array.isArray(d.mist))throw 0;
S={start:typeof d.start==="string"?d.start:"",done:d.done,mocks:d.mocks.filter(function(x){return x&&typeof x.s==="number"&&typeof x.o==="number"&&x.o>0}),mist:d.mist.filter(function(x){return x&&typeof x.t==="string"})};save();$("start").value=S.start;all();alert("Backup restored.")}catch(e){alert("That file is not a valid backup.")}};r.readAsText(f);this.value=""});
if("serviceWorker" in navigator&&location.protocol.indexOf("http")===0)window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});

