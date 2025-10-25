import React from 'react';
import ProfileContainer from './components/ProfileContainer';
import './App.css';

function App() {
  const user = {
    name: 'Ali Raza',
    image: 'https://images.news18.com/webstories/uploads/2025/05/cropped-akshay-kumar-phir-hera-pheri-pose-2-2025-05-ab15ebf5e9526345831791a4b14465a9.png',
    bio: 'Creative Designer & Developer | Passionate about UI/UX and modern web technologies.',
    followers: 1250,
    posts: 89,
    likes: 5420
  };

  return (
    <div className="App" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '20px', fontFamily: "'Roboto', sans-serif" }}>
      <h1 style={{ textAlign: 'center', color: '#fff', marginTop: '20px', fontSize: '2.5em', fontWeight: '700', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)', marginBottom: '40px' }}>Professional Profile Card</h1>
      <ProfileContainer user={user} />
    </div>
  );
}

export default App;
