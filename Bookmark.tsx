import React, { useState } from 'react';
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

const savedStories = [
  { id: '1', title: 'Healthy Lifestyle Tips', author: 'Alex Lee', img: 'https://picsum.photos/300/200?random=41' },
  { id: '2', title: 'Traveling in Japan', author: 'Jane Smith', img: 'https://picsum.photos/300/200?random=42' },
];

const folders = [
  { id: 'f1', name: 'Travel Ideas', count: 5 },
  { id: 'f2', name: 'Health Tips', count: 3 },
];

export default function BookmarksScreen() {
  const [stories, setStories] = useState(savedStories);

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.title}>⭐ Bookmarks</Text>
        <Ionicons name="search" size={24} color="#fff" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Saved Stories List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Saved Stories</Text>
          {stories.length > 0 ? (
            stories.map(story => (
              <View key={story.id} style={styles.storyCard}>
                <Image source={{ uri: story.img }} style={styles.storyImage} />
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={styles.storyTitle}>{story.title}</Text>
                  <Text style={styles.storyAuthor}>by {story.author}</Text>
                </View>
                <View style={styles.actions}>
                  <TouchableOpacity onPress={() => setStories(stories.filter(s => s.id !== story.id))}>
                    <Ionicons name="trash-outline" size={22} color="#dc2626" />
                  </TouchableOpacity>
                  <TouchableOpacity>
                    <Ionicons name="share-social-outline" size={22} color="#3949ab" />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="bookmark-outline" size={40} color="#9ca3af" />
              <Text style={styles.emptyText}>No saved stories yet</Text>
              <Text style={styles.suggestionText}>Start bookmarking your favorite blogs</Text>
            </View>
          )}
        </View>

        {/* Folders / Collections Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Collections</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {folders.map(folder => (
              <TouchableOpacity key={folder.id} style={styles.folderCard}>
                <Ionicons name="folder-outline" size={20} color="#065f46" />
                <Text style={styles.folderText}>{folder.name} ({folder.count})</Text>
              </TouchableOpacity>
            ))}
            {/* ➕ New Collection Button */}
            <TouchableOpacity style={styles.addFolderCard}>
              <Ionicons name="add-circle-outline" size={22} color="#16a34a" />
              <Text style={styles.addFolderText}>Add New</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Continue Reading Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Continue Reading</Text>
          <View style={styles.continueCard}>
            <Image source={{ uri: 'https://picsum.photos/300/200?random=43' }} style={styles.continueImage} />
            <View style={{ marginLeft: 10, flex: 1 }}>
              <Text style={styles.storyTitle}>Healthy Lifestyle Tips</Text>
              <Text style={styles.storyAuthor}>Last read 2 days ago</Text>
              <View style={styles.progressBar}>
                <View style={styles.progressFill} />
              </View>
            </View>
            <Ionicons name="play-circle-outline" size={28} color="#065f46" />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ecfdf5' }, // light green background
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#065f46', // deep green top bar
  },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  section: { marginVertical: 12, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8, color: '#064e3b' },
  storyCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  storyImage: { width: 80, height: 80, borderRadius: 8 },
  storyTitle: { fontSize: 16, fontWeight: '500', color: '#111827' },
  storyAuthor: { fontSize: 12, color: '#6b7280' },
  actions: { flexDirection: 'row', gap: 12 },
  folderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#d1fae5', // pale green chip
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  folderText: { fontSize: 14, marginLeft: 6, color: '#065f46' },
  addFolderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#bbf7d0', // lighter green for add new
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  addFolderText: { fontSize: 14, marginLeft: 6, color: '#16a34a', fontWeight: '600' },
  continueCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  continueImage: { width: 60, height: 60, borderRadius: 6 },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#d1fae5',
    borderRadius: 6,
    marginTop: 6,
    overflow: 'hidden',
  },
  progressFill: {
    width: '50%',
    height: '100%',
    backgroundColor: '#16a34a',
  },
  emptyState: { alignItems: 'center', marginTop: 20 },
  emptyText: { fontSize: 16, color: '#333', marginTop: 8 },
  suggestionText: { fontSize: 14, color: '#777', marginTop: 4 },
});
