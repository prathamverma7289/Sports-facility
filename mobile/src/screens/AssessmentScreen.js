import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Title, Paragraph, List, Chip, Button } from 'react-native-paper';
import axios from 'axios';

const API_BASE = 'http://localhost:4000/api';

export default function AssessmentScreen({ navigation }) {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssessments();
  }, []);

  const fetchAssessments = async () => {
    try {
      const response = await axios.get(`${API_BASE}/assessments`, {
        headers: {
          'Authorization': `Bearer ${global.authToken}`,
        },
      });
      setAssessments(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load assessments');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#059669';
    if (score >= 60) return '#d97706';
    return '#dc2626';
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.headerCard}>
        <Card.Content>
          <Title>Your Assessments</Title>
          <Paragraph>Track your sports performance over time</Paragraph>
        </Card.Content>
      </Card>

      {assessments.map((assessment, index) => (
        <Card key={assessment._id || index} style={styles.assessmentCard}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <Title>Assessment #{assessments.length - index}</Title>
              <Chip 
                style={[styles.scoreChip, { backgroundColor: getScoreColor(assessment.score) }]}
                textStyle={{ color: 'white' }}
              >
                {assessment.score.toFixed(1)}
              </Chip>
            </View>
            
            <List.Item
              title="Accuracy"
              description={`${(assessment.kpis?.accuracy * 100 || 0).toFixed(1)}%`}
              left={() => <List.Icon icon="target" />}
            />
            
            <List.Item
              title="Latency"
              description={`${assessment.kpis?.latencyMs || 0}ms`}
              left={() => <List.Icon icon="clock" />}
            />
            
            <List.Item
              title="Date"
              description={new Date(assessment.createdAt).toLocaleDateString()}
              left={() => <List.Icon icon="calendar" />}
            />
          </Card.Content>
        </Card>
      ))}

      <Card style={styles.actionCard}>
        <Card.Content>
          <Button
            mode="contained"
            onPress={() => navigation.navigate('VideoCapture')}
            style={styles.newAssessmentButton}
            icon="plus"
          >
            New Assessment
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
  headerCard: {
    margin: 16,
    elevation: 2,
  },
  assessmentCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  actionCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreChip: {
    minWidth: 60,
  },
  newAssessmentButton: {
    marginTop: 8,
  },
});




