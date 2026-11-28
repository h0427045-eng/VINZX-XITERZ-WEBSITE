import { useState } from 'react';
import { supabase } from './supabase';

export default function Auth({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      if (mode === 'register') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { username }
          }
        });
        if (error) throw error;
        setMessage('Pendaftaran berhasil. Silakan cek email untuk verifikasi.');
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (error) throw error;
        onLogin(data.user);
      }
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth">
      <h2>{mode === 'login' ? 'LOGIN ACCOUNT' : 'CREATE ACCOUNT'}</h2>
      <p>VINZX XITERZ MEMBER AREA</p>

      <form onSubmit={submit}>
        {mode === 'register' && (
          <input
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <div className="password">
          <input
            type={show ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            minLength="6"
            required
          />
          <button type="button" onClick={() => setShow(!show)}>
            {show ? 'SEMBUNYIKAN' : 'LIHAT'}
          </button>
        </div>

        <button className="auth-submit" disabled={loading}>
          {loading ? 'MEMPROSES...' : mode === 'login' ? 'LOGIN' : 'DAFTAR'}
        </button>
      </form>

      {message && <p className="auth-message">{message}</p>}

      <button
        className="auth-switch"
        onClick={() => {
          setMode(mode === 'login' ? 'register' : 'login');
          setMessage('');
        }}
      >
        {mode === 'login' ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Login'}
      </button>
    </div>
  );
}
