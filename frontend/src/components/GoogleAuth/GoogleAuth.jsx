import React, { useEffect } from 'react';

const GoogleAuth = ({ onSuccess, mode = 'login' }) => {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || process.env.REACT_APP_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!clientId) {
      console.warn('Missing Google Client ID (VITE_GOOGLE_CLIENT_ID/REACT_APP_GOOGLE_CLIENT_ID)');
      return;
    }

    const existing = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
    if (!existing) {
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client';
      s.async = true;
      s.defer = true;
      document.head.appendChild(s);
      s.onload = init;
      s.onerror = () => {
        console.error('Failed to load Google Identity Services script');
        if (onSuccess) onSuccess({ success: false, message: 'Failed to load Google services. Check network.' });
      };
    } else {
      init();
    }

    function init() {
      if (!window.google || !window.google.accounts || !window.google.accounts.id) {
        console.error('Google Identity library not available.');
        if (onSuccess) onSuccess({ success: false, message: 'Google library not available. Refresh the page.' });
        return;
      }

      const handleCredentialResponse = async (response) => {
        try {
          const base = (import.meta.env.VITE_API_BASE || process.env.REACT_APP_API_BASE || '').trim();
          const endpoint = base ? `${base}/api/auth/google` : `/api/auth/google`;
          const r = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_token: response.credential })
          });
          const ct = r.headers.get('content-type') || '';
          const isJson = ct.includes('application/json');
          const data = isJson ? await r.json() : { success: r.ok, message: await r.text() };
          if (onSuccess) onSuccess(data);
        } catch (err) {
          console.error('Google login error', err);
          if (onSuccess) onSuccess({ success: false, message: 'Network error. Please try again.' });
        }
      };

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: handleCredentialResponse,
      });

      const targetEl = document.getElementById('g_btn');
      if (targetEl) targetEl.innerHTML = '';

      const buttonText = mode === 'signup' ? 'signup_with' : 'signin_with';
      window.google.accounts.id.renderButton(targetEl, { theme: 'outline', size: 'large', text: buttonText });
    }
  }, [clientId, onSuccess, mode]);

  return (
    <div style={{ display: 'flex', gap: '12px', flexDirection: 'column', alignItems: 'center' }}>
      <div id="g_btn"></div>
    </div>
  );
};

export default GoogleAuth;


