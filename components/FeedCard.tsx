import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions, Modal, Alert } from 'react-native';
import { Heart, MessageCircle, Send, MoreVertical, AlertCircle, Ban } from 'lucide-react-native';
import { Post } from '@/context/SocialContext';

const { width } = Dimensions.get('window');

interface FeedCardProps {
  post: Post;
  onLike: (postId: string) => void;
  isLiked: boolean;
  onBlock?: (userId: string) => void;
  onReport?: (userId: string, reason: string) => void;
}

export const FeedCard: React.FC<FeedCardProps> = ({ post, onLike, isLiked, onBlock, onReport }) => {
  const [menuVisible, setMenuVisible] = useState(false);

  const handleBlock = () => {
    setMenuVisible(false);
    Alert.alert(
      'Block User',
      `Are you sure you want to block ${post.userName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Block',
          style: 'destructive',
          onPress: () => {
            onBlock?.(post.userId);
            Alert.alert('User Blocked', `${post.userName} has been blocked.`);
          },
        },
      ]
    );
  };

  const handleReport = () => {
    setMenuVisible(false);
    Alert.alert(
      'Report User',
      `Report ${post.userName} for inappropriate content?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Report',
          style: 'destructive',
          onPress: () => {
            onReport?.(post.userId, 'Inappropriate content');
            Alert.alert('User Reported', 'Thank you for your report. We will review it shortly.');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={{ uri: post.userAvatar }} style={styles.avatar} />
        <View style={styles.headerText}>
          <Text style={styles.userName}>{post.userName}</Text>
          <Text style={styles.timestamp}>
            {new Date(post.timestamp).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
        </View>
        <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <MoreVertical size={20} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Image */}
      <Image source={{ uri: post.image }} style={styles.postImage} resizeMode="cover" />

      {/* Actions */}
      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <TouchableOpacity onPress={() => onLike(post.id)} style={styles.actionButton}>
            <Heart
              size={28}
              color={isLiked ? '#FF2D55' : '#000'}
              fill={isLiked ? '#FF2D55' : 'none'}
              strokeWidth={2}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <MessageCircle size={28} color="#000" strokeWidth={2} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Send size={26} color="#000" strokeWidth={2} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Likes */}
      <Text style={styles.likes}>{post.likes.toLocaleString()} likes</Text>

      {/* Caption */}
      <View style={styles.caption}>
        <Text style={styles.captionText}>
          <Text style={styles.userName}>{post.userName}</Text> {post.caption}
        </Text>
      </View>

      {/* Menu Modal */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setMenuVisible(false)}
        >
          <View style={styles.menuContainer}>
            <TouchableOpacity style={styles.menuItem} onPress={handleReport}>
              <AlertCircle size={20} color="#FF9500" />
              <Text style={styles.menuText}>Report</Text>
            </TouchableOpacity>
            <View style={styles.menuDivider} />
            <TouchableOpacity style={styles.menuItem} onPress={handleBlock}>
              <Ban size={20} color="#FF2D55" />
              <Text style={[styles.menuText, styles.dangerText]}>Block User</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  headerText: {
    marginLeft: 12,
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
  timestamp: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  postImage: {
    width: width,
    height: width,
    backgroundColor: '#F2F2F7',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  leftActions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginRight: 16,
  },
  likes: {
    fontSize: 15,
    fontWeight: '600',
    paddingHorizontal: 12,
    marginTop: 8,
    color: '#000',
  },
  caption: {
    paddingHorizontal: 12,
    paddingTop: 4,
    paddingBottom: 12,
  },
  captionText: {
    fontSize: 14,
    color: '#000',
    lineHeight: 18,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    width: '80%',
    padding: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  menuDivider: {
    height: 1,
    backgroundColor: '#E5E5EA',
  },
  menuText: {
    fontSize: 16,
    color: '#000',
  },
  dangerText: {
    color: '#FF2D55',
  },
});
