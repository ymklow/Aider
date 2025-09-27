// App.js
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // For icons
import { ThemeProvider } from './context/ThemeContext'; // We'll create this

// Import your screens
import SplashScreen from './screens/SplashScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import SignUpScreen from './screens/SignUpScreen';
import LoginScreen from './screens/LoginScreen';
import CategorySelectionScreen from './screens/CategorySelectionScreen';
import HomeScreen from './screens/HomeScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import MessagesScreen from './screens/MessagesScreen';
import ProfileScreen from './screens/ProfileScreen';
import ServiceProviderProfileScreen from './screens/ServiceProviderProfileScreen';

const AuthStack = createStackNavigator();
const AppStack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator for authenticated users
function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Notifications') {
            iconName = focused ? 'notifications' : 'notifications-outline';
          } else if (route.name === 'Messages') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }
          // You might need to add an icon for the "Jobs" or "Portfolio" equivalent for service providers,
          // which could navigate to their "Create Project" part of the profile or a dedicated screen.
          // For now, let's keep it simple and assume profile handles it.

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#3b0b92', // Aider's primary color
        tabBarInactiveTintColor: 'gray',
        headerShown: false, // Hide header for tab screens, as they have their own headers or content
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Messages" component={MessagesScreen} />
      {/* For service providers, this could be a 'Portfolio' or 'My Work' tab */}
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// Main Application Stack
function AppNavigation() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false); // This would come from actual authentication state

  // In a real app, you'd check for a token here to determine if the user is logged in
  React.useEffect(() => {
    // Example: AsyncStorage.getItem('userToken').then(token => { if (token) setIsLoggedIn(true); });
  }, []);

  return (
    <NavigationContainer>
      <AppStack.Navigator screenOptions={{ headerShown: false }}>
        {/* The splash screen might animate and then decide where to go */}
        <AppStack.Screen name="Splash" component={SplashScreen} />

        {isLoggedIn ? (
          // If logged in, go directly to app tabs
          <AppStack.Screen name="AppTabs" component={AppTabs} />
        ) : (
          // Otherwise, show authentication flow
          <AppStack.Group>
            <AppStack.Screen name="Welcome" component={WelcomeScreen} />
            <AppStack.Screen name="SignUp" component={SignUpScreen} />
            <AppStack.Screen name="Login" component={LoginScreen} />
            <AppStack.Screen name="CategorySelection" component={CategorySelectionScreen} />
            {/* After successful registration/login and category selection, navigate to AppTabs */}
            <AppStack.Screen name="AppTabs" component={AppTabs} />
          </AppStack.Group>
        )}
        <AppStack.Screen name="ServiceProviderProfile" component={ServiceProviderProfileScreen} />
      </AppStack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppNavigation />
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}