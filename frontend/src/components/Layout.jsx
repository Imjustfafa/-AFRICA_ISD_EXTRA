// src/components/Layout.jsx
import React from 'react';
import Header from './Header';

const Layout = ({ children }) => {
  return (
    <div>
      <Header />
      <main style={{ paddingTop: '80px' }}>{/* Padding pour compenser le header fixe */}
        {children}
      </main>
    </div>
  );
};

export default Layout;