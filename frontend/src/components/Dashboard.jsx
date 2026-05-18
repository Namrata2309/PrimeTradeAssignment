import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // 1. Get the current user from localStorage
    const currentUser = JSON.parse(localStorage.getItem('user'));
    const isAdmin = currentUser?.role === 'admin';

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const res = await api.get('/tasks');
                setTasks(res.data.data);
            } catch (err) {
                if (err.response?.status === 401) {
                    navigate('/login');
                }
                setError('Failed to fetch tasks');
            }
        };
        fetchTasks();
    }, [navigate]);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/tasks', { title, description });
            setTasks([...tasks, res.data.data]);
            setTitle('');
            setDescription('');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to create task');
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter(task => task._id !== id));
        } catch (err) {
            setError('Failed to delete task');
        }
    };

    // 2. NEW: Admin-only feature to update task status
    const handleUpdateStatus = async (id, newStatus) => {
        try {
            const res = await api.put(`/tasks/${id}`, { status: newStatus });
            setTasks(tasks.map(task => task._id === id ? res.data.data : task));
        } catch (err) {
            setError('Failed to update status');
        }
    };

    const handleLogout = async () => {
        try {
            await api.get('/auth/logout');
            localStorage.removeItem('user'); // Clear metadata
            navigate('/login');
        } catch (err) {
            console.error('Logout failed');
        }
    };

    return (
        <div style={{ maxWidth: '700px', margin: '50px auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                    <h2 style={{ margin: 0 }}>Welcome, {currentUser?.name}</h2>
                    {isAdmin ? (
                        <span style={{ background: 'gold', padding: '3px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>
                            ADMIN VIEW (All Tasks)
                        </span>
                    ) : (
                        <span style={{ background: '#e0e0e0', padding: '3px 8px', borderRadius: '4px', fontSize: '12px' }}>
                            USER VIEW (Your Tasks)
                        </span>
                    )}
                </div>
                <button onClick={handleLogout} style={{ padding: '8px 15px', background: '#ff4d4d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
            </div>
            
            {error && <p style={{ color: 'red' }}>{error}</p>}

            {/* Task Creation Form (Available to both roles) */}
            <form onSubmit={handleCreateTask} style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', background: '#f9f9f9' }}>
                <h3 style={{ marginTop: 0 }}>Create New Task</h3>
                <input type="text" placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ display: 'block', margin: '10px 0', width: '100%', padding: '10px', boxSizing: 'border-box' }} />
                <textarea placeholder="Task Description" value={description} onChange={(e) => setDescription(e.target.value)} required style={{ display: 'block', margin: '10px 0', width: '100%', padding: '10px', boxSizing: 'border-box', minHeight: '80px' }} />
                <button type="submit" style={{ padding: '10px 20px', background: '#007BFF', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Add Task</button>
            </form>

            {/* Task List */}
            <div>
                {tasks.length === 0 ? <p>No tasks found.</p> : tasks.map(task => (
                    <div key={task._id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '15px', borderRadius: '8px', position: 'relative' }}>
                        
                        <h4 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>{task.title}</h4>
                        
                        {/* 3. Admin sees who created the task (Populated from backend) */}
                        {isAdmin && task.createdBy?.name && (
                            <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#666' }}>
                                👤 Created by: <strong>{task.createdBy.name}</strong> ({task.createdBy.email})
                            </p>
                        )}
                        
                        <p style={{ margin: '0 0 15px 0', color: '#444' }}>{task.description}</p>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            
                            {/* 4. Admins get a dropdown to change status, Users just see text */}
                            {isAdmin ? (
                                <select 
                                    value={task.status} 
                                    onChange={(e) => handleUpdateStatus(task._id, e.target.value)}
                                    style={{ padding: '5px', borderRadius: '4px' }}
                                >
                                    <option value="pending">Pending</option>
                                    <option value="in-progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                            ) : (
                                <span style={{ padding: '4px 8px', background: '#e0e0e0', borderRadius: '4px', fontSize: '12px' }}>
                                    Status: {task.status}
                                </span>
                            )}

                            <button onClick={() => handleDeleteTask(task._id)} style={{ padding: '5px 10px', background: '#ff4d4d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;