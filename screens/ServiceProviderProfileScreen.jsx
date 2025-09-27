// screens/ServiceProviderProfileScreen.jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

// --- MOCK DATABASE ---
// In a real app, you would fetch this data from your API
const MOCK_USER_DATA = {
  user1: {
    profile: {
      id: 'user1',
      username: 'nailed_it_by_jane',
      fullName: 'Jane Doe',
      profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
      isVerified: true,
      school: 'University of Ghana',
      isResident: true,
      bio: 'Top-tier nail tech on campus. Book your next appointment with me! ✨',
      stats: {
        posts: 15,
        followers: 1250,
        following: 300,
      },
    },
    posts: [
      { id: 'p1', mediaUrl: 'https://images.pexels.com/photos/3997388/pexels-photo-3997388.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
      { id: 'p2', mediaUrl: 'https://images.pexels.com/photos/3997386/pexels-photo-3997386.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
      // ... more posts
    ],
  },
  user2: {
    profile: {
      id: 'user2',
      username: 'kwame_repairs',
      fullName: 'Kwame Mensah',
      profilePic: 'https://randomuser.me/api/portraits/men/46.jpg',
      isVerified: true,
      school: 'KNUST',
      isResident: false,
      bio: 'Your go-to for all phone and laptop repairs. Quick and reliable.',
      stats: {
        posts: 22,
        followers: 850,
        following: 120,
      },
    },
    posts: [
        { id: 'p3', mediaUrl: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
      // ... more posts
    ],
  },
};
// --- END MOCK DATABASE ---

const { width } = Dimensions.get('window');
const GRID_ITEM_SIZE = (width - 4) / 3; // Subtracting 4 for the 2px margin on each side

const ServiceProviderProfileScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { colors } = useTheme();

  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false); // Mock follow state
  
  const { userId } = route.params;

  useEffect(() => {
    // Simulate fetching data for the given userId
    const fetchData = () => {
      setIsLoading(true);
      setTimeout(() => {
        const data = MOCK_USER_DATA[userId];
        if (data) {
          setUserData(data);
        }
        setIsLoading(false);
      }, 500); // Simulate network delay
    };
    fetchData();
  }, [userId]);

  if (isLoading) {
    return <ActivityIndicator size="large" color={colors.primary} style={{ flex: 1 }} />;
  }

  if (!userData) {
    return <View><Text>User not found.</Text></View>;
  }

  const { profile, posts } = userData;

  const ProfileHeader = () => (
    <View style={styles.profileHeader}>
      {/* Top section: Profile Pic and Stats */}
      <View style={styles.profileTopSection}>
        <Image source={{ uri: profile.profilePic }} style={styles.profilePic} />
        <View style={styles.statsContainer}>
          <View style={styles.statItem}><Text style={[styles.statNumber, {color: colors.text}]}>{profile.stats.posts}</Text><Text style={[styles.statLabel, {color: colors.lightText}]}>Posts</Text></View>
          <View style={styles.statItem}><Text style={[styles.statNumber, {color: colors.text}]}>{profile.stats.followers}</Text><Text style={[styles.statLabel, {color: colors.lightText}]}>Followers</Text></View>
          <View style={styles.statItem}><Text style={[styles.statNumber, {color: colors.text}]}>{profile.stats.following}</Text><Text style={[styles.statLabel, {color: colors.lightText}]}>Following</Text></View>
        </View>
      </View>

      {/* Info Section: Name, Bio, etc. */}
      <View style={styles.infoSection}>
        <Text style={[styles.fullName, { color: colors.text }]}>{profile.fullName}</Text>
        <Text style={[styles.bio, { color: colors.lightText }]}>{profile.bio}</Text>
        <Text style={[styles.schoolInfo, { color: colors.lightText }]}>
            {profile.school} • {profile.isResident ? 'On Campus' : 'Off Campus'}
        </Text>
      </View>
      
      {/* Action Buttons */}
      <View style={styles.actionsSection}>
        <TouchableOpacity 
            style={[isFollowing ? styles.followedButton : styles.followButton, {borderColor: colors.border, backgroundColor: isFollowing ? colors.card : colors.primary}]}
            onPress={() => setIsFollowing(!isFollowing)}
        >
          <Text style={[styles.followButtonText, {color: isFollowing ? colors.text : '#FFF'}]}>{isFollowing ? 'Following' : 'Follow'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.messageButton, {borderColor: colors.border}]}>
          <Text style={[styles.messageButtonText, {color: colors.text}]}>Message</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Custom Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>{profile.username}</Text>
        <View style={{ width: 24 }} />
      </View>
      
      <FlatList
        data={posts}
        ListHeaderComponent={ProfileHeader}
        renderItem={({ item }) => (
          <TouchableOpacity>
            <Image source={{ uri: item.mediaUrl }} style={styles.gridImage} />
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.id}
        numColumns={3}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderBottomWidth: 1, },
    headerTitle: { fontSize: 18, fontWeight: 'bold' },
    profileHeader: { padding: 15 },
    profileTopSection: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    profilePic: { width: 80, height: 80, borderRadius: 40 },
    statsContainer: { flex: 1, flexDirection: 'row', justifyContent: 'space-around' },
    statItem: { alignItems: 'center' },
    statNumber: { fontSize: 18, fontWeight: 'bold' },
    statLabel: { fontSize: 14 },
    infoSection: { marginBottom: 15 },
    fullName: { fontWeight: 'bold', fontSize: 16 },
    bio: { fontSize: 14, marginVertical: 5 },
    schoolInfo: { fontSize: 14 },
    actionsSection: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    followButton: { flex: 1, marginRight: 5, padding: 10, borderRadius: 8, alignItems: 'center' },
    followedButton: { flex: 1, marginRight: 5, padding: 10, borderRadius: 8, borderWidth: 1, alignItems: 'center' },
    followButtonText: { fontWeight: 'bold' },
    messageButton: { flex: 1, marginLeft: 5, padding: 10, borderRadius: 8, borderWidth: 1, alignItems: 'center' },
    messageButtonText: { fontWeight: 'bold' },
    gridImage: { width: GRID_ITEM_SIZE, height: GRID_ITEM_SIZE, margin: 1 },
});

export default ServiceProviderProfileScreen;