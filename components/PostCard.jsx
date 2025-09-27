// components/PostCard.jsx
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

// Helper function to format time
const formatTimeAgo = (timestamp) => {
  const now = new Date();
  const secondsPast = (now.getTime() - new Date(timestamp).getTime()) / 1000;

  if (secondsPast < 60) return `${Math.round(secondsPast)}s ago`;
  if (secondsPast < 3600) return `${Math.round(secondsPast / 60)}m ago`;
  if (secondsPast <= 86400) return `${Math.round(secondsPast / 3600)}h ago`;
  
  const days = Math.round(secondsPast / 86400);
  if (days < 7) return `${days}d ago`;
  if (days < 365) return `${Math.round(days / 7)}w ago`;
  
  return `${Math.round(days / 365)}y ago`;
};

const { width } = Dimensions.get('window');
const POST_WIDTH = width;

const PostCard = ({ post }) => {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);

  // Function to handle horizontal scroll and update active index
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  const renderMediaItem = ({ item }) => (
    <Image source={{ uri: item.url }} style={styles.mediaImage} />
  );
  
  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      {/* Post Header */}
      <TouchableOpacity 
        style={styles.header}
        onPress={() => navigation.navigate('ServiceProviderProfile', { userId: post.provider.id })}
      >
        <Image source={{ uri: post.provider.profilePic }} style={styles.profilePic} />
        <View>
          <View style={styles.usernameContainer}>
            <Text style={[styles.username, { color: colors.text }]}>{post.provider.username}</Text>
            {post.provider.isVerified && (
              <Ionicons name="checkmark-circle" size={16} color={colors.primary} style={{ marginLeft: 5 }} />
            )}
          </View>
        </View>
      </TouchableOpacity>

      {/* Media Carousel */}
      <FlatList
        data={post.media}
        renderItem={renderMediaItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        style={{ width: POST_WIDTH }}
      />
      {post.media.length > 1 && (
        <View style={styles.pagination}>
          <Text style={styles.paginationText}>{activeIndex + 1}/{post.media.length}</Text>
        </View>
      )}

      {/* Action Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="heart-outline" size={26} color={colors.text} />
          <Text style={[styles.actionText, { color: colors.lightText }]}>{post.likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="chatbubble-outline" size={26} color={colors.text} />
          <Text style={[styles.actionText, { color: colors.lightText }]}>{post.comments}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="arrow-redo-outline" size={26} color={colors.text} />
          <Text style={[styles.actionText, { color: colors.lightText }]}>{post.shares}</Text>
        </TouchableOpacity>
      </View>

      {/* Description & Timestamp */}
      <View style={styles.descriptionContainer}>
        <Text style={[styles.description, { color: colors.text }]}>
          <Text style={{ fontWeight: 'bold' }}>{post.provider.username} </Text>
          {post.description}
        </Text>
        <Text style={[styles.timestamp, { color: colors.lightText }]}>{formatTimeAgo(post.timestamp)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
    card: {
      marginBottom: 10,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 12,
    },
    profilePic: {
      width: 40,
      height: 40,
      borderRadius: 20,
      marginRight: 10,
    },
    usernameContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    username: {
      fontWeight: 'bold',
      fontSize: 16,
    },
    mediaImage: {
      width: POST_WIDTH,
      height: POST_WIDTH, // Make it a square
      resizeMode: 'cover',
    },
    pagination: {
        position: 'absolute',
        top: POST_WIDTH - 30,
        right: 15,
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 10,
    },
    paginationText: {
        color: 'white',
        fontSize: 12,
    },
    actions: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      paddingVertical: 10,
      paddingHorizontal: 5,
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 15,
      padding: 5,
    },
    actionText: {
      marginLeft: 5,
      fontSize: 14,
    },
    descriptionContainer: {
      paddingHorizontal: 12,
      paddingBottom: 15,
    },
    description: {
      fontSize: 14,
      lineHeight: 20,
    },
    timestamp: {
      fontSize: 12,
      marginTop: 8,
    },
  });

export default PostCard;