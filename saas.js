const saas = {
  key: 'cap_saas_user',
  trialDays: 5,

  // Usuarios con permisos totales (admin) precargados
  admins: {
    'admin@cap-mercancias.com': {
      name: 'Administrador',
      pass: 'CAP.Admin.Full2026!',
      role: 'admin',
      permissions: ['full'],
      paid: true
    }
  },

  get() { try { return JSON.parse(localStorage.getItem(this.key)); } catch { return null; } },
  set(u) { localStorage.setItem(this.key, JSON.stringify(u)); },

  isAdmin(u) {
    return u && u.role === 'admin';
  },

  hasFullPermissions(u) {
    return u && u.permissions && u.permissions.includes('full');
  },
  register() {
    const name = prompt('Nombre:'); if (!name) return;
    const email = prompt('Email:'); if (!email) return;
    const pass = prompt('Contraseña:'); if (!pass) return;
    const now = Date.now();
    this.set({ name, email, pass, start: now, paid: false, role: 'user', permissions: [] });
    var g = document.getElementById('auth-gate'); if (g) g.style.display='none';
    alert('Hola ' + name + ', cuenta creada. Prueba gratis de 5 días activada.');
    this.checkAccess();
  },
  login() {
    const email = prompt('Email:'); const pass = prompt('Contraseña:');

    // 1) Verificar admin precargado
    const admin = this.admins[email];
    if (admin && admin.pass === pass) {
      this.set({ ...admin, email, start: Date.now() });
      var g = document.getElementById('auth-gate'); if (g) g.style.display='none';
      alert('Bienvenido ' + admin.name + ' (ADMINISTRADOR - permisos totales)');
      this.showAdminPanel();
      return;
    }

    // 2) Verificar usuario registrado
    const u = this.get();
    if (u && u.email === email && u.pass === pass) {
      var g = document.getElementById('auth-gate'); if (g) g.style.display='none';
      alert('Bienvenido ' + (u.name||''));
      if (this.isAdmin(u)) this.showAdminPanel();
      this.checkAccess();
      return;
    }

    alert('Credenciales incorrectas');
  },
  checkAccess() {
    const u = this.get();
    if (!u) { alert('Debes registrarte'); return; }

    // Admin siempre tiene acceso total
    if (this.isAdmin(u)) {
      alert('Acceso concedido como ADMINISTRADOR (permisos totales)');
      this.showAdminPanel();
      return;
    }

    const days = (Date.now() - u.start) / (1000*60*60*24);
    if (u.paid || days <= this.trialDays) {
      alert('Acceso concedido' + (u.paid ? '' : ` (trial: ${Math.ceil(this.trialDays-days)} días restantes)`));
    } else {
      if (confirm('Prueba expirada. ¿Pagar con Stripe?')) this.pay();
    }
  },

  showAdminPanel() {
    var panel = document.getElementById('admin-panel');
    if (panel) panel.style.display = 'block';
    var nav = document.getElementById('nav-admin-link');
    if (nav) nav.style.display = 'inline-block';
    if (typeof app !== 'undefined' && app.showSection) {
      app.showSection('admin-panel');
    }
  },

  pay() {
    window.location.href = 'https://buy.stripe.com/test_placeholder';
  }
};
window.saas = saas;
