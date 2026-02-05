import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { SwatQueue } from './pages/SwatQueue';
import { RequestDetail } from './pages/RequestDetail';
import { Verification } from './pages/Verification';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/swat/queue" element={<SwatQueue />} />
        <Route path="/swat/requests/:requestId" element={<RequestDetail />} />
        <Route path="/verify/:requestId" element={<Verification />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
