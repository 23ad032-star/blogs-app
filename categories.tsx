import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const categories = [
  { id: '1', name: 'Work', icon: 'briefcase-outline', color: '#FFCDD2' },     // light red
  { id: '2', name: 'Health', icon: 'heart-outline', color: '#C8E6C9' },      // light green
  { id: '3', name: 'Vacation', icon: 'sunny-outline', color: '#FFF9C4' },    // light yellow
  { id: '4', name: 'Gift', icon: 'gift-outline', color: '#D1C4E9' },         // light purple
  { id: '5', name: 'Meeting', icon: 'calendar-outline', color: '#BBDEFB' },  // light blue
  { id: '6', name: 'Ideas', icon: 'bulb-outline', color: '#FFE0B2' },        // light orange
  { id: '7', name: 'Cooking', icon: 'restaurant-outline', color: '#F0F4C3' },// light lime
  { id: '8', name: 'Payment', icon: 'cash-outline', color: '#DCEDC8' },      // light mint
];

const subcategories = ['Projects', 'Wellness', 'Trips', 'Celebrations', 'Brainstorming', 'Recipes', 'Finance'];

const suggestions = [
  { id: '9', title: 'Plan your next Vacation', img: 'https://picsum.photos/300/200?random=209' },
  { id: '10', title: 'Stay on top of Health goals', img: 'https://picsum.photos/300/200?random=210' },
];

export default function CategoriesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.title}>📂 Categories</Text>
        <Ionicons name="search" size={24} color="#fff" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Featured Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.slice(0, 3).map((cat) => (
              <View key={cat.id} style={styles.featuredCard}>
                <View style={[styles.featuredBox, { backgroundColor: cat.color }]}>
                  <Ionicons name={cat.icon as any} size={28} color="#3949ab" />
                  <Text style={styles.featuredText}>{cat.name}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Category Grid (icon-based with bg colors) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>All Categories</Text>
          <View style={styles.grid}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[styles.categoryBox, { backgroundColor: cat.color }]}
                activeOpacity={0.8}
              >
                <Ionicons name={cat.icon as any} size={28} color="#3949ab" />
                <Text style={styles.categoryText}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Subcategories / Chips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Filters</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {subcategories.map((sub) => (
              <TouchableOpacity key={sub} style={styles.chip}>
                <Ionicons name="pricetag-outline" size={14} color="#3949ab" />
                <Text style={styles.chipText}>{sub}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Personalized Suggestions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suggested for You</Text>
          <FlatList
            data={suggestions}
            horizontal
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.suggestionCard}>
                <Image source={{ uri: item.img }} style={styles.suggestionImage} />
                <View style={styles.suggestionBadge}>
                  <Ionicons name="star" size={14} color="#fff" />
                  <Text style={styles.suggestionBadgeText}>Recommended</Text>
                </View>
                <Text style={styles.suggestionText}>{item.title}</Text>
              </View>
            )}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E3F2FD' }, // overall light blue background
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#3949ab',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff' },

  section: { marginVertical: 14, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 10, color: '#111827' },

  featuredCard: { marginRight: 12 },
  featuredBox: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: 120,
    elevation: 3,
  },
  featuredText: { marginTop: 8, fontSize: 14, fontWeight: '600', color: '#111827' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  categoryBox: {
    width: '48%', // two columns
    borderRadius: 12,
    paddingVertical: 24,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 3,
  },
  categoryText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },

  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    elevation: 2,
  },
  chipText: { fontSize: 14, color: '#1f2937', marginLeft: 6, fontWeight: '500' },

  suggestionCard: {
    backgroundColor: '#fff',
    padding: 12,
    marginRight: 14,
    borderRadius: 12,
    width: 200,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  suggestionImage: { width: 176, height: 108, borderRadius: 10, marginBottom: 8 },
  suggestionText: { fontSize: 14, fontWeight: '600', textAlign: 'center', color: '#111827' },
  suggestionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3949ab',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 6,
  },
  suggestionBadgeText: { color: '#fff', fontSize: 12, marginLeft: 4 },
});
