/* The site's music: "Gates of Light" (calm, celestial choir, strings and bells), made live with the Web Audio API.
   Same shape as the old divine-music object so the sound button keeps working. Starts on the first click or key. */
window.Music=(()=>{const C=CalmMusic;let on=true,started=false;
 return{setOn:v=>{on=v;C.setOn(v)},fade:()=>C.fade(0,1.1),start:()=>{if(!started){started=true;try{C.start(0)}catch(e){started=false}}else{try{C.start()}catch(e){}}},next:()=>{},toggle:()=>{on=!on;C.setOn(on)},level:()=>0,state:()=>C.state(),isOn:()=>on,live:()=>C.state()!=='none',name:()=>'Gates of Light'}})();
(()=>{const go=()=>{try{Music.start()}catch(e){}};
 ['pointerdown','keydown','touchstart','mousedown','click'].forEach(n=>addEventListener(n,go,{passive:true,capture:true}));
 setInterval(()=>{try{if(Music.live()&&typeof AU!=='undefined'&&AU.on!==Music.isOn())Music.setOn(AU.on)}catch(e){}},400);
})();
