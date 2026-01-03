async function Register(BASE_URL, formData) {
  try {
    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 500));

    // 获取现有用户
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // 检查邮箱是否已存在
    const existingUser = users.find(user => user.email === formData.email);
    if (existingUser) {
      console.error('注册失败：邮箱已存在');
      return false;
    }

    // 创建新用户
    const newUser = {
      id: Date.now().toString(), // 简单ID生成
      name: formData.name || formData.email.split('@')[0],
      email: formData.email,
      password: formData.password,
      phone: formData.phone || '',
      createdAt: new Date().toISOString()
    };

    // 保存到 localStorage
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    console.log('注册成功');

    // 自动登录新注册用户
    const userData = {
      userId: newUser.id,
      userName: newUser.name,
      email: newUser.email
    };
    localStorage.setItem('currentUser', JSON.stringify(userData));

    return true;
  } catch (error) {
    console.error('注册发生异常:', error);
    return false;
  }
}

export default Register;