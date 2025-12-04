import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function ProfileScreen({ navigation }) {
  const [selectedTab, setSelectedTab] = useState('info');

  const profileData = {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'React Native Developer | Tech Enthusiast',
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
        <Text style={styles.name}>{profileData.name}</Text>
        <Text style={styles.email}>{profileData.email}</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'info' && styles.activeTab]}
          onPress={() => setSelectedTab('info')}
        >
          <Text style={[styles.tabText, selectedTab === 'info' && styles.activeTabText]}>Info</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'stats' && styles.activeTab]}
          onPress={() => setSelectedTab('stats')}
        >
          <Text style={[styles.tabText, selectedTab === 'stats' && styles.activeTabText]}>Stats</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {selectedTab === 'info' && (
          <>
            <View style={styles.infoItem}>
              <Text style={styles.label}>📱 Phone</Text>
              <Text style={styles.value}>{profileData.phone}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.label}>📍 Location</Text>
              <Text style={styles.value}>{profileData.location}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.label}>✍️ Bio</Text>
              <Text style={styles.value}>{profileData.bio}</Text>
            </View>
          </>
        )}

        {selectedTab === 'stats' && (
          <>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>256</Text>
              <Text style={styles.statLabel}>Posts</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>1.2K</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>485</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </>
        )}
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="← Back to Home"
          color="#6C5CE7"
          onPress={() => navigation.navigate('Home')}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  header: {
    backgroundColor: '#6C5CE7',
    paddingTop: 30,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#A29BFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5,
  },
  email: {
    fontSize: 14,
    color: '#FFF',
    opacity: 0.9,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#DFE6E9',
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#6C5CE7',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#95A5A6',
  },
  activeTabText: {
    color: '#6C5CE7',
  },
  content: {
    padding: 20,
  },
  infoItem: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#6C5CE7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6C5CE7',
    marginBottom: 5,
  },
  value: {
    fontSize: 14,
    color: '#2D3436',
    fontWeight: '500',
  },
  statCard: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 20,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6C5CE7',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 13,
    color: '#636E72',
    fontWeight: '600',
  },
  buttonContainer: {
    padding: 20,
    paddingBottom: 30,
  },
});
