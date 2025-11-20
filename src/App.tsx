import React from 'react';

function App() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: 'system-ui, sans-serif',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div style={{ 
        textAlign: 'center', 
        color: 'white',
        padding: '2rem'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          🚀 CI/CD Test Repository
        </h1>
        <p style={{ fontSize: '1.5rem', opacity: 0.9 }}>
          Testing GitHub Actions Pipeline
        </p>
        <div style={{ 
          marginTop: '2rem', 
          padding: '1rem',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '8px'
        }}>
          <p>✅ Build successful</p>
          <p>✅ TypeScript validated</p>
          <p>✅ Ready to deploy</p>
        </div>
      </div>
    </div>
  );
}

export default App;
