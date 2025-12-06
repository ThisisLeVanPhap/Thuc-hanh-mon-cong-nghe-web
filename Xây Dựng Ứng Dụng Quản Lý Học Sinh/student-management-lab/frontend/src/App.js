import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import EditStudent from './EditStudent';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/edit/:id" element={<EditStudent />} />
    </Routes>
  );
}

export default App;
