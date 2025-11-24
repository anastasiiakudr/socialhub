import React, { createContext, useContext, useState, ReactNode } from 'react';

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  age: number;
  gender: string;
  city: string;
  interests: string[];
  followers: number;
  following: number;
  posts: string[];
  matchEnabled: boolean;
  blockedUserIds: string[];
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  image: string;
  caption: string;
  likes: number;
  likedBy: string[];
  timestamp: Date;
}

export interface Message {
  id: string;
  text: string;
  senderId: string;
  timestamp: Date;
}

export interface Chat {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  messages: Message[];
  lastMessage: string;
  unread: boolean;
}

export interface MatchUser {
  id: string;
  name: string;
  avatar: string;
  age: number;
  gender: string;
  city: string;
  bio: string;
  interests: string[];
  images: string[];
}

interface SocialContextType {
  currentUser: User | null;
  users: User[];
  posts: Post[];
  chats: Chat[];
  matches: MatchUser[];
  isMatchModeEnabled: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  toggleMatchMode: (enabled: boolean) => void;
  likePost: (postId: string) => void;
  createPost: (caption: string, image: string) => void;
  swipeUser: (userId: string, direction: 'left' | 'right') => Promise<MatchUser | null>;
  sendMessage: (chatId: string, text: string) => void;
  blockUser: (userId: string) => void;
  reportUser: (userId: string, reason: string) => void;
  updateProfile: (updates: Partial<User>) => void;
}

// Mock Data
const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@demo.com',
    avatar: 'https://picsum.photos/seed/user1/400/400',
    bio: 'Adventure seeker | Coffee lover ☕ | Travel enthusiast 🌍',
    age: 28,
    gender: 'Female',
    city: 'San Francisco',
    interests: ['Travel', 'Coffee', 'Photography', 'Hiking'],
    followers: 1243,
    following: 856,
    posts: ['post1', 'post2', 'post8'],
    matchEnabled: true,
    blockedUserIds: [],
  },
  {
    id: '2',
    name: 'Mike Chen',
    email: 'mike@demo.com',
    avatar: 'https://picsum.photos/seed/user2/400/400',
    bio: 'Tech enthusiast | Photography 📸 | Foodie',
    age: 32,
    gender: 'Male',
    city: 'New York',
    interests: ['Tech', 'Photography', 'Food', 'Gaming'],
    followers: 892,
    following: 423,
    posts: ['post3', 'post9'],
    matchEnabled: true,
    blockedUserIds: [],
  },
  {
    id: '3',
    name: 'Emma Wilson',
    email: 'emma@demo.com',
    avatar: 'https://picsum.photos/seed/user3/400/400',
    bio: 'Yoga instructor 🧘 | Plant mom 🌱 | Sunset chaser',
    age: 26,
    gender: 'Female',
    city: 'Los Angeles',
    interests: ['Yoga', 'Wellness', 'Plants', 'Art'],
    followers: 2145,
    following: 1023,
    posts: ['post4', 'post10'],
    matchEnabled: true,
    blockedUserIds: [],
  },
  {
    id: '4',
    name: 'Alex Turner',
    email: 'alex@demo.com',
    avatar: 'https://picsum.photos/seed/user4/400/400',
    bio: 'Music lover 🎵 | Dog dad 🐕 | Always exploring',
    age: 30,
    gender: 'Male',
    city: 'Austin',
    interests: ['Music', 'Pets', 'Travel', 'Concerts'],
    followers: 567,
    following: 789,
    posts: ['post5', 'post11'],
    matchEnabled: true,
    blockedUserIds: [],
  },
  {
    id: '5',
    name: 'Lisa Park',
    email: 'lisa@demo.com',
    avatar: 'https://picsum.photos/seed/user5/400/400',
    bio: 'Artist | Designer | Creative soul ✨',
    age: 27,
    gender: 'Female',
    city: 'Seattle',
    interests: ['Art', 'Design', 'Fashion', 'Photography'],
    followers: 3421,
    following: 1567,
    posts: ['post6', 'post12'],
    matchEnabled: true,
    blockedUserIds: [],
  },
  {
    id: '6',
    name: 'David Kim',
    email: 'david@demo.com',
    avatar: 'https://picsum.photos/seed/user6/400/400',
    bio: 'Fitness coach 💪 | Healthy living | Mindset matters',
    age: 29,
    gender: 'Male',
    city: 'Miami',
    interests: ['Fitness', 'Health', 'Sports', 'Nutrition'],
    followers: 1876,
    following: 945,
    posts: ['post7', 'post13'],
    matchEnabled: true,
    blockedUserIds: [],
  },
  {
    id: '7',
    name: 'Rachel Green',
    email: 'rachel@demo.com',
    avatar: 'https://picsum.photos/seed/user7/400/400',
    bio: 'Fashion blogger 👗 | Style icon | NYC',
    age: 25,
    gender: 'Female',
    city: 'New York',
    interests: ['Fashion', 'Shopping', 'Travel', 'Beauty'],
    followers: 4532,
    following: 2341,
    posts: ['post14'],
    matchEnabled: true,
    blockedUserIds: [],
  },
  {
    id: '8',
    name: 'Tom Martinez',
    email: 'tom@demo.com',
    avatar: 'https://picsum.photos/seed/user8/400/400',
    bio: 'Chef 👨‍🍳 | Food blogger | Cooking is love',
    age: 33,
    gender: 'Male',
    city: 'Chicago',
    interests: ['Cooking', 'Food', 'Wine', 'Travel'],
    followers: 2987,
    following: 1234,
    posts: ['post15'],
    matchEnabled: true,
    blockedUserIds: [],
  },
];

const MOCK_POSTS: Post[] = [
  {
    id: 'post1',
    userId: '1',
    userName: 'Sarah Johnson',
    userAvatar: 'https://picsum.photos/seed/user1/400/400',
    image: 'https://picsum.photos/seed/post1/800/800',
    caption: 'Beautiful sunset at the beach 🌅',
    likes: 324,
    likedBy: [],
    timestamp: new Date(Date.now() - 3600000),
  },
  {
    id: 'post2',
    userId: '1',
    userName: 'Sarah Johnson',
    userAvatar: 'https://picsum.photos/seed/user1/400/400',
    image: 'https://picsum.photos/seed/post2/800/800',
    caption: 'Morning coffee vibes ☕',
    likes: 567,
    likedBy: [],
    timestamp: new Date(Date.now() - 7200000),
  },
  {
    id: 'post3',
    userId: '2',
    userName: 'Mike Chen',
    userAvatar: 'https://picsum.photos/seed/user2/400/400',
    image: 'https://picsum.photos/seed/post3/800/800',
    caption: 'New camera day! 📸',
    likes: 189,
    likedBy: [],
    timestamp: new Date(Date.now() - 10800000),
  },
  {
    id: 'post4',
    userId: '3',
    userName: 'Emma Wilson',
    userAvatar: 'https://picsum.photos/seed/user3/400/400',
    image: 'https://picsum.photos/seed/post4/800/800',
    caption: 'Yoga session in nature 🧘‍♀️',
    likes: 892,
    likedBy: [],
    timestamp: new Date(Date.now() - 14400000),
  },
  {
    id: 'post5',
    userId: '4',
    userName: 'Alex Turner',
    userAvatar: 'https://picsum.photos/seed/user4/400/400',
    image: 'https://picsum.photos/seed/post5/800/800',
    caption: 'Hiking adventures 🏔️',
    likes: 456,
    likedBy: [],
    timestamp: new Date(Date.now() - 18000000),
  },
  {
    id: 'post6',
    userId: '5',
    userName: 'Lisa Park',
    userAvatar: 'https://picsum.photos/seed/user5/400/400',
    image: 'https://picsum.photos/seed/post6/800/800',
    caption: 'New artwork finished! ✨',
    likes: 1234,
    likedBy: [],
    timestamp: new Date(Date.now() - 21600000),
  },
  {
    id: 'post7',
    userId: '6',
    userName: 'David Kim',
    userAvatar: 'https://picsum.photos/seed/user6/400/400',
    image: 'https://picsum.photos/seed/post7/800/800',
    caption: 'Leg day complete 💪',
    likes: 678,
    likedBy: [],
    timestamp: new Date(Date.now() - 25200000),
  },
  {
    id: 'post8',
    userId: '1',
    userName: 'Sarah Johnson',
    userAvatar: 'https://picsum.photos/seed/user1/400/400',
    image: 'https://picsum.photos/seed/post8/800/800',
    caption: 'Weekend getaway 🌴',
    likes: 923,
    likedBy: [],
    timestamp: new Date(Date.now() - 28800000),
  },
  {
    id: 'post9',
    userId: '2',
    userName: 'Mike Chen',
    userAvatar: 'https://picsum.photos/seed/user2/400/400',
    image: 'https://picsum.photos/seed/post9/800/800',
    caption: 'City lights at night 🌃',
    likes: 445,
    likedBy: [],
    timestamp: new Date(Date.now() - 32400000),
  },
  {
    id: 'post10',
    userId: '3',
    userName: 'Emma Wilson',
    userAvatar: 'https://picsum.photos/seed/user3/400/400',
    image: 'https://picsum.photos/seed/post10/800/800',
    caption: 'Plant collection growing 🌱',
    likes: 512,
    likedBy: [],
    timestamp: new Date(Date.now() - 36000000),
  },
  {
    id: 'post11',
    userId: '4',
    userName: 'Alex Turner',
    userAvatar: 'https://picsum.photos/seed/user4/400/400',
    image: 'https://picsum.photos/seed/post11/800/800',
    caption: 'Concert night 🎵',
    likes: 789,
    likedBy: [],
    timestamp: new Date(Date.now() - 39600000),
  },
  {
    id: 'post12',
    userId: '5',
    userName: 'Lisa Park',
    userAvatar: 'https://picsum.photos/seed/user5/400/400',
    image: 'https://picsum.photos/seed/post12/800/800',
    caption: 'Design inspiration 🎨',
    likes: 634,
    likedBy: [],
    timestamp: new Date(Date.now() - 43200000),
  },
  {
    id: 'post13',
    userId: '6',
    userName: 'David Kim',
    userAvatar: 'https://picsum.photos/seed/user6/400/400',
    image: 'https://picsum.photos/seed/post13/800/800',
    caption: 'Morning run complete 🏃',
    likes: 391,
    likedBy: [],
    timestamp: new Date(Date.now() - 46800000),
  },
  {
    id: 'post14',
    userId: '7',
    userName: 'Rachel Green',
    userAvatar: 'https://picsum.photos/seed/user7/400/400',
    image: 'https://picsum.photos/seed/post14/800/800',
    caption: 'Fashion week vibes 👗',
    likes: 1567,
    likedBy: [],
    timestamp: new Date(Date.now() - 50400000),
  },
  {
    id: 'post15',
    userId: '8',
    userName: 'Tom Martinez',
    userAvatar: 'https://picsum.photos/seed/user8/400/400',
    image: 'https://picsum.photos/seed/post15/800/800',
    caption: 'Homemade pasta 🍝',
    likes: 845,
    likedBy: [],
    timestamp: new Date(Date.now() - 54000000),
  },
];

const MOCK_CHATS: Chat[] = [
  {
    id: 'chat1',
    userId: '2',
    userName: 'Mike Chen',
    userAvatar: 'https://picsum.photos/seed/user2/400/400',
    lastMessage: "That's awesome! Let me know when you're free",
    unread: true,
    messages: [
      {
        id: 'm1',
        text: 'Hey! How are you?',
        senderId: '2',
        timestamp: new Date(Date.now() - 3600000),
      },
      {
        id: 'm2',
        text: "I'm great! Just got back from a trip",
        senderId: '1',
        timestamp: new Date(Date.now() - 3500000),
      },
      {
        id: 'm3',
        text: "That's awesome! Let me know when you're free",
        senderId: '2',
        timestamp: new Date(Date.now() - 3400000),
      },
    ],
  },
  {
    id: 'chat2',
    userId: '3',
    userName: 'Emma Wilson',
    userAvatar: 'https://picsum.photos/seed/user3/400/400',
    lastMessage: 'See you at the yoga class tomorrow!',
    unread: false,
    messages: [
      {
        id: 'm4',
        text: 'Are you coming to yoga tomorrow?',
        senderId: '3',
        timestamp: new Date(Date.now() - 7200000),
      },
      {
        id: 'm5',
        text: 'Yes! What time?',
        senderId: '1',
        timestamp: new Date(Date.now() - 7100000),
      },
      {
        id: 'm6',
        text: 'See you at the yoga class tomorrow!',
        senderId: '3',
        timestamp: new Date(Date.now() - 7000000),
      },
    ],
  },
  {
    id: 'chat3',
    userId: '5',
    userName: 'Lisa Park',
    userAvatar: 'https://picsum.photos/seed/user5/400/400',
    lastMessage: "I'd love to collaborate on that project",
    unread: true,
    messages: [
      {
        id: 'm7',
        text: 'Your artwork is amazing!',
        senderId: '1',
        timestamp: new Date(Date.now() - 10800000),
      },
      {
        id: 'm8',
        text: 'Thank you so much! 😊',
        senderId: '5',
        timestamp: new Date(Date.now() - 10700000),
      },
      {
        id: 'm9',
        text: "I'd love to collaborate on that project",
        senderId: '5',
        timestamp: new Date(Date.now() - 10600000),
      },
    ],
  },
];

const MOCK_MATCHES: MatchUser[] = [
  {
    id: '4',
    name: 'Alex Turner',
    avatar: 'https://picsum.photos/seed/user4/400/400',
    age: 30,
    gender: 'Male',
    city: 'Austin',
    bio: 'Music lover 🎵 | Dog dad 🐕 | Always exploring',
    interests: ['Music', 'Pets', 'Travel', 'Concerts'],
    images: [
      'https://picsum.photos/seed/match4-1/800/1000',
      'https://picsum.photos/seed/match4-2/800/1000',
      'https://picsum.photos/seed/match4-3/800/1000',
    ],
  },
  {
    id: '6',
    name: 'David Kim',
    avatar: 'https://picsum.photos/seed/user6/400/400',
    age: 29,
    gender: 'Male',
    city: 'Miami',
    bio: 'Fitness coach 💪 | Healthy living | Mindset matters',
    interests: ['Fitness', 'Health', 'Sports', 'Nutrition'],
    images: [
      'https://picsum.photos/seed/match6-1/800/1000',
      'https://picsum.photos/seed/match6-2/800/1000',
      'https://picsum.photos/seed/match6-3/800/1000',
    ],
  },
  {
    id: '7',
    name: 'Rachel Green',
    avatar: 'https://picsum.photos/seed/user7/400/400',
    age: 25,
    gender: 'Female',
    city: 'New York',
    bio: 'Fashion blogger 👗 | Style icon | NYC',
    interests: ['Fashion', 'Shopping', 'Travel', 'Beauty'],
    images: [
      'https://picsum.photos/seed/match7-1/800/1000',
      'https://picsum.photos/seed/match7-2/800/1000',
      'https://picsum.photos/seed/match7-3/800/1000',
    ],
  },
  {
    id: '8',
    name: 'Tom Martinez',
    avatar: 'https://picsum.photos/seed/user8/400/400',
    age: 33,
    gender: 'Male',
    city: 'Chicago',
    bio: 'Chef 👨‍🍳 | Food blogger | Cooking is love',
    interests: ['Cooking', 'Food', 'Wine', 'Travel'],
    images: [
      'https://picsum.photos/seed/match8-1/800/1000',
      'https://picsum.photos/seed/match8-2/800/1000',
      'https://picsum.photos/seed/match8-3/800/1000',
    ],
  },
];

const SocialContext = createContext<SocialContextType | undefined>(undefined);

export const SocialProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users] = useState<User[]>(MOCK_USERS);
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [chats, setChats] = useState<Chat[]>(MOCK_CHATS);
  const [matches, setMatches] = useState<MatchUser[]>(MOCK_MATCHES);
  const [isMatchModeEnabled, setIsMatchModeEnabled] = useState<boolean>(true);

  const login = (email: string, password: string): boolean => {
    const user = users.find((u) => u.email === email);
    if (user) {
      setCurrentUser(user);
      setIsMatchModeEnabled(user.matchEnabled);
      return true;
    }
    if (email.includes('@')) {
      setCurrentUser(users[0]);
      setIsMatchModeEnabled(users[0].matchEnabled);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const toggleMatchMode = (enabled: boolean) => {
    setIsMatchModeEnabled(enabled);
    if (currentUser) {
      setCurrentUser({ ...currentUser, matchEnabled: enabled });
    }
  };

  const likePost = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId && currentUser) {
          const alreadyLiked = post.likedBy.includes(currentUser.id);
          return {
            ...post,
            likes: alreadyLiked ? post.likes - 1 : post.likes + 1,
            likedBy: alreadyLiked
              ? post.likedBy.filter((id) => id !== currentUser.id)
              : [...post.likedBy, currentUser.id],
          };
        }
        return post;
      })
    );
  };

  const createPost = (caption: string, image: string) => {
    if (!currentUser) return;

    const newPost: Post = {
      id: `post${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      image,
      caption,
      likes: 0,
      likedBy: [],
      timestamp: new Date(),
    };

    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  const swipeUser = async (userId: string, direction: 'left' | 'right'): Promise<MatchUser | null> => {
    // Remove from deck
    setMatches((prevMatches) => prevMatches.filter((m) => m.id !== userId));

    // If right swipe, 40% chance of match
    if (direction === 'right' && Math.random() < 0.4) {
      const matchedUser = MOCK_MATCHES.find((m) => m.id === userId);
      if (matchedUser && currentUser) {
        // Create new chat
        const newChat: Chat = {
          id: `chat${Date.now()}`,
          userId: matchedUser.id,
          userName: matchedUser.name,
          userAvatar: matchedUser.avatar,
          lastMessage: "It's a match!",
          unread: true,
          messages: [
            {
              id: `m${Date.now()}`,
              text: "It's a match! Say hi 👋",
              senderId: 'system',
              timestamp: new Date(),
            },
          ],
        };
        setChats((prevChats) => [newChat, ...prevChats]);
        return matchedUser;
      }
    }

    return null;
  };

  const sendMessage = (chatId: string, text: string) => {
    if (!currentUser) return;

    const newMessage: Message = {
      id: `m${Date.now()}`,
      text,
      senderId: currentUser.id,
      timestamp: new Date(),
    };

    setChats((prevChats) =>
      prevChats.map((chat) => {
        if (chat.id === chatId) {
          return {
            ...chat,
            messages: [...chat.messages, newMessage],
            lastMessage: text,
          };
        }
        return chat;
      })
    );

    // Auto-reply after 2 seconds
    setTimeout(() => {
      const replies = [
        "That's awesome!",
        "I totally agree!",
        "Sounds great!",
        "Let's do it!",
        "Tell me more!",
        "That's so cool!",
        "I'd love to!",
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];

      const autoReply: Message = {
        id: `m${Date.now()}`,
        text: randomReply,
        senderId: chats.find((c) => c.id === chatId)?.userId || '',
        timestamp: new Date(),
      };

      setChats((prevChats) =>
        prevChats.map((chat) => {
          if (chat.id === chatId) {
            return {
              ...chat,
              messages: [...chat.messages, autoReply],
              lastMessage: randomReply,
              unread: true,
            };
          }
          return chat;
        })
      );
    }, 2000);
  };

  const blockUser = (userId: string) => {
    if (!currentUser) return;

    setCurrentUser({
      ...currentUser,
      blockedUserIds: [...currentUser.blockedUserIds, userId],
    });

    setPosts((prevPosts) => prevPosts.filter((post) => post.userId !== userId));
    setChats((prevChats) => prevChats.filter((chat) => chat.userId !== userId));
    setMatches((prevMatches) => prevMatches.filter((match) => match.id !== userId));
  };

  const reportUser = (userId: string, reason: string) => {
    console.log(`[REPORT] User ${userId} reported for: ${reason}`);
  };

  const updateProfile = (updates: Partial<User>) => {
    if (!currentUser) return;
    setCurrentUser({ ...currentUser, ...updates });
  };

  return (
    <SocialContext.Provider
      value={{
        currentUser,
        users,
        posts: currentUser
          ? posts.filter((post) => !currentUser.blockedUserIds.includes(post.userId))
          : posts,
        chats: currentUser
          ? chats.filter((chat) => !currentUser.blockedUserIds.includes(chat.userId))
          : chats,
        matches: currentUser
          ? matches.filter((match) => !currentUser.blockedUserIds.includes(match.id))
          : matches,
        isMatchModeEnabled,
        login,
        logout,
        toggleMatchMode,
        likePost,
        createPost,
        swipeUser,
        sendMessage,
        blockUser,
        reportUser,
        updateProfile,
      }}
    >
      {children}
    </SocialContext.Provider>
  );
};

export const useSocial = () => {
  const context = useContext(SocialContext);
  if (context === undefined) {
    throw new Error('useSocial must be used within a SocialProvider');
  }
  return context;
};
