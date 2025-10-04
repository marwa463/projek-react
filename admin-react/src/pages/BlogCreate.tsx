import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const BlogCreate: React.FC = () => {
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/blogs', { title, excerpt });
      navigate('/blogs');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Tambah Blog</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title: </label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label>Excerpt: </label>
          <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
        </div>
        <button type="submit">Simpan</button>
      </form>
    </div>
  );
};

export default BlogCreate;
