const out = document.getElementById('out');
    const log = (m) => { out.textContent = typeof m === 'string' ? m : JSON.stringify(m, null, 2); };
    document.getElementById('openM')?.addEventListener('pk-click',()=>document.getElementById('m').open=true);
