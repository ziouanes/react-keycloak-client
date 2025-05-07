// 📁 src/App.js
import React, { useEffect, useState, useRef } from 'react';
import keycloak from './keycloak';
import axios from 'axios';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [apiMessage, setApiMessage] = useState('');
  const isInitialized = useRef(false); // Prevent multiple init calls

  useEffect(() => {
    if (!isInitialized.current) {
      isInitialized.current = true;
      keycloak
        .init({ onLoad: 'login-required' })
        .then(auth => {
          setAuthenticated(auth);
          if (auth) {
            console.log("🔐 Access Token:", keycloak.token);
            keycloak.loadUserInfo()
              .then(info => setUserInfo(info))
              .catch(err => console.error('❌ Failed to load user info:', err));

            axios
              .get('http://127.0.0.1:37131/prof-only', {
                headers: {
                  Authorization: `Bearer ${keycloak.token}`,
                },
              })
              .then(res => setApiMessage(res.data.message))
              .catch(err => {
                console.error('❌ API access error:', err);
                setApiMessage('❌ Access denied or server error');
              });
          }
        })
        .catch(err => {
          console.error('❌ Keycloak init failed:', err || 'Unknown error');
          setApiMessage('❌ Authentication failed');
        });
    }
  }, []);

  if (!authenticated) return <div>🔐 Loading authentication...</div>;

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>👋 Welcome, {userInfo?.preferred_username}</h1>
      <p><strong>Roles:</strong> {keycloak.tokenParsed?.realm_access?.roles.join(', ')}</p>
      
      <p><strong>API Response:</strong> {apiMessage}</p>
      <button onClick={() => keycloak.logout()}>🚪 Logout</button>
    </div>
    
  );
}

export default App;
