import { useState, useEffect} from 'react';
import { ThemeContext } from './ThemeContext.jsx'

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.body.className = theme;
  }, [theme]);

  const themeColors = {
    backgroundColor: theme === 'light' ? '#ffffff' : '#000000',
    textColor: theme === 'light' ? '#333' : '#f9f9f9',
    accentColor: theme === 'light' ? 'blue' : 'orange'
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, themeColors }}>
      {children}
    </ThemeContext.Provider>
  )
}
