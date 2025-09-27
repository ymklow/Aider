// components/SettingsPanel.jsx
import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, SafeAreaView } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

const SettingsPanel = ({ isVisible, onClose }) => {
  const { colors, theme, toggleTheme, themePreference } = useTheme();

  // In a real app, these would have more functionality
  const handleLogout = () => { console.log("Logout pressed"); alert("Logout functionality not implemented."); onClose(); };
  const handleAbout = () => { alert("Aider App v1.0"); onClose(); };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose}>
        <View style={[styles.panel, { backgroundColor: colors.card }]}>
          <SafeAreaView>
            <Text style={[styles.title, { color: colors.text }]}>Settings</Text>

            {/* Theme Toggle */}
            <View style={styles.option}>
                <Text style={[styles.optionText, { color: colors.text }]}>Theme</Text>
                <View style={styles.themeButtonsContainer}>
                    <TouchableOpacity onPress={() => toggleTheme('light')} style={[styles.themeButton, themePreference === 'light' && {backgroundColor: colors.primary}]}>
                        <Ionicons name="sunny" size={20} color={themePreference === 'light' ? '#FFF' : colors.text} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => toggleTheme('dark')} style={[styles.themeButton, themePreference === 'dark' && {backgroundColor: colors.primary}]}>
                        <Ionicons name="moon" size={20} color={themePreference === 'dark' ? '#FFF' : colors.text} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => toggleTheme('system')} style={[styles.themeButton, themePreference === 'system' && {backgroundColor: colors.primary}]}>
                        <Ionicons name="cog" size={20} color={themePreference === 'system' ? '#FFF' : colors.text} />
                    </TouchableOpacity>
                </View>
            </View>

            <TouchableOpacity style={styles.option} onPress={handleAbout}>
              <Ionicons name="information-circle-outline" size={24} color={colors.lightText} style={styles.icon} />
              <Text style={[styles.optionText, { color: colors.text }]}>About</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={24} color={'#F44336'} style={styles.icon} />
              <Text style={[styles.optionText, { color: '#F44336' }]}>Logout</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-start',
    },
    panel: {
      width: '75%',
      height: '100%',
      padding: 20,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginBottom: 30,
      marginTop: 20,
    },
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: '#e0e0e0',
    },
    icon: {
      marginRight: 15,
    },
    optionText: {
      fontSize: 18,
    },
    themeButtonsContainer: {
        flexDirection: 'row',
        marginLeft: 'auto',
    },
    themeButton: {
        padding: 8,
        borderRadius: 8,
        marginHorizontal: 4,
    }
  });

export default SettingsPanel;