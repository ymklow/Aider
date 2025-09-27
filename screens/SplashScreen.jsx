// screens/SplashScreen.jsx
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
// Assuming you have an SVG for the splash, for simplicity, I'll use a placeholder text
// If you have actual SVG, you'd use react-native-svg and your SVG component

const SplashScreen = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      // In a real app, you'd check for authentication token here
      // For now, always go to WelcomeScreen
      navigation.replace('Welcome');
    }, 3000); // Display splash for  3 seconds

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Replace with your actual Aider logo/SVG */}
      <Text style={[styles.logoText, { color: colors.primary }]}>Aider</Text>
      <Text style={[styles.tagline, { color: colors.lightText }]}>Get things done with Aider</Text>
      <Image
        source={require('../assets/welcome_illustration.svg')} // Create this image or an SVG
        style={styles.illustration}
      />
      {/* You can add your animated SVG here */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  tagline: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  illustration: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
    marginTop: 30,
  },
});

export default SplashScreen;
