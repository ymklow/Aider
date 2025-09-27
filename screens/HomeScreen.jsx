// screens/HomeScreen.jsx
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import PostCard from '../components/PostCard'; // Import the PostCard component
import { Ionicons } from '@expo/vector-icons';

// --- MOCK DATA ---
// This would come from your API based on the active tab
const MOCK_POSTS = [
  {
    id: '1',
    provider: {
      id: 'user1',
      username: 'nes.setz',
      profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
      isVerified: true,
    },
    media: [
        { id: 'm1', type: 'image', url: 'https://images.pexels.com/photos/3997388/pexels-photo-3997388.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 'm2', type: 'image', url: 'https://images.pexels.com/photos/3997386/pexels-photo-3997386.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    ],
    likes: 124,
    comments: 12,
    shares: 5,
    description: 'Fresh set for the weekend! DM for bookings.',
    timestamp: '2025-09-27T10:20:00Z', // 10 minutes ago from now
  },
  {
    id: '2',
    provider: {
      id: 'user2',
      username: 'kwame_repairs',
      profilePic: 'https://randomuser.me/api/portraits/men/46.jpg',
      isVerified: true,
    },
    media: [
        { id: 'm3', type: 'image', url: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    ],
    likes: 88,
    comments: 23,
    shares: 2,
    description: 'Cracked screen? No problem. Back to new in under an hour. #phonerepair',
    timestamp: '2025-09-27T08:28:00Z', // 2 hours ago from now
  },
];

const HomeScreen = () => {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState('For You');
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // API call simulation: Fetch posts based on the active tab
    console.log(`Fetching posts for ${activeTab} feed...`);
    setPosts(MOCK_POSTS);
  }, [activeTab]);

  const TopNavBar = () => (
    <View style={[styles.topNav, { borderBottomColor: colors.border }]}>
      <View style={styles.topNavTabs}>
        {['Following', 'For You', 'Explore'].map((tab) => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)}>
            <Text style={[
                styles.tabText,
                { color: activeTab === tab ? colors.text : colors.lightText },
                activeTab === tab && styles.activeTabText
            ]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.topNavIcons}>
        <TouchableOpacity><Ionicons name="search-outline" size={24} color={colors.text} /></TouchableOpacity>
        <TouchableOpacity style={{marginLeft: 15}}><Ionicons name="filter-outline" size={24} color={colors.text} /></TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <TopNavBar />
      <FlatList
        data={posts}
        renderItem={({ item }) => <PostCard post={item} />}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  topNavTabs: {
    flexDirection: 'row',
  },
  tabText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 20,
  },
  activeTabText: {
    // You can add an underline or other styles here
  },
  topNavIcons: {
    flexDirection: 'row',
  },
});

export default HomeScreen;