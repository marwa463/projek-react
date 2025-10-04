import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';


export default function BlogForm() {
const { id } = useParams<{ id?: string }>();
const navigate = useNavigate();


const [title, setTitle] = useState('');
const [content, setContent] = useState('');
const [coverImage, setCoverImage] = useState<File | null>(null);


useEffect(() => {
if (id) {
api.get(`/admin/blogs/${id}`).then(res => {
setTitle(res.data.title);
setContent(res.data.content);
});
}
}, [id]);


const handleSubmit = async (e: React.FormEvent) => {
e.preventDefault();
const formData = new FormData();
formData.append('title', title);
formData.append('content', content);
if (coverImage) formData.append('cover_image', coverImage);


if (id) {
await api.post(`/admin/blogs/${id}?_method=PUT`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
} else {
await api.post('/admin/blogs', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
}
navigate('/blogs');
};


return (
<div style={{ maxWidth: '600px', margin: '20px auto' }}>
<h2>{id ? 'Edit Blog' : 'Tambah Blog'}</h2>
<form onSubmit={handleSubmit}>
<div>
<label>Title</label>
<input type="text" value={title} onChange={e => setTitle(e.target.value)} required />
</div>
<div>
<label>Content</label>
<textarea value={content} onChange={e => setContent(e.target.value)} required />
</div>
<div>
<label>Cover Image</label>
<input type="file" onChange={e => e.target.files && setCoverImage(e.target.files[0])} />
</div>
<button type="submit">Simpan</button>
</form>
</div>
);
}