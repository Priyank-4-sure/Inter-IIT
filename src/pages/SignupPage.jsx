import React, { useState } from 'react';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [avatar, setAvatar] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div style={{
      background: "#191919",
      borderRadius: 10,
      padding: 32,
      maxWidth: 320,
      margin: '44px auto'
    }}>
      <h2 style={{ textAlign: 'center', color: '#007bff' }}>Sign Up</h2>
      <form>
        <div style={{ marginBottom: 16 }}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            required
            style={{
              width: '100%',
              background: "#222",
              color: "#fff",
              border: 'none',
              padding: 10,
              borderRadius: 6
            }}
            onChange={e => setName(e.target.value)}
          />
        </div>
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
              borderRadius: 6
            }}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <input
            type="text"
            placeholder="Avatar URL"
            value={avatar}
            style={{
              width: '100%',
              background: "#222",
              color: "#fff",
              border: 'none',
              padding: 10,
              borderRadius: 6
            }}
            onChange={e => setAvatar(e.target.value)}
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
          Sign Up
        </button>
      </form>
      <div style={{ marginTop: 12, textAlign: 'center', color: '#aaa', fontSize: 14 }}>
        Already have an account? <a href="/login" style={{ color: "#007bff" }}>Login</a>
      </div>
    </div>
  );
}
