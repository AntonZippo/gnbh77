import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home(): React.JSX.Element {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h1>Home</h1>
      <button onClick={() => navigate('/form')}>FORM</button>
    </div>
  );
}