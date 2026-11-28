import { useEffect, useState } from 'react';
import Auth from './Auth.jsx';
import { supabase } from './supabase.js';

const categories = [
  'SET ANDRO',
  'FILE',
  'PROXY',
  'MODULE',
  'TOOLS',
  'PROJECT LAINNYA'
];

export default function App() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState('');
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data } = supabase.auth.onAuthStateChange(
      (_event, session) => setSession(session)
    );

    return () => data.subscription.unsubscribe();
  }, []);

  if (!session) {
    return <Auth onLogin={() => {}} />;
  }

  return (
    <main className="app">
      <header className="header">
        <button onClick={() => setMenu(!menu)}>☰</button>
        <h2>VINZX <span>XITERZ</span></h2>
        <button onClick={() => supabase.auth.signOut()}>
          KELUAR
        </button>
      </header>

      {menu && (
        <nav className="menu">
          <a href="#home">Beranda</a>
          <a href="#categories">Kategori</a>
          <a href="#admin">Admin Panel</a>
          <a href="https://whatsapp.com/channel/0029Vb7L25dFMqrP53GOw51C">
            Saluran Utama
          </a>
        </nav>
      )}

      <section className="hero" id="home">
        <p className="tag">WELCOME TO</p>
        <h1>VINZX <span>XITERZ</span></h1>
        <p>THE BEST DIGITAL RESOURCE WEBSITE</p>
        <p>Halo, {session.user.user_metadata?.username || session.user.email}</p>
        <a className="join" href="https://whatsapp.com/channel/0029Vb7L25dFMqrP53GOw51C">
          JOIN WHATSAPP CHANNEL
        </a>
      </section>

      <section className="content" id="categories">
        <h2>EXPLORE CATEGORY</h2>
        <input
          placeholder="Cari kategori..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="categories">
          {categories
            .filter(item => item.toLowerCase().includes(search.toLowerCase()))
            .map(item => (
              <button className="category" key={item}>
                <span>✦</span>
                {item}
                <b>➜</b>
              </button>
            ))}
        </div>
      </section>

      <footer>
        © 2026 VINZX XITERZ. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
        }
