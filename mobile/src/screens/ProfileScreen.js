import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Title, Paragraph, List, Button, Avatar } from 'react-native-paper';
import axios from 'axios';

const API_BASE = 'http://localhost:4000/api';

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      // In a real app, you'd get user info from auth context
      const [statsRes] = await Promise.all([
        axios.get(`${API_BASE}/analytics/stats`),
      ]);
      
      setStats(statsRes.data);
      setUser({
        name: 'John Doe',
        email: 'john@example.com',
        role: 'athlete',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => {
            global.authToken = null;
            navigation.replace('Login');
          }
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.profileCard}>
        <Card.Content style={styles.profileContent}>
          <Avatar.Text 
            size={80} 
            label={user?.name?.charAt(0) || 'U'} 
            style={styles.avatar}
          />
          <Title style={styles.name}>{user?.name || 'Loading...'}</Title>
          <Paragraph style={styles.email}>{user?.email}</Paragraph>
          <Paragraph style={styles.role}>
            {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
          </Paragraph>
        </Card.Content>
      </Card>

      {stats && (
        <Card style={styles.statsCard}>
          <Card.Content>
            <Title>Performance Stats</Title>
            <List.Item
              title="Total Assessments"
              description={stats.totalAssessments.toString()}
              left={() => <List.Icon icon="chart-line" />}
            />
            <List.Item
              title="Average Score"
              description={stats.avgScore?.toFixed(1) || 'N/A'}
              left={() => <List.Icon icon="star" />}
            />
            <List.Item
              title="Videos Uploaded"
              description={stats.totalVideos.toString()}
              left={() => <List.Icon icon="video" />}
            />
          </Card.Content>
        </Card>
      )}

      <Card style={styles.settingsCard}>
        <Card.Content>
          <Title>Settings</Title>
          <List.Item
            title="Account Settings"
            description="Manage your account"
            left={() => <List.Icon icon="account-cog" />}
            onPress={() => Alert.alert('Coming Soon', 'Account settings will be available soon')}
          />
          <List.Item
            title="Privacy"
            description="Privacy and data settings"
            left={() => <List.Icon icon="shield-account" />}
            onPress={() => Alert.alert('Coming Soon', 'Privacy settings will be available soon')}
          />
          <List.Item
            title="Help & Support"
            description="Get help and support"
            left={() => <List.Icon icon="help-circle" />}
            onPress={() => Alert.alert('Coming Soon', 'Help center will be available soon')}
          />
        </Card.Content>
      </Card>

      <Card style={styles.logoutCard}>
        <Card.Content>
          <Button
            mode="outlined"
            onPress={handleLogout}
            style={styles.logoutButton}
            icon="logout"
          >
            Logout
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  profileCard: {
    margin: 16,
    elevation: 2,
  },
  profileContent: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  avatar: {
    backgroundColor: '#2563eb',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    color: '#6b7280',
    marginBottom: 4,
  },
  role: {
    color: '#2563eb',
    fontWeight: '500',
  },
  statsCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  settingsCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  logoutCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  logoutButton: {
    borderColor: '#dc2626',
  },
});




