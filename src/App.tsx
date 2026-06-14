/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DatabaseProvider } from './context/DatabaseContext';
import MainContainer from './layouts/MainContainer';
import Dashboard from './views/Dashboard';
import Shelves from './views/Shelves';
import Books from './views/Books';
import Search from './views/Search';
import Loans from './views/Loans';
import AddBook from './views/AddBook';
import Members from './views/Members';
import ApiSettings from './views/ApiSettings';
import Settings from './views/Settings';

// Placeholder view for unimplemented routes
const Placeholder = ({ title }: { title: string }) => (
  <div className="p-8 flex items-center justify-center h-full">
    <div className="text-center text-gray-500">
      <h3 className="text-xl font-medium mb-2">{title}</h3>
      <p className="font-light">Bu modül yapım aşamasındadır.</p>
    </div>
  </div>
);

export default function App() {
  React.useEffect(() => {
    const savedTheme = localStorage.getItem('app_theme');
    if (savedTheme === 'coffee') {
      document.documentElement.classList.add('theme-coffee');
    }
  }, []);

  return (
    <DatabaseProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainContainer />}>
            <Route index element={<Dashboard />} />
            <Route path="shelves" element={<Shelves />} />
            <Route path="books" element={<Books />} />
            <Route path="search" element={<Search />} />
            <Route path="loans" element={<Loans />} />
            <Route path="add-book" element={<AddBook />} />
            <Route path="add-member" element={<Members />} />
            <Route path="api-settings" element={<ApiSettings />} />
            <Route path="admin-login" element={<Placeholder title="Admin Girişi" />} />
            <Route path="help" element={<Placeholder title="Yardım / Destek" />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DatabaseProvider>
  );
}
