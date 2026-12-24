(() => {
  const figure = document.querySelector("figure");
  const canvas = figure.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const toggle = figure.querySelector("button");
  const points = [];
  const threads = [];
  const palette = ["#493042", "#9d4768", "#d96890", "#f9a5bb", "#ffe2d6", "#83a58a", "#50775e", "#efc16d"];
  let seed = 412;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function stroke(coords, color) {
    threads.push({ coords, color });
  }
  function stalk(x, y, z) {
    const coords = [];
    for (let j = 0; j <= 45; j++) {
      const t = j / 45;
      const px = 216 + (x - 216) * t * t + 8 * Math.sin(t * Math.PI);
      const py = 448 + (y - 448) * t;
      coords.push([px, py, z * t]);
      for (let k = 0; k < 5; k++) points.push([px + random()*3, py + random()*6, z*t, 6]);
    }
    stroke(coords, 5);
  }
  function leaf(x, y, dx, dy) {
    for (let rib = -3; rib <= 3; rib++) {
      const coords = [];
      for (let j = 0; j <= 25; j++) {
        const t = j / 25, width = Math.sin(Math.PI*t) * rib * 3;
        const px = x + dx*t, py = y + dy*t - 18*Math.sin(Math.PI*t) + width;
        coords.push([px, py, width]);
        for(let k=0;k<3;k++) points.push([px+random()*3,py+random()*3,width,5+(k%2)]);
      }
      stroke(coords, 6);
    }
  }
  function lily(x, y, z, size, twist, tilt) {
    stalk(x,y,z);
    for(let petal=0;petal<6;petal++) {
      const angle=twist+petal*Math.PI/3;
      function surface(t,v) {
        const width=Math.sin(Math.PI*t)**0.86 * (petal%2?14:18)*v;
        const radius=53*t+8*t*t;
        const across=radius*Math.cos(angle)-width*Math.sin(angle);
        const around=radius*Math.sin(angle)+width*Math.cos(angle);
        const cup=31*Math.sin(Math.PI*t*.85)-14*t*t+5*v*v*Math.sin(Math.PI*t);
        return [x+size*across,y+size*(around*tilt-cup*.78),z+size*(cup+around*.55)];
      }
      for(let j=0;j<480;j++){
        const t=random(), v=random()*2-1;
        const color=Math.abs(v)>.83||t>.94?4:t<.27?1:random()<.20?3:2;
        points.push([...surface(t,v),color]);
      }
      for(const v of [-1,-.55,0,.55,1]){
        stroke(Array.from({length:25},(_,j)=>surface(j/24,v)),Math.abs(v)===1?3:1);
      }
    }
    for(let j=0;j<6;j++){
      const angle=twist+j*Math.PI/3;
      const tip=[x+size*12*Math.cos(angle),y-size*(15+6*Math.sin(angle)),z+18];
      stroke([[x,y,z],tip],7);
      for(let k=0;k<14;k++) points.push([tip[0]+4*random()-2,tip[1]+2*random(),tip[2],7]);
    }
  }
  leaf(215,372,-80,-55); leaf(216,337,92,-74); leaf(201,285,-73,-60); leaf(233,265,73,-43);
  lily(192,145,3,1.03,-.32,.82);
  lily(125,241,15,.92,.28,.63);
  lily(273,199,-8,.95,.38,.76);

  let phase=0, frame=0, last=0, yaw=0, pitch=0, targetYaw=0, targetPitch=0;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  let paused=motion.matches, visible=true;
  function project(x,y,z){
    const weight=(448-y)/350;
    const wave=weight*Math.sin(phase*.72+y*.012)*2.7;
    return [210+(x-210)*Math.cos(yaw)+z*Math.sin(yaw)+wave,
      y+z*pitch+weight*1.7*Math.sin(phase*.9+x*.03)];
  }
  function draw(){
    ctx.setTransform(canvas.width/420,0,0,canvas.height/490,0,0);
    ctx.clearRect(0,0,420,490);
    ctx.lineWidth=.75;
    for(const {coords,color} of threads){
      ctx.strokeStyle=palette[color];ctx.globalAlpha=.56;ctx.beginPath();
      coords.forEach(([x,y,z],i)=>{const [a,b]=project(x,y,z);if(i)ctx.lineTo(a,b);else ctx.moveTo(a,b)});
      ctx.stroke();
    }
    const dust=palette.map(()=>new Path2D());
    for(const [x,y,z,c] of points){
      const [a,b]=project(x,y,z);
      const r=.8+.45*(1+Math.sin(phase*1.4+x*.71+y*.39));
      dust[c].rect(a,b,r,r);
    }
    ctx.globalAlpha=.86;
    dust.forEach((layer,i)=>{ctx.fillStyle=palette[i];ctx.fill(layer)});
    ctx.globalAlpha=1;
  }
  function tick(now){
    frame=0;
    if(!visible||document.hidden||paused)return;
    if(now-last>=32){
      phase+=Math.min(now-last,65)/1000;last=now;
      yaw+=(targetYaw+.12*Math.sin(phase*.45)-yaw)*.1;
      pitch+=(targetPitch-pitch)*.1;
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);last=performance.now();
    toggle.textContent=paused?"Play":"Pause";
    if(visible&&!document.hidden&&!paused)frame=requestAnimationFrame(tick);
  }
  function togglePlay(){paused=!paused;sync()}
  toggle.addEventListener("click",togglePlay);
  document.addEventListener("keydown",e=>{
    if(e.code==="Space"&&e.target===document.body&&!e.repeat){e.preventDefault();togglePlay()}
  });
  canvas.addEventListener("pointermove",e=>{
    const box=canvas.getBoundingClientRect();targetYaw=((e.clientX-box.left)/box.width-.5)*.95;
    targetPitch=((e.clientY-box.top)/box.height-.5)*.32;
  });
  function reset(){targetYaw=0;targetPitch=0}
  canvas.addEventListener("pointerleave",reset);
  canvas.addEventListener("pointerup",reset);
  motion.addEventListener("change",()=>{paused=motion.matches;sync()});
  document.addEventListener("visibilitychange",sync);
  canvas.hidden=false;toggle.hidden=false;figure.querySelector("svg").setAttribute("hidden","");
  new ResizeObserver(()=>{
    const scale=Math.min(devicePixelRatio,2);
    canvas.width=Math.max(1,Math.round(canvas.clientWidth*scale));
    canvas.height=Math.max(1,Math.round(canvas.clientHeight*scale));
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
  sync();
})();
