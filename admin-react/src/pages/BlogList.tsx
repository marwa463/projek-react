import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api"; // pastikan file api.ts ada

interface Blog {
  id: number;
  title: string;
  content: string;
  status: string;
}

const BlogList: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const navigate = useNavigate();

  // ambil data blog dari backend
  const fetchBlogs = async () => {
    try {
      const res = await api.get("/admin/blogs"); // cek route Laravel kamu
      setBlogs(res.data);
    } catch (err) {
      console.error("Gagal ambil data blog:", err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // hapus blog
  const handleDelete = async (id: number) => {
    if (!window.confirm("Yakin mau hapus blog ini?")) return;
    try {
      await api.delete(`/admin/blogs/${id}`);
      setBlogs(blogs.filter((b) => b.id !== id));
    } catch (err) {
      console.error("Gagal hapus blog:", err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Blog List</h2>
      <button onClick={() => navigate("/blogs/create")}>Tambah Blog</button>
      <table
        border={1}
        cellPadding={5}
        cellSpacing={0}
        style={{ marginTop: "10px", width: "100%" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Content</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {blogs.length > 0 ? (
            blogs.map((blog) => (
              <tr key={blog.id}>
                <td>{blog.id}</td>
                <td>{blog.title}</td>
                <td>{blog.content}</td>
                <td>{blog.status}</td>
                <td>
                  <button onClick={() => navigate(`/blogs/edit/${blog.id}`)}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(blog.id)}>Hapus</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} style={{ textAlign: "center" }}>
                Tidak ada data
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BlogList;
