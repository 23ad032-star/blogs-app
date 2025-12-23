import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const sampleResults = [
  { id: '1', title: 'AI in 2025', author: 'John Doe', img: 'https://picsum.photos/300/200?random=21' },
  { id: '2', title: 'Traveling in Japan', author: 'Jane Smith', img: 'https://picsum.photos/300/200?random=22' },
  { id: '3', title: 'Healthy Lifestyle Tips', author: 'Alex Lee', img: 'https://picsum.photos/300/200?random=23' },
];

const categories = ['Tech', 'Lifestyle', 'Travel', 'Fiction', 'Food'];
const trendingKeywords = ['AI', 'Travel Japan', 'Healthy Living', 'Startups', 'Cooking'];
const recentSearches = ['AI', 'Travel', 'Food Blogs'];

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(sampleResults);

  const handleSearch = () => {
    if (!query) {
      setResults([]);
    } else {
      const filtered = sampleResults.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Top Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={22} color="#555" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search stories, blogs..."
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={handleSearch}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => { setQuery(''); setResults([]); }}>
              <Ionicons name="close-circle" size={22} color="#555" />
            </TouchableOpacity>
          )}
        </View>

        {/* Quick Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map(cat => (
              <TouchableOpacity key={cat} style={styles.categoryChip}>
                <Ionicons name="pricetag-outline" size={16} color="#3949ab" />
                <Text style={styles.categoryText}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Icons Row Below Search Bar */}
        <View style={styles.iconRow}>
          {[
            { icon: 'mic-outline', label: 'Voice' },
            { icon: 'filter-outline', label: 'Filter' },
            { icon: 'swap-vertical-outline', label: 'Sort' },
            { icon: 'bookmark-outline', label: 'Saved' },
            { icon: 'settings-outline', label: 'Settings' },
          ].map(btn => (
            <TouchableOpacity key={btn.label} style={styles.iconButton}>
              <Ionicons name={btn.icon as any} size={24} color="#3949ab" />
              <Text style={styles.iconLabel}>{btn.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Searches */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Searches</Text>
          <View style={styles.rowWrap}>
            {recentSearches.map(item => (
              <TouchableOpacity key={item} style={styles.recentChip}>
                <Ionicons name="time-outline" size={14} color="#3949ab" />
                <Text style={styles.recentText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Trending Keywords */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trending</Text>
          <View style={styles.rowWrap}>
            {trendingKeywords.map(item => (
              <TouchableOpacity key={item} style={styles.trendingChip}>
                <Ionicons name="flame-outline" size={14} color="#d32f2f" />
                <Text style={styles.trendingText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Search Results */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Results</Text>
          {results.length > 0 ? (
            <FlatList
              data={results}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <View style={styles.resultCard}>
                  <Image source={{ uri: item.img }} style={styles.resultImage} />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.resultTitle}>{item.title}</Text>
                    <Text style={styles.resultAuthor}>by {item.author}</Text>
                  </View>
                  <View style={styles.resultActions}>
                    <Ionicons name="bookmark-outline" size={22} color="#3949ab" style={{ marginRight: 8 }} />
                    <Ionicons name="share-social-outline" size={22} color="#3949ab" />
                  </View>
                </View>
              )}
            />
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="alert-circle-outline" size={40} color="#999" />
              <Text style={styles.emptyText}>No stories found for "{query}"</Text>
              <Text style={styles.suggestionText}>Try exploring trending topics above</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E3F2FD' }, // light blue background

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 16 },

  iconRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconButton: { alignItems: 'center' },
  iconLabel: { fontSize: 12, marginTop: 4, color: '#3949ab', fontWeight: '600' },

  section: { marginVertical: 14, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 10, color: '#111827' },

  rowWrap: { flexDirection: 'row', flexWrap: 'wrap' },

  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#bbdefb',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    elevation: 2,
  },
  categoryText: { fontSize: 14, color: '#1f2937', marginLeft: 6, fontWeight: '500' },

  recentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  recentText: { fontSize: 14, marginLeft: 6 },

  trendingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffe4e6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  trendingText: { fontSize: 14, color: '#d32f2f', marginLeft: 6, fontWeight: '600' },

  resultCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  resultImage: { width: 80, height: 80, borderRadius: 8 },
  resultTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
  resultAuthor: { fontSize: 12, color: '#555', marginTop: 4 },

  resultActions: { flexDirection: 'row', alignItems: 'center' },

  emptyState: {
    alignItems: 'center',
    marginTop: 20,
    backgroundColor: '#fff',
    paddingVertical: 24,
    borderRadius: 12,
  },
  emptyText: { fontSize: 16, color: '#333', marginTop: 8, fontWeight: '600' },
  suggestionText: { fontSize: 14, color: '#777', marginTop: 4 },
});
