async function Register(BASE_URL, formData) {
  try {
    const response = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      console.log('注册成功');
      return true;
    } else {
      console.error('注册失败');
      return false;
    }
  } catch (error) {
    console.error('注册发生异常:', error);
    return false;
  }
}

export default Register;
