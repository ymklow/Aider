// screens/CategorySelectionScreen.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';

// In a real app, this list would be fetched from an API
const MOCK_CATEGORIES = [
  { id: '1', name: 'Hairdressing' },
  { id: '2', name: 'Nail Tech' },
  { id: '3', name: 'Device Repair' },
  { id: '4', name: 'Tutoring' },
  { id: '5', name: 'Graphic Design' },
  { id: '6', name: 'Fashion Design' },
  { id: '7', name: 'Event Planning' },
  { id: '8', name: 'Photography' },
  { id: '9', name: 'Baking & Pastries' },
  { id: '10', name: 'Food Delivery' },
];

const CategorySelectionScreen = () => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const [selectedCategories, setSelectedCategories] = useState([]);
  
  const MIN_SELECTION = 3;

  const handleSelectCategory = (categoryId) => {
    if (selectedCategories.includes(categoryId)) {
      // Deselect the category
      setSelectedCategories(selectedCategories.filter((id) => id !== categoryId));
    } else {
      // Select the category
      setSelectedCategories([...selectedCategories, categoryId]);
    }
  };

  const handleContinue = () => {
    if (selectedCategories.length < MIN_SELECTION) {
      Alert.alert(
        'Select More Categories',
        `Please select at least ${MIN_SELECTION} categories to continue.`
      );
      return;
    }

    // --- API Integration Placeholder ---
    // Here, you would send the selectedCategories array to your backend
    // to save the user's preferences.
    console.log('User Interests Saved:', selectedCategories);

    // Navigate to the main app, replacing the auth stack
    navigation.replace('AppTabs');
  };
  
  const renderCategory = ({ item }) => {
    const isSelected = selectedCategories.includes(item.id);
    return (
      <TouchableOpacity
        style={[
          styles.categoryTile,
          { backgroundColor: isSelected ? colors.primary : colors.card, borderColor: colors.border },
        ]}
        onPress={() => handleSelectCategory(item.id)}
      >
        <Text
          style={[
            styles.categoryText,
            { color: isSelected ? '#FFFFFF' : colors.text },
          ]}
        >
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Personalize Your Feed</Text>
        <Text style={[styles.subtitle, { color: colors.lightText }]}>
          Choose at least {MIN_SELECTION} interests to help us recommend the best services for you.
        </Text>
      </View>

      <FlatList
        data={MOCK_CATEGORIES}
        renderItem={renderCategory}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
      />

      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.continueButton,
            { backgroundColor: colors.primary },
            selectedCategories.length < MIN_SELECTION && styles.disabledButton,
          ]}
          onPress={handleContinue}
          disabled={selectedCategories.length < MIN_SELECTION}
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
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  listContainer: {
    paddingHorizontal: 10,
  },
  categoryTile: {
    flex: 1,
    margin: 10,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    padding: 10,
  },
  categoryText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#e0e0e0', // A light border
  },
  continueButton: {
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default CategorySelectionScreen;