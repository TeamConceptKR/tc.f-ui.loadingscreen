// Meshed gradient animation logic (adapted from welcome page, tuned for blue palette)
(function(){
  class GradientAnimator {
    constructor(){
      this.gradients = [];
  this.animationSpeed = 0.55; // slightly faster initial base
  this.targetCruise = 0.2;    // refined cruise speed
  this.entryPeak = 1.0;      // brief higher peak speed
      this.isAnimating = false;
      this.maxSpeed = 4.0;       // cap per-blob velocity multiplier
      this.fadeInDone = false;
    }
    init(){
  const els = document.querySelectorAll('.g1, .g2, .g3, .g4, .g5');
      els.forEach(el => {
        let startX, startY;
        if(el.classList.contains('g5')){ // central teal anchor
          startX = window.innerWidth/2; startY = window.innerHeight/2;
        } else if(el.classList.contains('g4')) { // near center slight offset
          startX = window.innerWidth/2 + (Math.random()-0.5)*260;
          startY = window.innerHeight/2 + (Math.random()-0.5)*260;
        } else { // others random
          startX = Math.random()*window.innerWidth;
          startY = Math.random()*window.innerHeight;
        }
        const g = {
          element: el,
          x: startX,
          y: startY,
          targetX: Math.random()*window.innerWidth,
            targetY: Math.random()*window.innerHeight,
          vx:0, vy:0,
          speed: 0.55 + Math.random()*0.55,
          changeTimer:0,
          changeInterval: 2500 + Math.random()*3500
        };
        this.gradients.push(g);
        this.setNewTarget(g);
      });
      this.startAnimation();
      // Fade-in + speed curve sequence
      requestAnimationFrame(()=>{
        const bg = document.getElementById('gradientBg');
        if(bg) bg.style.opacity = '1';
        // faster acceleration phase to peak, then settle with gentle ease
        this.changeSpeed(this.entryPeak, 600, ()=>{
          this.changeSpeed(this.targetCruise, 3000);
        });
      });
      // responsive coverage on resize
      window.addEventListener('resize', ()=> this.handleResize());
    }
    setNewTarget(g){
      const margin = 180;
      g.targetX = margin + Math.random()*(window.innerWidth - margin*2);
      g.targetY = margin + Math.random()*(window.innerHeight - margin*2);
    }
    startAnimation(){ if(this.isAnimating) return; this.isAnimating = true; this.animate(); }
    animate(){
      if(!this.isAnimating) return;
      this.gradients.forEach(g=>{
        const dx = g.targetX - g.x;
        const dy = g.targetY - g.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        g.changeTimer += 16;
        if(g.changeTimer >= g.changeInterval || dist < 60){
          this.setNewTarget(g);
          g.changeTimer = 0;
          g.changeInterval = 2500 + Math.random()*3500;
        }
        const easing = 0.028 * g.speed * this.animationSpeed;
        g.vx += dx * easing; g.vy += dy * easing;
        g.vx *= 0.955; g.vy *= 0.955; // damping
        const maxS = this.maxSpeed * this.animationSpeed;
        const s = Math.sqrt(g.vx*g.vx + g.vy*g.vy);
        if(s > maxS){ g.vx = (g.vx/s)*maxS; g.vy = (g.vy/s)*maxS; }
        // soft boundary repulsion (prevents sudden flip). Starts applying force before hitting edge.
        const repelPad = 180;          // distance from edge where repulsion begins
        const hardPad  = 260;          // absolute outer limit (fallback clamp)
        const fxScale  = 0.0026 * this.animationSpeed; // repulsion intensity

        // X axis repulsion
        if(g.x < repelPad){
          const t = (repelPad - g.x) / repelPad; // 0..1
          g.vx += t * fxScale * (Math.min(repelPad, (repelPad - g.x)));
        } else if(g.x > window.innerWidth - repelPad){
          const t = (g.x - (window.innerWidth - repelPad)) / repelPad;
          g.vx -= t * fxScale * (Math.min(repelPad, (g.x - (window.innerWidth - repelPad))));
        }
        // Y axis repulsion
        if(g.y < repelPad){
          const t = (repelPad - g.y) / repelPad;
            g.vy += t * fxScale * (Math.min(repelPad, (repelPad - g.y)));
        } else if(g.y > window.innerHeight - repelPad){
          const t = (g.y - (window.innerHeight - repelPad)) / repelPad;
          g.vy -= t * fxScale * (Math.min(repelPad, (g.y - (window.innerHeight - repelPad))));
        }

        // integrate position
        g.x += g.vx; g.y += g.vy;

        // Hard safety clamp (rarely triggered)
        if(g.x < -hardPad){ g.x = -hardPad; g.vx *= -0.35; }
        else if(g.x > window.innerWidth + hardPad){ g.x = window.innerWidth + hardPad; g.vx *= -0.35; }
        if(g.y < -hardPad){ g.y = -hardPad; g.vy *= -0.35; }
        else if(g.y > window.innerHeight + hardPad){ g.y = window.innerHeight + hardPad; g.vy *= -0.35; }

        g.element.style.transform = `translate(${g.x - g.element.offsetWidth/2}px, ${g.y - g.element.offsetHeight/2}px)`;
      });
      requestAnimationFrame(()=>this.animate());
    }
  changeSpeed(newSpeed, duration=3000, done){
      const start = this.animationSpeed;
      const t0 = performance.now();
      const step = (now)=>{
        const p = Math.min(1, (now - t0)/duration);
    // custom ease in-out for smoother mid transition
    const eased = p < 0.5 ? 4*p*p*p : 1 - Math.pow(-2*p+2, 3)/2;
        this.animationSpeed = start + (newSpeed - start)*eased;
    if(p < 1) requestAnimationFrame(step); else if(typeof done === 'function') done();
      };
      requestAnimationFrame(step);
    }
    stop(){ this.isAnimating = false; }
    handleResize(){
      // Recalculate targets & clamp positions to new viewport to maintain full color coverage
      this.gradients.forEach(g=>{
        g.x = Math.min(Math.max(g.x, -150), window.innerWidth + 150);
        g.y = Math.min(Math.max(g.y, -150), window.innerHeight + 150);
        this.setNewTarget(g);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', ()=>{
  const animator = new GradientAnimator();
  animator.init();
  });
})();
