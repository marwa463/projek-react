import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';


export default function Login() {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const navigate = useNavigate();


const handleSubmit = async (e: React.FormEvent) => {
e.preventDefault();
try {
const res = await api.post('/login', { email, password });
localStorage.setItem('token', res.data.token);
api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
navigate('/blogs');
} catch (err: any) {
setError(err.response?.data?.message || 'Login gagal');
}
};


return (
<div style={{ maxWidth: '400px', margin: '50px auto' }}>
<h2>Login Admin</h2>
<form onSubmit={handleSubmit}>
<div>
<label>Email</label>
<input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
</div>
<div>
<label>Password</label>
<input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
</div>
{error && <p style={{ color: 'red' }}>{error}</p>}
<button type="submit">Login</button>
</form>
</div>
);
}