import React, { useState } from 'react';
import './AuthForm.css';

const AuthForm = ({ onLoginSuccess }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic for single-account registration/login goes here
    onLoginSuccess();
  };

  return (
    <section className="auth-container draggable" aria-labelledby="auth-title">
      <div className="auth-header">
        <span className="window-title" id="auth-title">
          {isRegistering ? 'SYS_REGISTRATION' : 'SYS_AUTHENTICATION'}
        </span>
        <div className="window-controls">
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
      </div>
      
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="user">ID_USR</label>
          <input 
            type="text" 
            id="user" 
            autoComplete="off"
            required 
            onChange={(e) => setCredentials({...credentials, username: e.target.value})}
          />
        </div>
        
        <div className="input-group">
          <label htmlFor="pass">ID_KEY</label>
          <input 
            type="password" 
            id="pass" 
            required 
            onChange={(e) => setCredentials({...credentials, password: e.target.value})}
          />
        </div>

        <button type="submit" className="auth-btn">
          {isRegistering ? 'GENERATE_ACCESS' : 'INITIALIZE_SESSION'}
        </button>
      </form>

      <footer className="auth-footer">
        <button 
          className="toggle-link" 
          onClick={() => setIsRegistering(!isRegistering)}
        >
          {isRegistering ? 'EXISTS? LOGIN' : 'NEW_NODE? REGISTER'}
        </button>
      </footer>
    </section>
  );
};

export default AuthForm;