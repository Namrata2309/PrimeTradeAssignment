import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
    e.preventDefault();
    try {
        const res = await api.post('/auth/register', { name, email, password, role: 'user' }); // You can hardcode 'user' or add a dropdown
        localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/dashboard');
    } catch (err) {
        setError(err.response?.data?.error || 'Registration failed');
    }
};

    return (
        <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
            <h2>Register</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleRegister}>
                <div>
                    <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required style={{ margin: '10px 0', padding: '8px', width: '100%' }} />
                </div>
                <div>
                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ margin: '10px 0', padding: '8px', width: '100%' }} />
                </div>
                <div>
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ margin: '10px 0', padding: '8px', width: '100%' }} />
                </div>
                <button type="submit" style={{ padding: '10px 20px' }}>Register</button>
            </form>
            <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
    );
};

export default Register;