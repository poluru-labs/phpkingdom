const out = document.getElementById('out');
    const log = (m) => { out.textContent = typeof m === 'string' ? m : JSON.stringify(m, null, 2); };
    const el=document.querySelector('pk-date-range-picker'); el?.addEventListener('pk-change',e=>log(e.detail)); el?.addEventListener('change',()=>log('change')); el?.addEventListener('input',e=>log('input: '+(e.target.value||''))); el?.addEventListener('pk-select',e=>log(e.detail));
