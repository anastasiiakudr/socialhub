import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Heart, MessageCircle, Send } from 'lucide-react-native';
import { Post } from '@/context/SocialContext';

const { width } = Dimensions.get('window');

interface FeedCardProps {
  post: Post;
  onLike: (postId: string) => void;
  isLiked: boolean;
}

export const FeedCard: React.FC<FeedCardProps> = ({ post, onLike, isLiked }) => {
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
});
