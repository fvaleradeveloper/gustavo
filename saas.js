const saas = {
  key: 'cap_saas_user',
  get() { try { return JSON.parse(localStorage.getItem(this.key)); } catch { return null; } },
  set(u) { localStorage.setItem(this.key, JSON.stringify(u)); },
  trialDays: 5,
  register() {
    const name = prompt('Nombre:'); if (!name) return;
    const email = prompt('Email:'); if (!email) return;
    const pass = prompt('Contraseña:'); if (!pass) return;
    const now = Date.now();
    this.set({ name, email, pass, start: now, paid: false });
    var g = document.getElementById('auth-gate'); if (g) g.style.display='none';
    alert('Hola ' + name + ', cuenta creada. Prueba gratis de 5 días activada.');
    this.checkAccess();
  },
  login() {
    const email = prompt('Email:'); const pass = prompt('Contraseña:');
    const u = this.get();
    if (u && u.email === email && u.pass === pass) { 
      var g = document.getElementById('auth-gate'); if (g) g.style.display='none';
      alert('Bienvenido ' + (u.name||'')); this.checkAccess(); 
    }
    else alert('Credenciales incorrectas');
  },
  checkAccess() {
    const u = this.get();
    if (!u) { alert('Debes registrarte'); return; }
    const days = (Date.now() - u.start) / (1000*60*60*24);
    if (u.paid || days <= this.trialDays) {
      alert('Acceso concedido' + (u.paid ? '' : ` (trial: ${Math.ceil(this.trialDays-days)} días restantes)`));
    } else {
      if (confirm('Prueba expirada. ¿Pagar con Stripe?')) this.pay();
    }
  },
  pay() {
    window.location.href = 'https://buy.stripe.com/test_placeholder';
  }
};
window.saas = saas;
