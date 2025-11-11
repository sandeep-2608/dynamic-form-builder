class AuthService {
  constructor() {
    this.tokenKey = "admin_token";
  }

  setToken(token) {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  removeToken() {
    localStorage.removeItem(this.tokenKey);
  }

  isAuthenticated() {
    return !!this.getToken();
  }

  login(token) {
    this.setToken(token);
  }

  logout() {
    this.removeToken();
  }
}

export default new AuthService();
