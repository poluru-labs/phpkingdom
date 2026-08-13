const out = document.getElementById('out');
    const log = (m) => { out.textContent = typeof m === 'string' ? m : JSON.stringify(m, null, 2); };
    document.getElementById('openD')?.addEventListener('pk-click',()=>document.getElementById('ev').open=true);document.getElementById('ev')?.addEventListener('pk-open-change',e=>log(e.detail));
