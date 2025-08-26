import React, { useState } from 'react';
import './Login.css';
const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        // Basic validation
        if (!email || !password) {
            setError('Please enter both email and password');
            return;
        }
        // Add your authentication logic here
        console.log('Email:', email);
        console.log('Password:', password);
        // Redirect or display error based on authentication result
    };
    return (
        <div className="login-container">
            <div className="login-form">
                <h2 className="login-title">Collabrio</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email:</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                        />
                    </div>
                    <div className="form-group">
                        <label>Password:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                        />
                    </div>
                    {error && <p className="error-message">{error}</p>}
                    <button type="submit" className="login-button">Login</button>
                </form>
                <p className="signup-prompt">Don't have an account? <a href="/signup" className="signup-link">Sign Up</a></p>
            </div>
        </div>
    );
};
export default Login;
