// screens/ProfileScreen.jsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Image, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import SettingsPanel from '../components/SettingsPanel'; // Import the panel

// --- MOCK DATA FOR THE LOGGED-IN USER ---
// We'll use a state to switch between a provider and a finder
const MOCK_PROVIDER_USER = {
  role: 'provider',
  profile: {
    username: 'nes.setz',
    fullName: 'Awula Dede',
    profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
    bio: 'Top-tier nail tech on campus. Book your next appointment with me! ✨',
    stats: { posts: 15, followers: 1250, following: 300 },
  },
  posts: Array.from({ length: 15 }, (_, i) => ({ id: `p${i}`, mediaUrl: `https://picsum.photos/seed/${i}/400` })),
  likedPosts: Array.from({ length: 5 }, (_, i) => ({ id: `lp${i}`, mediaUrl: `https://picsum.photos/seed/lp${i}/400` })),
  bookmarkedPosts: Array.from({ length: 3 }, (_, i) => ({ id: `bp${i}`, mediaUrl: `https://picsum.photos/seed/bp${i}/400` })),
};

const MOCK_FINDER_USER = {
    role: 'finder',
    profile: {
      username: 'alex_reads',
      fullName: 'Alex Ray',
      profilePic: 'https://randomuser.me/api/portraits/men/32.jpg',
      bio: 'Just looking for the best student services on campus.',
      stats: { posts: 0, followers: 50, following: 75 },
    },
    posts: [],
    likedPosts: Array.from({ length: 10 }, (_, i) => ({ id: `lp${i}`, mediaUrl: `https://picsum.photos/seed/lp${i}/400` })),
    bookmarkedPosts: Array.from({ length: 8 }, (_, i) => ({ id: `bp${i}`, mediaUrl: `https://picsum.photos/seed/bp${i}/400` })),
};

// You can easily switch between user types here to test the UI
const LOGGED_IN_USER_TYPE = 'provider'; // Change to 'finder' to see the other view

const ProfileScreen = () => {
  const { colors } = useTheme();
  const [user, setUser] = useState(LOGGED_IN_USER_TYPE === 'provider' ? MOCK_PROVIDER_USER : MOCK_FINDER_USER);
  const [activeTab, setActiveTab] = useState('posts');
  const [isSettingsVisible, setIsSettingsVisible] = useState(false);

  const TABS = {
    posts: { icon: 'grid', data: user.posts },
    liked: { icon: 'heart', data: user.likedPosts },
    bookmarked: { icon: 'bookmark', data: user.bookmarkedPosts },
  };

  const renderContent = () => {
    const data = TABS[activeTab].data;
    if (data.length === 0) {
      return <View style={styles.emptyContainer}><Text style={{color: colors.lightText}}>No content here.</Text></View>;
    }
    return (
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <TouchableOpacity>
            <Image source={{ uri: item.mediaUrl }} style={styles.gridImage} />
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        numColumns={3}
      />
    );
  };
  
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <SettingsPanel isVisible={isSettingsVisible} onClose={() => setIsSettingsVisible(false)} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setIsSettingsVisible(true)}>
          <Ionicons name="settings-outline" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>{user.profile.username}</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Profile Info */}
      <View style={styles.profileHeader}>
        <View style={styles.profileTopSection}>
          <Image source={{ uri: user.profile.profilePic }} style={styles.profilePic} />
          <View style={styles.statsContainer}>
            <View style={styles.statItem}><Text style={[styles.statNumber, {color: colors.text}]}>{user.profile.stats.posts}</Text><Text style={[styles.statLabel, {color: colors.lightText}]}>Posts</Text></View>
            <View style={styles.statItem}><Text style={[styles.statNumber, {color: colors.text}]}>{user.profile.stats.followers}</Text><Text style={[styles.statLabel, {color: colors.lightText}]}>Followers</Text></View>
            <View style={styles.statItem}><Text style={[styles.statNumber, {color: colors.text}]}>{user.profile.stats.following}</Text><Text style={[styles.statLabel, {color: colors.lightText}]}>Following</Text></View>
          </View>
        </View>
        <View style={styles.infoSection}>
          <Text style={[styles.fullName, { color: colors.text }]}>{user.profile.fullName}</Text>
          <Text style={[styles.bio, { color: colors.lightText }]}>{user.profile.bio}</Text>
        </View>
        <View style={styles.actionsSection}>
          <TouchableOpacity style={[styles.actionButton, {borderColor: colors.border}]}>
            <Text style={[styles.actionButtonText, {color: colors.text}]}>Edit Profile</Text>
          </TouchableOpacity>
          {user.role === 'provider' && (
            <TouchableOpacity style={[styles.actionButton, {backgroundColor: colors.primary, borderWidth: 0, marginLeft: 10}]}>
              <Text style={[styles.actionButtonText, {color: '#FFF'}]}>Upload Media</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Tabs */}
      <View style={[styles.tabContainer, { borderBottomColor: colors.border }]}>
        {Object.keys(TABS).map((tabName) => (
          <TouchableOpacity key={tabName} style={styles.tab} onPress={() => setActiveTab(tabName)}>
            <Ionicons name={TABS[tabName].icon} size={24} color={activeTab === tabName ? colors.primary : colors.lightText} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      {renderContent()}

    </SafeAreaView>
  );
};

// Re-using some styles from ServiceProviderProfileScreen for consistency
const { width } = Dimensions.get('window');
const GRID_ITEM_SIZE = width / 3;
const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12 },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },
    profileHeader: { paddingHorizontal: 15, paddingBottom: 15, borderBottomWidth: 1, borderBottomColor: '#e0e0e0'},
    profileTopSection: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    profilePic: { width: 80, height: 80, borderRadius: 40 },
    statsContainer: { flex: 1, flexDirection: 'row', justifyContent: 'space-around' },
    statItem: { alignItems: 'center' },
    statNumber: { fontSize: 18, fontWeight: 'bold' },
    statLabel: { fontSize: 14 },
    infoSection: { marginBottom: 15 },
    fullName: { fontWeight: 'bold', fontSize: 16 },
    bio: { fontSize: 14, marginVertical: 5 },
    actionsSection: { flexDirection: 'row', justifyContent: 'center' },
    actionButton: { flex: 1, padding: 10, borderRadius: 8, borderWidth: 1, alignItems: 'center' },
    actionButtonText: { fontWeight: 'bold' },
    tabContainer: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10, borderBottomWidth: 1 },
    tab: { alignItems: 'center', flex: 1 },
    gridImage: { width: GRID_ITEM_SIZE, height: GRID_ITEM_SIZE, borderWidth: 1, borderColor: '#fff'},
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});

export default ProfileScreen;