import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Heart, Sparkles } from 'lucide-react-native';
import { MatchCard } from '@/components/MatchCard';
import { useSocial } from '@/context/SocialContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function MatchScreen() {
  const insets = useSafeAreaInsets();
  const { matches, swipeUser } = useSocial();
  const [matchModalVisible, setMatchModalVisible] = useState(false);
  const [matchedUserName, setMatchedUserName] = useState('');

  const handleSwipe = async (direction: 'left' | 'right') => {
    if (matches.length === 0) return;

    const currentUser = matches[0];
    const matchedUser = await swipeUser(currentUser.id, direction);

    if (matchedUser) {
      setMatchedUserName(matchedUser.name);
      setMatchModalVisible(true);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <Heart size={32} color="#FF2D55" fill="#FF2D55" strokeWidth={2} />
        <Text style={styles.headerTitle}>Discover</Text>
      </View>

      {/* Cards */}
      <View style={styles.cardContainer}>
        {matches.length > 0 ? (
          <>
            {matches.slice(0, 3).reverse().map((user, index) => (
              <View
                key={user.id}
                style={[
                  styles.cardWrapper,
                  {
                    transform: [
                      { scale: 1 - index * 0.05 },
                      { translateY: -index * 10 },
                    ],
                    zIndex: matches.length - index,
                  },
                ]}
              >
                {index === matches.length - 1 && (
                  <MatchCard user={user} onSwipe={handleSwipe} />
                )}
                {index < matches.length - 1 && (
                  <MatchCard user={user} onSwipe={() => {}} />
                )}
              </View>
            ))}
          </>
        ) : (
          <View style={styles.emptyContainer}>
            <Sparkles size={64} color="#8E8E93" strokeWidth={2} />
            <Text style={styles.emptyTitle}>No More Profiles</Text>
            <Text style={styles.emptyText}>
              Check back later for new people to discover!
            </Text>
          </View>
        )}
      </View>

      {/* Match Modal */}
      <Modal
        visible={matchModalVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setMatchModalVisible(false)}
      >
        <View style={styles.matchModalOverlay}>
          <LinearGradient
            colors={['rgba(255, 45, 85, 0.95)', 'rgba(0, 122, 255, 0.95)']}
            style={styles.matchModalContent}
          >
            <Sparkles size={80} color="#FFFFFF" strokeWidth={2} />
            <Text style={styles.matchTitle}>It&apos;s a Match!</Text>
            <Text style={styles.matchText}>
              You and {matchedUserName} liked each other
            </Text>
            <Text
              style={styles.matchButton}
              onPress={() => setMatchModalVisible(false)}
            >
              Continue Swiping
            </Text>
          </LinearGradient>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  cardWrapper: {
    position: 'absolute',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 22,
  },
  matchModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  matchModalContent: {
    width: width * 0.85,
    padding: 40,
    borderRadius: 20,
    alignItems: 'center',
  },
  matchTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 20,
    marginBottom: 12,
  },
  matchText: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
  },
  matchButton: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    paddingHorizontal: 30,
    paddingVertical: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    overflow: 'hidden',
  },
});
