// Portfolio scripts: menu, footer year, contact form, calculator
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  // Mobile menu
  const toggle = document.querySelector('.nav-toggle'), nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
  }

  // Contact form (front-end validation only)
  const form = document.getElementById('contact-form');
  if (form) {
    const rules = {
      name: v => v.trim().length >= 2 || 'Enter your name.',
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
      subject: v => v.trim().length >= 3 || 'Enter a subject.',
      message: v => v.trim().length >= 10 || 'Write at least 10 characters.'
    };
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      for (const id in rules) {
        const f = form.elements[id], res = rules[id](f.value), err = form.querySelector(`[data-for="${id}"]`);
        err.textContent = res === true ? '' : res;
        f.setAttribute('aria-invalid', res !== true);
        if (res !== true) ok = false;
      }
      const status = form.querySelector('.status');
      if (ok) { status.textContent = 'Thank you! Your message is ready to send.'; form.reset(); }
      else status.textContent = 'Please fix the highlighted fields.';
    });
  }

  // Calculator
  const out = document.getElementById('out');
  if (out) {
    const expr = document.getElementById('expr'), sym = { '/': '÷', '*': '×', '-': '−', '+': '+' };
    let cur = '0', prev = null, op = null, fresh = false;
    const calc = (a, b, o) => {
      a = parseFloat(a); b = parseFloat(b);
      const r = o === '+' ? a + b : o === '-' ? a - b : o === '*' ? a * b : b === 0 ? NaN : a / b;
      return Number.isFinite(r) ? String(+r.toPrecision(12)) : 'Error';
    };
    const show = () => { out.textContent = cur; expr.textContent = prev !== null ? `${prev} ${sym[op]}` : ''; };
    const num = d => { if (cur === 'Error' || fresh) { cur = '0'; fresh = false; } cur = cur === '0' ? d : cur + d; show(); };
    const dot = () => { if (cur === 'Error' || fresh) { cur = '0'; fresh = false; } if (!cur.includes('.')) cur += '.'; show(); };
    const setOp = o => {
      if (cur === 'Error') return;
      if (prev !== null && !fresh) cur = calc(prev, cur, op);
      prev = cur; op = o; fresh = true; show();
    };
    const eq = () => { if (prev === null || cur === 'Error') return; cur = calc(prev, cur, op); prev = null; op = null; fresh = true; show(); };
    const del = () => { if (fresh || cur === 'Error') return; cur = cur.length > 1 ? cur.slice(0, -1) : '0'; show(); };
    const clear = () => { cur = '0'; prev = null; op = null; fresh = false; show(); };

    document.querySelector('.keys').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      ({ num: () => num(b.dataset.v), op: () => setOp(b.dataset.v), dot, eq, del, clear })[b.dataset.a]();
    });
    document.addEventListener('keydown', e => {
      if (/^[0-9]$/.test(e.key)) num(e.key);
      else if ('+-*/'.includes(e.key)) { e.preventDefault(); setOp(e.key); }
      else if (e.key === '.') dot();
      else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); eq(); }
      else if (e.key === 'Backspace') del();
      else if (e.key === 'Escape') clear();
    });
    show();
  }
});
