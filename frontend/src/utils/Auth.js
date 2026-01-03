function login(userData) {
  localStorage.setItem('user', JSON.stringify(userData));
  // 同时设置 currentUser 保持一致性
  localStorage.setItem('currentUser', JSON.stringify(userData));
}

function logout() {
  localStorage.removeItem('user');
  localStorage.removeItem('currentUser');

  // 清除 cookie
  document.cookie = 'userName=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
}

function isLoggedIn() {
  // 首先检查 user，然后检查 currentUser
  const user = localStorage.getItem('user') || localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
}

// 辅助函数：获取当前用户
function getCurrentUser() {
  return isLoggedIn();
}

// 辅助函数：检查用户是否存在
function userExists(email) {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  return users.some(user => user.email === email);
}

export { isLoggedIn, login, logout, getCurrentUser, userExists };