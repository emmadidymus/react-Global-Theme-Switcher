import React, { useState } from 'react';
import { ThemeContext } from './ThemeContext';

export default function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const appStyle = {
    background: theme === 'light' ? '#fff' : '#222',
    color: theme === 'light' ? '#000' : '#fff',
    minHeight: '100vh',
    textAlign: 'center',
    paddingTop: '40px',
  };

  return (
    <ThemeContext.Provider value={theme}>
      <div style={appStyle}>
        <h1>🎨 Theme Switcher (Context API)</h1>
        <button onClick={toggleTheme}>Toggle Theme</button>
        <DisplayTheme />
      </div>
    </ThemeContext.Provider>
  );
}

function DisplayTheme() {
  return (
    <ThemeContext.Consumer>
      {(theme) => (
        <p>
          Current theme: <strong>{theme}</strong>
        </p>
      )}
    </ThemeContext.Consumer>
  );
}
