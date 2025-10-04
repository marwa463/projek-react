import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Import Layout
import Layout from './components/Layout/Layout';

// Import pages
import BlogList from './pages/BlogList';
import BlogCreate from './pages/BlogCreate';
import BlogEdit from './pages/BlogEdit';

const App: React.FC = () => {
  return (
    <Routes>
      {/* Semua route yang butuh layout masuk sini */}
      <Route element={<Layout />}>
        {/* default / diarahkan ke /blogs */}
        <Route path="/" element={<Navigate to="/blogs" replace />} />

        {/* halaman blogs */}
        <Route path="/blogs" element={<BlogList />} />
        <Route path="/blogs/create" element={<BlogCreate />} />
        <Route path="/blogs/edit/:id" element={<BlogEdit />} />

        {/* fallback kalau route ga ada */}
        <Route
          path="*"
          element={
            <h2 style={{ textAlign: 'center', marginTop: '50px' }}>
              404 - Page Not Found
            </h2>
          }
        />
      </Route>
    </Routes>
  );
};

export default App;
