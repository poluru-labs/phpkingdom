const out = document.getElementById('out');
    const log = (m) => { out.textContent = typeof m === 'string' ? m : JSON.stringify(m, null, 2); };
    document.getElementById('ev')?.addEventListener('input',e=>log('value: '+e.target.value));
