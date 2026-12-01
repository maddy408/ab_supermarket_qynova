// frontend/src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { SettingsProvider } from './context/SettingsContext';
import Home from './pages/Home';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SettingsProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Landing Website */}
            <Route path="/" element={<Home />} />

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </SettingsProvider>
    </MotionConfig>
  );
}

export default App;
