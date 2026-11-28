
import { useState } from 'react';
import { supabase } from './supabase.js';

const makeLoginEmail = (username) =>
  `${username.toLowerCase()}@vinzx.local`;

export default function Auth({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setMessage('');

    const cleanUsername = username.trim().toLowerCase();

    if (!/^[a-z0-9_]{3,20}$/.test(cleanUsername)) {
      setMessage('Username harus 3–20 karakter: huruf, angka, atau _');
      return;
    }

    if (password.length < 6) {
      setMessage('Password minimal 6 karakter.');
      return;
    }

    setLoading(true);

    try {
      const email = makeLoginEmail(cleanUsername);

      if (mode === 'register') {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { username: cleanUsername }
          }
        });

        if (error) throw error;

        if (data.session) {
          onLogin?.(data.user);
        } else {
          setMessage(
            'Akun dibuat. Jika belum langsung masuk, matikan verifikasi email di Supabase lalu coba login.'
          );
        }
      } else {
        // Tetap mendukung email lama untuk akun yang sudah ada.
        const loginEmail = cleanUsername.includes('@')
          ? cleanUsername
          : email;

        const { data, error } =
          await supabase.auth.signInWithPassword({
            email: loginEmail,
            password
          });

        if (error) throw error;
        onLogin?.(data.user);
      }
    } catch (err) {
      setMessage(err.message || 'Terjadi kesalahan.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth">
      <div className="auth-brand">VINZX <span>XITERZ</span></div>
      <p className="auth-tag">SECURE MEMBER ACCESS</p>

      <h2>
        {mode === 'login' ? 'LOGIN ACCOUNT' : 'CREATE ACCOUNT'}
      </h2>

      <form onSubmit={submit}>
        <input
          type="text"
          placeholder="USERNAME"
          value={username}
          onChange={e => setUsername(e.target.value)}
          autoComplete="username"
          minLength={3}
          maxLength={20}
          required
        />

        <div className="password">
          <input
            type={show ? 'text' : 'password'}
            placeholder="PASSWORD"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete={
              mode === 'login' ? 'current-password' : 'new-password'
            }
            minLength={6}
            required
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
          >
            {show ? 'HIDE' : 'SHOW'}
          </button>
        </div>

        <button
          className="auth-submit"
          type="submit"
          disabled={loading}
        >
          {loading
            ? 'PLEASE WAIT...'
            : mode === 'login'
              ? 'LOGIN SYSTEM'
              : 'REGISTER NOW'}
        </button>
      </form>

      {message && <p className="auth-message">{message}</p>}

      <button
        className="auth-switch"
        type="button"
        onClick={() => {
          setMode(mode === 'login' ? 'register' : 'login');
          setMessage('');
        }}
      >
        {mode === 'login'
          ? 'NO ACCOUNT? REGISTER'
          : 'HAVE AN ACCOUNT? LOGIN'}
      </button>

      <p className="auth-footer">VINZX XITERZ • CYBER ACCESS</p>
    </main>
  );
      }
            
