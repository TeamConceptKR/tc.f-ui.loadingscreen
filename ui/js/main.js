(function(){
    const percentEl = document.getElementById('percent');
    const barFill = document.getElementById('barFill');
    const tipEl = document.getElementById('tip');

    const tips = [
        '서버 리소스 초기화 중...',
        '캐릭터 데이터를 동기화하는 중입니다...',
        '월드 자산을 스트리밍 중...',
        '보안 검증 중...' 
    ];

    function rotateTip(){
        const tip = tips[Math.floor(Math.random()*tips.length)];
        tipEl.textContent = tip;
        tipEl.classList.remove('fade-in');
        void tipEl.offsetWidth; // reflow
        tipEl.classList.add('fade-in');
    }
    rotateTip();
    setInterval(rotateTip, 6000);

    // 진행도 업데이트
    window.addEventListener('message', (e)=>{
        if(!e.data || !e.data.func) return;
        if(e.data.func === 'ls:update_progress'){
            const v = Math.max(0, Math.min(100, e.data.payload.value || 0));
            barFill.style.width = v + '%';
            percentEl.textContent = v + '%';
        }
    });

    // FiveM NUI ready ping
    fetch('https://tc.f-ui.loadingscreen/ls:ready', {method:'POST',body:'{}'}).catch(()=>{});
})();
