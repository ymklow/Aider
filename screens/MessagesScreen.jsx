// screens/MessagesScreen.jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

// --- MOCK CONVERSATIONS ---
const MOCK_CONVERSATIONS = [
  {
    id: 'convo1',
    user: {
      username: 'kwame_repairs',
      profilePic: 'https://randomuser.me/api/portraits/men/46.jpg',
    },
    lastMessage: {
      text: "Sure, I can take a look at it tomorrow afternoon.",
      timestamp: '2025-09-27T10:35:00Z', // ~5 mins ago
    },
    unreadCount: 2,
  },
  {
    id: 'convo2',
    user: {
      username: 'foodie_gh',
      profilePic: 'https://randomuser.me/api/portraits/women/50.jpg',
    },
    lastMessage: {
      text: "Thanks for the order! It's on its way.",
      timestamp: '2025-09-27T08:39:00Z', // ~2 hours ago
    },
    unreadCount: 0,
  },
  {
    id: 'convo3',
    user: {
      username: 'alex_reads',
      profilePic: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    lastMessage: {
      text: "Haha yeah, that lecture was something else.",
      timestamp: '2025-09-26T20:00:00Z', // Yesterday
    },
    unreadCount: 0,
  },
];

// Re-using the time formatting function
const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const secondsPast = (now.getTime() - new Date(timestamp).getTime()) / 1000;
    if (secondsPast < 60) return `${Math.round(secondsPast)}s`;
    if (secondsPast < 3600) return `${Math.round(secondsPast / 60)}m`;
    if (secondsPast <= 86400) return `${Math.round(secondsPast / 3600)}h`;
    const days = Math.round(secondsPast / 86400);
    return `${days}d`;
};

const MessagesScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [conversations, setConversations] = useState([]);
  const [filteredConversations, setFilteredConversations] = useState([]);

  useEffect(() => {
    // Simulate fetching conversations
    setTimeout(() => {
      setConversations(MOCK_CONVERSATIONS);
      setFilteredConversations(MOCK_CONVERSATIONS);
      setIsLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    // Filter conversations based on search query
    if (searchQuery) {
      const filtered = conversations.filter(convo =>
        convo.user.username.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredConversations(filtered);
    } else {
      setFilteredConversations(conversations);
    }
  }, [searchQuery, conversations]);

  const renderItem = ({ item }) => {
    const isUnread = item.unreadCount > 0;
    return(
      <TouchableOpacity 
        style={styles.conversationItem}
        onPress={() => alert(`Navigating to chat with ${item.user.username}`)}
      >
        <Image source={{ uri: item.user.profilePic }} style={styles.avatar} />
        <View style={styles.textContainer}>
          <Text style={[styles.username, { color: colors.text, fontWeight: isUnread ? 'bold' : 'normal' }]}>
            {item.user.username}
          </Text>
          <Text 
            style={[styles.lastMessage, { color: isUnread ? colors.text : colors.lightText }]}
            numberOfLines={1}
          >
            {item.lastMessage.text}
          </Text>
        </View>
        <View style={styles.metadataContainer}>
          <Text style={[styles.timestamp, { color: colors.lightText }]}>
            {formatTimeAgo(item.lastMessage.timestamp)}
          </Text>
          {isUnread && <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />}
        </View>
      </TouchableOpacity>
    )
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Messages</Text>
        <TouchableOpacity onPress={() => alert('New message screen not implemented.')}>
          <Ionicons name="create-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={colors.lightText} style={styles.searchIcon} />
        <TextInput
          style={[styles.searchInput, { color: colors.text, backgroundColor: colors.card, borderColor: colors.border }]}
          placeholder="Search"
          placeholderTextColor={colors.lightText}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      
      {isLoading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={filteredConversations}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: colors.border }]} />}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <Text style={{ color: colors.lightText }}>No messages found</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1 },
    title: { fontSize: 20, fontWeight: 'bold' },
    searchContainer: { padding: 15, position: 'relative' },
    searchIcon: { position: 'absolute', top: 30, left: 30, zIndex: 1 },
    searchInput: { height: 44, borderRadius: 22, paddingLeft: 40, borderWidth: 1, fontSize: 16 },
    conversationItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, paddingVertical: 10 },
    avatar: { width: 55, height: 55, borderRadius: 27.5, marginRight: 15 },
    textContainer: { flex: 1, justifyContent: 'center' },
    username: { fontSize: 16 },
    lastMessage: { fontSize: 14, paddingTop: 4 },
    metadataContainer: { alignItems: 'flex-end', justifyContent: 'space-around', height: '100%' },
    timestamp: { fontSize: 12, marginBottom: 5 },
    unreadDot: { width: 10, height: 10, borderRadius: 5 },
    separator: { height: 1, marginLeft: 85 }, // Aligns with text
    emptyContainer: { flex: 1, marginTop: 50, alignItems: 'center', justifyContent: 'center' },
});

export default MessagesScreen;