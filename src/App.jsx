import React, { useState, useEffect } from 'react';

export default function App() {
  const [message, setMessage] = useState('Loading...');

  useEffect(() => {
    fetch('/api/hello')
      .then(res => res.json())
      .then(data => setMessage(data.message));
  }, []);

  return (
    <div>
      <h1>Welcome to a Full-Stack App from Scratch!</h1>
      <p>Message from the server: <strong>{message}</strong></p>
    </div>
  );
}