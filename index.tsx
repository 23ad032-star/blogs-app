import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const dummyStories = [
  { id: '1', title: 'AI in 2025', author: 'John Doe', img: 'https://picsum.photos/300/200?random=1' },
  { id: '2', title: 'Traveling in Japan', author: 'Jane Smith', img: 'https://picsum.photos/300/200?random=2' },
  { id: '3', title: 'Healthy Lifestyle Tips', author: 'Alex Lee', img: 'https://picsum.photos/300/200?random=3' },
];

const trendingStories = [
  { id: 't1', title: 'Top 10 Gadgets of 2025', author: 'Tech Guru', img: 'https://picsum.photos/300/200?random=11' },
  { id: 't2', title: 'Best Travel Destinations', author: 'Wanderlust', img: 'https://picsum.photos/300/200?random=12' },
  { id: 't3', title: 'Healthy Recipes You Must Try', author: 'Chef Anna', img: 'https://picsum.photos/300/200?random=13' },
];

const categories = ['Tech', 'Lifestyle', 'Travel', 'Fiction', 'Food'];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.logo}>📖 MyStories</Text>
        <View style={styles.topIcons}>
          <Ionicons name="search" size={24} style={styles.icon} color="#3949ab" />
          <Ionicons name="notifications-outline" size={24} style={styles.icon} color="#3949ab" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Featured Carousel */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🌟 Featured</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {dummyStories.map(story => (
              <View key={story.id} style={styles.featuredCard}>
                <Image source={{ uri: story.img }} style={styles.featuredImage} />
                <View style={styles.overlayBadge}>
                  <Ionicons name="star" size={16} color="#fff" />
                  <Text style={styles.featuredTitle}>{story.title}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Latest Feed */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📰 Latest Stories</Text>
          {dummyStories.map(story => (
            <View key={story.id} style={styles.storyCard}>
              <Image source={{ uri: story.img }} style={styles.storyImage} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.storyTitle}>{story.title}</Text>
                <Text style={styles.storyAuthor}>by {story.author}</Text>
              </View>
              <Ionicons name="time-outline" size={20} color="#3949ab" />
            </View>
          ))}
        </View>

        {/* Trending Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔥 Trending Now</Text>
          {trendingStories.map(story => (
            <TouchableOpacity key={story.id} style={styles.trendingCard}>
              <Image source={{ uri: story.img }} style={styles.trendingImage} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.storyTitle}>{story.title}</Text>
                <Text style={styles.storyAuthor}>by {story.author}</Text>
              </View>
              <Ionicons name="flame-outline" size={22} color="#e11d48" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Categories Row */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📂 Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map(cat => (
              <TouchableOpacity key={cat} style={styles.categoryChip}>
                <Ionicons name="pricetag-outline" size={16} color="#3949ab" />
                <Text style={styles.categoryText}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4ff' }, // soft blue background
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  logo: { fontSize: 20, fontWeight: 'bold', color: '#3949ab' },
  topIcons: { flexDirection: 'row' },
  icon: { marginLeft: 16 },
  section: { marginVertical: 12, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8, color: '#111827' },
  featuredCard: {
    marginRight: 12,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  featuredImage: { width: 200, height: 120 },
  overlayBadge: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(57,73,171,0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  featuredTitle: { color: '#fff', fontSize: 14, marginLeft: 6, fontWeight: '600' },
  storyCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  storyImage: { width: 80, height: 80, borderRadius: 8 },
  storyTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
  storyAuthor: { fontSize: 12, color: '#6b7280' },
  trendingCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  trendingImage: { width: 80, height: 80, borderRadius: 8 },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  categoryText: { fontSize: 14, marginLeft: 6, color: '#3949ab', fontWeight: '500' },
});
