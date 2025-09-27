// screens/SignUpScreen.jsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Circle } from 'react-native-svg';

// Placeholder for your "Find a service" SVG icon.
// Replace the content with the SVG code from Figma.
const FindServiceIcon = ({ color }) => (
  <Svg width="32" height="32" viewBox="0 0 24 24" fill="none">
    <Path
      d="M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Placeholder for your "Provide a service" SVG icon.
// Replace the content with the SVG code from Figma.
const ProvideServiceIcon = ({ color }) => (
  <Svg width="32" height="32" viewBox="0 0 24 24" fill="none">
    <Path
      d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);


const SignUpScreen = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const [selectedRole, setSelectedRole] = useState(null); // null, 'finder', or 'provider'

  const handleContinue = () => {
    if (!selectedRole) return;

    // We will navigate to the next registration screen, passing the selected role.
    // This is how the next screen will know whether to ask for a student email or any email.
    // For now, we will just log it.
    console.log("Selected Role:", selectedRole);
    // navigation.navigate('RegistrationForm', { role: selectedRole });
    alert(`You selected: ${selectedRole}. The next screen is not built yet.`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Join Aider</Text>
        <Text style={[styles.subtitle, { color: colors.lightText }]}>
          Select an option that best describes you
        </Text>

        <View style={styles.optionsContainer}>
          {/* Option 1: Find a service */}
          <TouchableOpacity
            style={[
              styles.optionCard,
              { backgroundColor: colors.card, borderColor: colors.border },
              selectedRole === 'finder' && { borderColor: colors.primary, borderWidth: 2 }
            ]}
            onPress={() => setSelectedRole('finder')}
          >
            <FindServiceIcon color={selectedRole === 'finder' ? colors.primary : colors.lightText} />
            <Text style={[styles.optionTitle, { color: colors.text }]}>Find a service</Text>
            <Text style={[styles.optionDescription, { color: colors.lightText }]}>
              Get access to various services provided by students on campus.
            </Text>
          </TouchableOpacity>

          {/* Option 2: Provide a service */}
          <TouchableOpacity
            style={[
              styles.optionCard,
              { backgroundColor: colors.card, borderColor: colors.border },
              selectedRole === 'provider' && { borderColor: colors.primary, borderWidth: 2 }
            ]}
            onPress={() => setSelectedRole('provider')}
          >
            <ProvideServiceIcon color={selectedRole === 'provider' ? colors.primary : colors.lightText} />
            <Text style={[styles.optionTitle, { color: colors.text }]}>Provide a service</Text>
            <Text style={[styles.optionDescription, { color: colors.lightText }]}>
              Showcase your skills and get hired by students on campus.
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            { backgroundColor: colors.primary },
            !selectedRole && styles.disabledButton
          ]}
          onPress={handleContinue}
          disabled={!selectedRole}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
  },
  optionsContainer: {
    width: '100%',
  },
  optionCard: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 20,
    alignItems: 'center',
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 5,
  },
  optionDescription: {
    fontSize: 14,
    textAlign: 'center',
  },
  footer: {
    padding: 20,
  },
  continueButton: {
    width: '100%',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.5,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default SignUpScreen;