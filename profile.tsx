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

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.title}>👤 Profile</Text>
        <Ionicons name="settings-outline" size={24} color="#fff" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* User Info Section */}
        <View style={styles.section}>
          <View style={styles.userInfo}>
            <Image
              source={{ uri: 'https://picsum.photos/100/100?random=51' }}
              style={styles.avatar}
            />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.userName}>Kumaravel S</Text>
                <Ionicons name="checkmark-circle" size={18} color="#22c55e" style={{ marginLeft: 6 }} />
              </View>
              <Text style={styles.userBio}>Lifestyle blogger & traveler ✈️</Text>
              <TouchableOpacity style={styles.editButton}>
                <Text style={styles.editText}>Edit Profile</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Account Settings Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account settings</Text>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="notifications-outline" size={20} color="#3949ab" />
              <Text style={styles.settingText}>Notifications</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="lock-closed-outline" size={20} color="#3949ab" />
              <Text style={styles.settingText}>Privacy</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="color-palette-outline" size={20} color="#3949ab" />
              <Text style={styles.settingText}>Theme & preferences</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Reading History Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reading history</Text>
          <View style={styles.historyCard}>
            <Image
              source={{ uri: 'https://picsum.photos/300/200?random=52' }}
              style={styles.historyImage}
            />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.storyTitle}>Healthy Lifestyle Tips</Text>
              <Text style={styles.storyAuthor}>Progress: 50%</Text>
              {/* Simple progress bar */}
              <View style={styles.progressBar}>
                <View style={styles.progressFill} />
              </View>
            </View>
            <Ionicons name="play-circle-outline" size={28} color="#3949ab" />
          </View>
        </View>

        {/* Bookmarks Shortcut */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bookmarks</Text>
          <TouchableOpacity style={styles.bookmarkCard}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="bookmark-outline" size={22} color="#3949ab" />
              <Text style={styles.bookmarkText}>View saved stories</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Statistics Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Statistics</Text>
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Ionicons name="book-outline" size={20} color="#3949ab" />
              <Text style={styles.statNumber}>120</Text>
              <Text style={styles.statLabel}>Stories read</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="time-outline" size={20} color="#3949ab" />
              <Text style={styles.statNumber}>5h</Text>
              <Text style={styles.statLabel}>Reading time</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="compass-outline" size={20} color="#3949ab" />
              <Text style={styles.statNumber}>Travel</Text>
              <Text style={styles.statLabel}>Fav category</Text>
            </View>
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="help-circle-outline" size={20} color="#3949ab" />
              <Text style={styles.settingText}>Help center</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="chatbox-outline" size={20} color="#3949ab" />
              <Text style={styles.settingText}>Feedback</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="information-circle-outline" size={20} color="#3949ab" />
              <Text style={styles.settingText}>App info</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={20} color="#fff" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      {/* No local bottom nav here — tabs come from layout.tsx */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eef2ff' }, // softer bluish background
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    alignItems: 'center',
    backgroundColor: '#3949ab', // brand color top bar
  },
  title: { fontSize: 20, fontWeight: 'bold', color: '#fff' },

  section: { marginVertical: 12, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8, color: '#1f2937' },

  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  avatar: { width: 80, height: 80, borderRadius: 40 },
  userName: { fontSize: 18, fontWeight: '700', color: '#111827' },
  userBio: { fontSize: 14, color: '#6b7280' },
  editButton: {
    marginTop: 6,
    backgroundColor: '#3949ab',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  editText: { color: '#fff', fontSize: 12 },

  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    justifyContent: 'space-between',
  },
  settingLeft: { flexDirection: 'row', alignItems: 'center' },
  settingText: { marginLeft: 8, fontSize: 14, color: '#1f2937' },

  historyCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  historyImage: { width: 60, height: 60, borderRadius: 6 },
  storyTitle: { fontSize: 16, fontWeight: '600', color: '#111827' },
  storyAuthor: { fontSize: 12, color: '#6b7280', marginTop: 2 },

  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 6,
    marginTop: 6,
    overflow: 'hidden',
  },
  progressFill: {
    width: '50%',
    height: '100%',
    backgroundColor: '#3949ab',
  },

  bookmarkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    justifyContent: 'space-between',
  },
  bookmarkText: { marginLeft: 8, fontSize: 14, color: '#1f2937' },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    marginHorizontal: 4,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: { fontSize: 16, fontWeight: '700', color: '#3949ab', marginTop: 4 },
  statLabel: { fontSize: 12, color: '#6b7280' },

  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dc2626',
    padding: 12,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  logoutText: { color: '#fff', fontSize: 14, marginLeft: 6, fontWeight: '600' },
});
