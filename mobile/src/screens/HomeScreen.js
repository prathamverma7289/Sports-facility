import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, List, Chip } from 'react-native-paper';
import axios from 'axios';

const API_BASE = 'http://localhost:4000/api';

export default function HomeScreen({ navigation }) {
  const [stats, setStats] = useState(null);
  const [recentAssessments, setRecentAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, assessmentsRes] = await Promise.all([
        axios.get(`${API_BASE}/analytics/stats`),
        axios.get(`${API_BASE}/assessments`),
      ]);
      
      setStats(statsRes.data);
      setRecentAssessments(assessmentsRes.data.slice(0, 5));
    } catch (error) {
      Alert.alert('Error', 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const startAssessment = () => {
    navigation.navigate('VideoCapture');
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.welcomeCard}>
        <Card.Content>
          <Title>Welcome to KRIDA AI</Title>
          <Paragraph>Record your sports performance and get AI-powered assessments</Paragraph>
        </Card.Content>
      </Card>

      <Card style={styles.actionCard}>
        <Card.Content>
          <Title>Quick Actions</Title>
          <Button
            mode="contained"
            onPress={startAssessment}
            style={styles.primaryButton}
            icon="camera"
          >
            Start New Assessment
          </Button>
        </Card.Content>
      </Card>

      {stats && (
        <Card style={styles.statsCard}>
          <Card.Content>
            <Title>Your Stats</Title>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Paragraph style={styles.statNumber}>{stats.totalAssessments}</Paragraph>
                <Paragraph style={styles.statLabel}>Assessments</Paragraph>
              </View>
              <View style={styles.statItem}>
                <Paragraph style={styles.statNumber}>{stats.avgScore?.toFixed(1) || 'N/A'}</Paragraph>
                <Paragraph style={styles.statLabel}>Avg Score</Paragraph>
              </View>
            </View>
          </Card.Content>
        </Card>
      )}

      <Card style={styles.recentCard}>
        <Card.Content>
          <Title>Recent Assessments</Title>
          {recentAssessments.map((assessment, index) => (
            <List.Item
              key={assessment._id || index}
              title={`Score: ${assessment.score}`}
              description={`${new Date(assessment.createdAt).toLocaleDateString()}`}
              left={() => <Chip mode="outlined">{assessment.score}</Chip>}
            />
          ))}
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
  welcomeCard: {
    margin: 16,
    elevation: 2,
  },
  actionCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  statsCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  recentCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  primaryButton: {
    marginTop: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  statLabel: {
    color: '#6b7280',
  },
});




