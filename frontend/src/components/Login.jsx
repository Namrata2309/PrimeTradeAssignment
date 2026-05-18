import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
    e.preventDefault();
    try {
        const res = await api.post('/auth/login', { email, password });
        // Save user metadata (including role) for UI rendering
        localStorage.setItem('user', JSON.stringify(res.data.user)); 
        navigate('/dashboard');
    } catch (err) {
        setError(err.response?.data?.error || 'Login failed');
    }
};
    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
            <h2>Login</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleLogin}>
                <div>
                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ margin: '10px 0', padding: '8px', width: '100%' }} />
                </div>
                <div>
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ margin: '10px 0', padding: '8px', width: '100%' }} />
                </div>
                <button type="submit" style={{ padding: '10px 20px' }}>Login</button>
            </form>
            <p>Don't have an account? <Link to="/register">Register here</Link></p>
        </div>
    );
};

export default Login;