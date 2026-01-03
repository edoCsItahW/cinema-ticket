async function Login(BASE_URL, email, password) {
  try {
    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 500));

    // 从 localStorage 获取用户数据
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      throw new Error('无效的凭据：邮箱或密码错误');
    }

    const userData = {
      userId: user.id || user.email,
      userName: user.name,
      email: user.email
    };

    // 存储到 localStorage
    localStorage.setItem('currentUser', JSON.stringify(userData));

    // 设置 cookie（保持原有代码兼容性）
    const expiryTime = new Date();
    expiryTime.setTime(expiryTime.getTime() + 5 * 60 * 1000);
    document.cookie = `userName=${
        userData.userName
    }; expires=${expiryTime.toUTCString()}; path=/; SameSite=None; Secure`;

    return userData;
  } catch (error) {
    console.error('登录时出错:', error.message || error);
    throw error;
  }
}

export default Login;