import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🏠 Home</Text>
        <Text style={styles.subtitle}>Welcome to your Application</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Access</Text>
          <Text style={styles.cardDescription}>Navigate to your profile or settings</Text>
        </View>

        <View style={styles.buttonContainer}>
          <View style={styles.buttonWrapper}>
            <Button
              title="👤 Profile"
              color="#6C5CE7"
              onPress={() => navigation.navigate('Profile')}
            />
          </View>

          <View style={styles.buttonWrapper}>
            <Button
              title="⚙️ Settings"
              color="#00B894"
              onPress={() => navigation.navigate('Settings')}
            />
          </View>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>This is your home screen - the central hub of the app</Text>
        </View>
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
    backgroundColor: '#FF7675',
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
    padding: 20,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 5,
  },
  cardDescription: {
    fontSize: 13,
    color: '#636E72',
  },
  buttonContainer: {
    marginBottom: 20,
  },
  buttonWrapper: {
    marginBottom: 10,
    borderRadius: 8,
    overflow: 'hidden',
  },
  infoBox: {
    backgroundColor: '#FFEAA7',
    borderLeftWidth: 4,
    borderLeftColor: '#FDCB6E',
    padding: 12,
    borderRadius: 5,
    marginTop: 10,
  },
  infoText: {
    fontSize: 13,
    color: '#2D3436',
    fontWeight: '500',
  },
});
