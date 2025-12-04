import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [location, setLocation] = useState(true);
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⚙️ Settings</Text>
        <Text style={styles.subtitle}>Customize your experience</Text>
      </View>

      <View style={styles.content}>
        {/* Notifications Section */}
        <TouchableOpacity
          style={styles.sectionHeader}
          onPress={() => toggleSection('notifications')}
        >
          <View style={styles.sectionTitleContainer}>
            <Text style={styles.sectionIcon}>🔔</Text>
            <Text style={styles.sectionTitle}>Notifications</Text>
          </View>
          <Text style={styles.expandIcon}>{expandedSection === 'notifications' ? '▼' : '▶'}</Text>
        </TouchableOpacity>

        {expandedSection === 'notifications' && (
          <View style={styles.sectionContent}>
            <View style={styles.settingItem}>
              <View>
                <Text style={styles.settingLabel}>Push Notifications</Text>
                <Text style={styles.settingDescription}>Receive push notifications</Text>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#767577', true: '#81C784' }}
                thumbColor={notifications ? '#4CAF50' : '#f4f3f4'}
              />
            </View>
          </View>
        )}

        {/* Display Section */}
        <TouchableOpacity
          style={styles.sectionHeader}
          onPress={() => toggleSection('display')}
        >
          <View style={styles.sectionTitleContainer}>
            <Text style={styles.sectionIcon}>🌓</Text>
            <Text style={styles.sectionTitle}>Display</Text>
          </View>
          <Text style={styles.expandIcon}>{expandedSection === 'display' ? '▼' : '▶'}</Text>
        </TouchableOpacity>

        {expandedSection === 'display' && (
          <View style={styles.sectionContent}>
            <View style={styles.settingItem}>
              <View>
                <Text style={styles.settingLabel}>Dark Mode</Text>
                <Text style={styles.settingDescription}>Enable dark theme</Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: '#767577', true: '#81C784' }}
                thumbColor={darkMode ? '#4CAF50' : '#f4f3f4'}
              />
            </View>
          </View>
        )}

        {/* Privacy Section */}
        <TouchableOpacity
          style={styles.sectionHeader}
          onPress={() => toggleSection('privacy')}
        >
          <View style={styles.sectionTitleContainer}>
            <Text style={styles.sectionIcon}>🔒</Text>
            <Text style={styles.sectionTitle}>Privacy</Text>
          </View>
          <Text style={styles.expandIcon}>{expandedSection === 'privacy' ? '▼' : '▶'}</Text>
        </TouchableOpacity>

        {expandedSection === 'privacy' && (
          <View style={styles.sectionContent}>
            <View style={styles.settingItem}>
              <View>
                <Text style={styles.settingLabel}>Location Services</Text>
                <Text style={styles.settingDescription}>Allow location access</Text>
              </View>
              <Switch
                value={location}
                onValueChange={setLocation}
                trackColor={{ false: '#767577', true: '#81C784' }}
                thumbColor={location ? '#4CAF50' : '#f4f3f4'}
              />
            </View>
          </View>
        )}

        {/* About Section */}
        <TouchableOpacity
          style={styles.sectionHeader}
          onPress={() => toggleSection('about')}
        >
          <View style={styles.sectionTitleContainer}>
            <Text style={styles.sectionIcon}>ℹ️</Text>
            <Text style={styles.sectionTitle}>About</Text>
          </View>
          <Text style={styles.expandIcon}>{expandedSection === 'about' ? '▼' : '▶'}</Text>
        </TouchableOpacity>

        {expandedSection === 'about' && (
          <View style={styles.sectionContent}>
            <View style={styles.aboutItem}>
              <Text style={styles.aboutLabel}>App Version</Text>
              <Text style={styles.aboutValue}>1.0.0</Text>
            </View>
            <View style={styles.aboutItem}>
              <Text style={styles.aboutLabel}>Build</Text>
              <Text style={styles.aboutValue}>Build 2024.001</Text>
            </View>
            <View style={styles.aboutItem}>
              <Text style={styles.aboutLabel}>Developer</Text>
              <Text style={styles.aboutValue}>Your Name</Text>
            </View>
          </View>
        )}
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
    backgroundColor: '#00B894',
    paddingTop: 30,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#FFF',
    opacity: 0.9,
  },
  content: {
    padding: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#00B894',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  sectionIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3436',
  },
  expandIcon: {
    fontSize: 12,
    color: '#00B894',
    fontWeight: '700',
  },
  sectionContent: {
    backgroundColor: '#FFF',
    marginBottom: 10,
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginTop: -5,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ECEFF1',
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 3,
  },
  settingDescription: {
    fontSize: 12,
    color: '#95A5A6',
  },
  aboutItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ECEFF1',
  },
  aboutLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3436',
  },
  aboutValue: {
    fontSize: 14,
    color: '#00B894',
    fontWeight: '500',
  },
});
