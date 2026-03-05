/* ============================================================
   QA Store — Authentication Module
   ============================================================ */

const Auth = {
  login(username, password) {
    const user = APP_DATA.users.find(
      u => u.username === username && u.password === password
    );

    if (!user) {
      return { success: false, error: 'Usuario o contraseña incorrectos' };
    }
    if (user.locked) {
      return { success: false, error: 'Esta cuenta se encuentra bloqueada. Contacta al administrador.' };
    }

    const session = {
      username: user.username,
      name: user.name,
      role: user.role,
      avatar: user.avatar,
      loginTime: new Date().toISOString()
    };
    Storage.setUser(session);
    return { success: true, user: session };
  },

  logout() {
    Storage.clearUser();
    window.location.href = 'index.html';
  },

  getCurrentUser() {
    return Storage.getUser();
  },

  isAuthenticated() {
    return Storage.getUser() !== null;
  },

  requireAuth() {
    if (!this.isAuthenticated()) {
      window.location.href = 'index.html';
      return false;
    }
    return true;
  }
};
