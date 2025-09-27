// context/ThemeContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import { useColorScheme, Appearance } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; // You'll need to install this: npm install @react-native-async-storage/async-storage

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const systemColorScheme = useColorScheme(); // 'light' or 'dark'
  const [theme, setTheme] = useState(systemColorScheme || 'light'); // Default to system or light
  const [themePreference, setThemePreference] = useState('system'); // 'light', 'dark', or 'system'

  useEffect(() => {
    const loadThemePreference = async () => {
      try {
        const storedPreference = await AsyncStorage.getItem('themePreference');
        if (storedPreference) {
          setThemePreference(storedPreference);
          if (storedPreference === 'system') {
            setTheme(systemColorScheme || 'light');
          } else {
            setTheme(storedPreference);
          }
        } else {
          setTheme(systemColorScheme || 'light'); // No preference saved, use system
        }
      } catch (e) {
        console.error("Failed to load theme preference", e);
        setTheme(systemColorScheme || 'light');
      }
    };
    loadThemePreference();
  }, [systemColorScheme]);

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      if (themePreference === 'system') {
        setTheme(colorScheme || 'light');
      }
    });
    return () => subscription.remove();
  }, [themePreference]);


  const toggleTheme = async (newPreference) => {
    try {
      await AsyncStorage.setItem('themePreference', newPreference);
      setThemePreference(newPreference);
      if (newPreference === 'system') {
        setTheme(systemColorScheme || 'light');
      } else {
        setTheme(newPreference);
      }
    } catch (e) {
      console.error("Failed to save theme preference", e);
    }
  };

  const colors = {
    primary: '#3b0b92', // Aider's main blue
    background: theme === 'dark' ? '#121212' : '#f8f8f8',
    card: theme === 'dark' ? '#1e1e1e' : '#ffffff',
    text: theme === 'dark' ? '#ffffff' : '#333333',
    lightText: theme === 'dark' ? '#b0b0b0' : '#666666',
    border: theme === 'dark' ? '#333333' : '#e0e0e0',
    accent: '#8A2BE2', // A lighter purple for accents
    success: '#4CAF50',
    error: '#F44336',
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors, themePreference }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);