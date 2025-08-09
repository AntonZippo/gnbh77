import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import FormBuilder from './pages/FormBuilder';

export default function App(): React.JSX.Element {
  return (
    <Router>
      <nav style={{ padding: '1rem' }}>
        <Link to="/">Home</Link>
        {' | '}
        <Link to="/form">FORM</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/form" element={<FormBuilder />} />
      </Routes>
    </Router>
  );
}
