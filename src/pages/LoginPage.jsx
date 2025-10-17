import React, { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div style={{
      background: "#191919",
      borderRadius: 10,
      padding: 32,
      maxWidth: 320,
      margin: '44px auto'
    }}>
      <h2 style={{ textAlign: 'center', color: '#007bff' }}>Login</h2>
      <form>
        <div style={{ marginBottom: 16 }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            required
            style={{
              width: '100%',
              background: "#222",
              color: "#fff",
              border: 'none',
              padding: 10,
              marginBottom: 10,
              borderRadius: 6
            }}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            required
            style={{
              width: '100%',
              background: "#222",
              color: "#fff",
              border: 'none',
              padding: 10,
              borderRadius: 6
            }}
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        <button
          type="submit"
          style={{
            width: '100%',
            background: "#007bff",
            color: "#fff",
            border: 'none',
            padding: 12,
            borderRadius: 6,
            fontSize: 16,
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Login
        </button>
      </form>
      <div style={{ marginTop: 12, textAlign: 'center', color: '#aaa', fontSize: 14 }}>
        Don't have an account? <a href="/signup" style={{ color: "#007bff" }}>Sign up</a>
      </div>
    </div>
  );
}
