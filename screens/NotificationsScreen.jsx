// screens/NotificationsScreen.jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useNavigation } from '@react-navigation/native';

// --- MOCK NOTIFICATIONS ---
const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    type: 'follow',
    actor: {
      username: 'kwame_repairs',
      profilePic: 'https://randomuser.me/api/portraits/men/46.jpg',
    },
    timestamp: '2025-09-27T10:32:00Z', // 5 mins ago
    isRead: false,
  },
  {
    id: '2',
    type: 'like',
    actor: {
      username: 'alex_reads',
      profilePic: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    postThumbnailUrl: 'https://picsum.photos/seed/p1/200',
    timestamp: '2025-09-27T09:37:00Z', // 1 hour ago
    isRead: false,
  },
  {
    id: '3',
    type: 'comment',
    actor: {
      username: 'foodie_gh',
      profilePic: 'https://randomuser.me/api/portraits/women/50.jpg',
    },
    comment: 'This looks amazing! 🔥',
    postThumbnailUrl: 'https://picsum.photos/seed/p2/200',
    timestamp: '2025-09-26T15:37:00Z', // 1 day ago
    isRead: true,
  },
  {
    id: '4',
    type: 'like',
    actor: {
      username: 'kwame_repairs',
      profilePic: 'https://randomuser.me/api/portraits/men/46.jpg',
    },
    postThumbnailUrl: 'https://picsum.photos/seed/p3/200',
    timestamp: '2025-09-25T10:37:00Z', // 2 days ago
    isRead: true,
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

const NotificationsScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching notifications
    setTimeout(() => {
      setNotifications(MOCK_NOTIFICATIONS);
      setIsLoading(false);
    }, 1000);
  }, []);

  const renderNotificationText = (item) => {
    const actorName = <Text style={{ fontWeight: 'bold' }}>{item.actor.username}</Text>;
    switch (item.type) {
      case 'follow':
        return <Text style={{ color: colors.text }}>{actorName} started following you.</Text>;
      case 'like':
        return <Text style={{ color: colors.text }}>{actorName} liked your post.</Text>;
      case 'comment':
        return <Text style={{ color: colors.text }}>{actorName} commented: "{item.comment}"</Text>;
      default:
        return null;
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.notificationItem,
        { backgroundColor: item.isRead ? colors.card : `${colors.primary}15` }, // Hex with alpha for unread
      ]}
      onPress={() => {
        // Navigate to profile for 'follow', or post for 'like'/'comment'
        console.log(`Notification ${item.id} tapped.`);
      }}
    >
      <Image source={{ uri: item.actor.profilePic }} style={styles.avatar} />
      <View style={styles.textContainer}>
        {renderNotificationText(item)}
        <Text style={[styles.timestamp, { color: colors.lightText }]}>{formatTimeAgo(item.timestamp)}</Text>
      </View>
      {item.postThumbnailUrl && (
        <Image source={{ uri: item.postThumbnailUrl }} style={styles.postThumbnail} />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>Notifications</Text>
      </View>
      
      {isLoading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={notifications}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: colors.border }]} />}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <Text style={{ color: colors.lightText }}>No new notifications</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 15,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  timestamp: {
    marginTop: 4,
  },
  postThumbnail: {
    width: 50,
    height: 50,
    borderRadius: 5,
    marginLeft: 10,
  },
  separator: {
    height: 1,
    width: '100%',
  },
  emptyContainer: {
    flex: 1,
    marginTop: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default NotificationsScreen;