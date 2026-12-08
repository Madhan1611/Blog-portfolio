import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from './firebase';
import api from './api';

const emptyForm = { title:'', excerpt:'', content:'', coverImage:'', category:'Technology', published:true };
const dateLabel = value => new Date(value).toLocaleDateString(undefined, { year:'numeric', month:'short', day:'numeric' });

function App() {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [posts, setPosts] = useState([]);
  const [notice, setNotice] = useState('');
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selected, setSelected] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState('');
  const [adminPosts, setAdminPosts] = useState([]);
  const [adminError, setAdminError] = useState('');

  useEffect(() => onAuthStateChanged(auth, u => { setUser(u); setAuthReady(true); }), []);
  useEffect(() => { loadPosts(); }, []);
  const filtered = useMemo(() => posts.filter(p => `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(search.toLowerCase())), [posts, search]);

  async function loadPosts() {
    try { const { data } = await api.get('/api/blogs'); setPosts(data); }
    catch (e) { setNotice('Could not load posts. Check that the backend and MongoDB are running.'); }
  }
  async function authenticate(e) {
    e.preventDefault(); setNotice(''); setBusy(true);
    try {
      if (authMode === 'signup') await createUserWithEmailAndPassword(auth, email, password);
      else await signInWithEmailAndPassword(auth, email, password);
      setNotice(authMode === 'signup' ? 'Account created successfully.' : 'Welcome back!');
      setEmail(''); setPassword('');
    } catch (e) { setNotice(e.message.replace('Firebase: ', '').replace(/\(auth\/.*\)\.?/, '')); }
    finally { setBusy(false); }
  }
  async function openAdmin() {
    setShowAdmin(true); setAdminError('');
    try { const { data } = await api.get('/api/blogs?admin=true'); setAdminPosts(data); }
    catch (e) { setAdminError(e.response?.data?.message || 'Admin access denied. Add your Firebase UID to backend ADMIN_UIDS.'); }
  }
  function startNew() { setEditing(null); setForm(emptyForm); }
  function startEdit(post) {
    setEditing(post._id);
    setForm({ title:post.title, excerpt:post.excerpt || '', content:post.content, coverImage:post.coverImage || '', category:post.category || 'General', published:post.published });
  }
  async function savePost(e) {
    e.preventDefault(); setBusy(true); setAdminError('');
    try {
      if (editing) await api.put(`/api/blogs/${editing}`, form);
      else await api.post('/api/blogs', form);
      setNotice(editing ? 'Post updated.' : 'Post created.');
      await openAdmin(); await loadPosts(); startNew();
    } catch (e) { setAdminError(e.response?.data?.message || 'Unable to save post.'); }
    finally { setBusy(false); }
  }
  async function deletePost(id) {
    if (!window.confirm('Delete this post permanently?')) return;
    try { await api.delete(`/api/blogs/${id}`); await openAdmin(); await loadPosts(); setNotice('Post deleted.'); }
    catch (e) { setAdminError(e.response?.data?.message || 'Unable to delete post.'); }
  }
  async function logout() { await signOut(auth); setShowAdmin(false); setSelected(null); setNotice('You have signed out.'); }

  if (!authReady) return <div className="loading">Preparing your reading space…</div>;
  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#home"><span className="brand-mark">i.</span> ink<span>&ideas</span></a>
      <nav><a href="#articles">Articles</a><a href="#about">About</a>{user ? <><button className="nav-link" onClick={openAdmin}>Admin panel</button><button className="button button-small button-outline" onClick={logout}>Log out</button></> : <a href="#account">Sign in</a>}</nav>
    </header>
    <main>
      <section className="hero" id="home"><div className="hero-copy"><div className="eyebrow"><span/> THE PERSONAL BLOG OF A CURIOUS MIND</div><h1>Ideas worth<br/><em>sharing.</em></h1><p>Notes on technology, building things, and the lessons hidden in the process.</p><a className="button" href="#articles">Explore the journal <span>↗</span></a></div><div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-card"><span className="art-kicker">FIELD NOTES / 001</span><div className="art-symbol">✳</div><strong>Stay curious.<br/>Keep creating.</strong><small>EST. 2026 — EVERY DAY IS A DRAFT</small></div><span className="floating f-one">✦</span><span className="floating f-two">✳</span></div></section>
      {notice && <div className="notice" role="status">{notice}<button onClick={()=>setNotice('')}>×</button></div>}
      <section className="articles section" id="articles"><div className="section-heading"><div><div className="eyebrow">THE JOURNAL</div><h2>Latest <em>stories.</em></h2></div><input className="search" placeholder="Search articles…" value={search} onChange={e=>setSearch(e.target.value)}/></div>
        {filtered.length ? <div className="post-grid">{filtered.map((post,i)=><article className="post-card" key={post._id} onClick={()=>setSelected(post)}><div className={`post-visual visual-${i%3}`}>{post.coverImage ? <img src={post.coverImage} alt=""/> : <span>{['✳','◒','⌘'][i%3]}</span>}<small>{post.category || 'GENERAL'}</small></div><div className="post-meta">{dateLabel(post.createdAt)} <span>·</span> {Math.max(1,Math.ceil((post.content || '').split(/\s+/).length/200))} min read</div><h3>{post.title}</h3><p>{post.excerpt || (post.content || '').slice(0,130)}</p><button className="read-link">Read story <span>↗</span></button></article>)}</div> : <div className="empty"><span>✳</span><h3>No stories yet</h3><p>Published posts will appear here. Sign in with your admin account to add the first one.</p></div>}
      </section>
      <section className="about section" id="about"><div className="about-symbol">✳</div><div><div className="eyebrow">A LITTLE ABOUT THIS SPACE</div><h2>Learning in public.<br/><em>One post at a time.</em></h2><p>This is a home for experiments, useful discoveries, honest notes, and ideas that deserve more than a passing thought.</p></div></section>
      {!user && <section className="account section" id="account"><div><div className="eyebrow">JOIN THE CONVERSATION</div><h2>Your corner<br/>of the <em>internet.</em></h2><p>Create an account or sign in. Admin permissions are configured securely on the server.</p></div><form className="auth-card" onSubmit={authenticate}><div className="auth-tabs"><button type="button" className={authMode==='login'?'active':''} onClick={()=>setAuthMode('login')}>Sign in</button><button type="button" className={authMode==='signup'?'active':''} onClick={()=>setAuthMode('signup')}>Create account</button></div><label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Password<input type="password" required minLength="6" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters"/></label><button className="button full" disabled={busy}>{busy?'Please wait…':authMode==='login'?'Sign in':'Create account'} <span>↗</span></button><small>Authentication secured by Firebase.</small></form></section>}
    </main>
    <footer><a className="brand" href="#home"><span className="brand-mark">i.</span> ink<span>&ideas</span></a><span>Made with curiosity · © {new Date().getFullYear()}</span><a href="#home">Back to top ↑</a></footer>
    {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><article className="reader" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}>×</button><div className="eyebrow">{selected.category} · {dateLabel(selected.createdAt)}</div><h2>{selected.title}</h2>{selected.coverImage && <img className="reader-image" src={selected.coverImage} alt=""/>}<p className="reader-excerpt">{selected.excerpt}</p><div className="reader-content">{selected.content}</div></article></div>}
    {showAdmin && <div className="modal-backdrop admin-backdrop" onClick={()=>setShowAdmin(false)}><section className="admin-panel" onClick={e=>e.stopPropagation()}><div className="admin-head"><div><div className="eyebrow">CONTENT MANAGEMENT</div><h2>Admin <em>studio.</em></h2></div><button className="close" onClick={()=>setShowAdmin(false)}>×</button></div>
      {adminError && <div className="error-box">{adminError}</div>}
      {!adminError && <><form className="editor" onSubmit={savePost}><h3>{editing?'Edit story':'Create a story'}</h3><label>Title<input required maxLength="160" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label><label>Short excerpt<input maxLength="300" value={form.excerpt} onChange={e=>setForm({...form,excerpt:e.target.value})}/></label><div className="form-row"><label>Category<input value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/></label><label>Cover image URL<input value={form.coverImage} onChange={e=>setForm({...form,coverImage:e.target.value})}/></label></div><label>Story content<textarea required rows="8" value={form.content} onChange={e=>setForm({...form,content:e.target.value})}/></label><label className="check-label"><input type="checkbox" checked={form.published} onChange={e=>setForm({...form,published:e.target.checked})}/> Publish immediately</label><div className="editor-actions"><button className="button" disabled={busy}>{busy?'Saving…':editing?'Save changes':'Publish story'} <span>↗</span></button>{editing && <button type="button" className="button button-outline" onClick={startNew}>Cancel edit</button>}</div></form><div className="manage-list"><h3>Manage stories <span>{adminPosts.length}</span></h3>{adminPosts.map(p=><div className="manage-item" key={p._id}><div><strong>{p.title}</strong><small>{p.published?'Published':'Draft'} · {dateLabel(p.createdAt)}</small></div><button onClick={()=>startEdit(p)}>Edit</button><button className="danger" onClick={()=>deletePost(p._id)}>Delete</button></div>)}</div></>}
    </section></div>}
  </div>;
}
export default App;
