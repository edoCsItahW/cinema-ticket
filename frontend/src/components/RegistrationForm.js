import React, { useState, useRef, useEffect, useCallback } from 'react';
import Register from '../API/Register';

function RegistrationForm({ onClose }) {
  const BASE_URL = process.env.REACT_APP_BASE_URL;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const formRef = useRef(null);

  // 使用 useCallback 包裹 handleClickOutside
  const handleClickOutside = useCallback((event) => {
    if (formRef.current && !formRef.current.contains(event.target)) {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [handleClickOutside]); // 现在依赖项正确了

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 验证密码长度
    if (formData.password.length < 6) {
      alert('密码长度至少6位');
      return;
    }

    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('请输入有效的邮箱地址');
      return;
    }

    const success = await Register(BASE_URL, formData);
    if (success) {
      alert('注册成功！已自动登录');
      onClose();
      setFormData({
        name: '',
        email: '',
        password: '',
      });
      // 触发页面刷新或重定向
      window.location.reload();
    } else {
      alert('注册失败：邮箱可能已被使用');
    }
  };

  return (
      <div className='container mx-auto mt-5' ref={formRef}>
        <form onSubmit={handleSubmit} className='max-w-sm mx-auto'>
          <div className='mb-4'>
            <label
                htmlFor='name'
                className='block text-gray-700 text-sm mb-2'
            >用户名</label>
            <input
                type='text'
                id='name'
                name='name'
                placeholder='用户名'
                value={formData.name}
                onChange={handleChange}
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                required
            />
          </div>

          <div className='mb-4'>
            <label
                htmlFor='email'
                className='block text-gray-700 text-sm mb-2'
            >邮箱</label>
            <input
                type='email'
                id='email'
                name='email'
                placeholder='邮箱'
                value={formData.email}
                onChange={handleChange}
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                required
            />
          </div>
          <div className='mb-4'>
            <label
                htmlFor='password'
                className='block text-gray-700 text-sm mb-2'
            >密码</label>
            <input
                type='password'
                id='password'
                name='password'
                placeholder='密码'
                value={formData.password}
                onChange={handleChange}
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                required
            />
          </div>
          <div className='text-center'>
            <button
                type='submit'
                className='bg-red-500 hover:bg-red-700 w-full text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline'
            >
              注册
            </button>
          </div>
        </form>
      </div>
  );
}

export default RegistrationForm;