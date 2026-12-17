import {sample,createGame,validGame,drawOne} from './core.mjs?v=2';
const el=id=>document.getElementById(id), key='christmas-gift-draw-v2';
let game=createGame(sample), busy=false, promptEvent=null;
try {const cache=JSON.parse(localStorage.getItem(key));if(validGame(cache) && JSON.stringify(cache.names)===JSON.stringify(sample))game=cache;} catch {}
function persist(){try{localStorage.setItem(key,JSON.stringify(game));}catch{}}
function render(){
 const left=game.names.length-game.drawn.length;
 el('remaining').textContent='剩余 '+left+' / '+game.names.length+' 份礼物';
 el('draw').disabled=busy||!left; el('draw').textContent=left?'抽一份礼物':'这局已抽完';
 el('winner').textContent=game.drawn.length?game.names[game.drawn.at(-1)]:'还没拆开第一份礼物';
 el('empty').hidden=game.drawn.length>0;el('reset').disabled=!game.drawn.length;
 el('history').replaceChildren(...game.drawn.map(i=>{const li=document.createElement('li');li.textContent=game.names[i];return li;}));
}
el('draw').onclick=()=>{
 if(busy||!drawOne(game))return;
 busy=true;persist();render();document.body.classList.add('gift-open');
 setTimeout(()=>{busy=false;document.body.classList.remove('gift-open');render();},640);
};
el('reset').onclick=()=>el('resetDialog').showModal();
el('noReset').onclick=()=>el('resetDialog').close();
el('yesReset').onclick=()=>{game=createGame(game.names);persist();render();el('resetDialog').close();};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;});
el('install').onclick=async()=>{if(promptEvent){const e=promptEvent;promptEvent=null;try{await e.prompt();return;}catch{}}el('how').showModal();};
el('closeHow').onclick=()=>el('how').close();
render();
