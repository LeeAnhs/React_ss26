import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const defaultUser = {
    email: 'test@gmail.com',
    password: '36363636',
    role: 'user',
};

const Login: React.FC = () => {
    const [form, setForm] = useState({ email: '', password: '', role: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (
            form.email === defaultUser.email &&
            form.password === defaultUser.password &&
            form.role === defaultUser.role
        ) {
            localStorage.setItem('user', JSON.stringify(defaultUser));
            setError('');
            navigate('/account');
        } else {
            setError('Thông tin đăng nhập không đúng!');
        }
    };

    return (
        <div style={{ maxWidth: 350, margin: '40px auto', padding: 24, borderRadius: 8 }}>
            <h2 style={{ textAlign: 'center' }}>Đăng nhập</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="Nhập email"
                    value={form.email}
                    onChange={handleChange}
                    style={{ width: '100%', marginBottom: 12, padding: 8 }}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Nhập mật khẩu"
                    value={form.password}
                    onChange={handleChange}
                    style={{ width: '100%', marginBottom: 12, padding: 8 }}
                    required
                />
                <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    style={{ width: '106%', marginBottom: 12, padding: 8 }}
                    required
                >
                    <option value="">-- Chọn quyền --</option>
                    <option value="admin">Admin</option>
                    <option value="user">User</option>
                </select>
                <button type="submit" style={{ width: '106%', padding: 10, background: '#2563eb', color: 'white', border: 'none', borderRadius: 6 }}>
                    Đăng nhập
                </button>
                {error && <div style={{ color: 'red', marginTop: 12, textAlign: 'center' }}>{error}</div>}
            </form>
        </div>
    );
};

export default Login;
