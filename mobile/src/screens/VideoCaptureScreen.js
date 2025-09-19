import React, { useState, useRef } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Camera } from 'expo-camera';
import { Button, Card, Title, Paragraph, Text } from 'react-native-paper';
import * as FileSystem from 'expo-file-system';
import axios from 'axios';

const API_BASE = 'http://localhost:4000/api';

export default function VideoCaptureScreen({ navigation }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [drill, setDrill] = useState('sprint_30m');
  const cameraRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    getCameraPermission();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const getCameraPermission = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === 'granted');
  };

  const startRecording = async () => {
    if (!cameraRef.current) return;

    try {
      setIsRecording(true);
      setRecordingTime(0);
      
      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

      const video = await cameraRef.current.recordAsync({
        quality: '720p',
        maxDuration: 30,
      });

      if (video) {
        await uploadVideo(video.uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to record video');
    } finally {
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const stopRecording = async () => {
    if (cameraRef.current && isRecording) {
      await cameraRef.current.stopRecording();
    }
  };

  const uploadVideo = async (videoUri) => {
    try {
      // In a real app, you'd upload the actual video file
      // For now, we'll create a mock video record
      const response = await axios.post(`${API_BASE}/videos`, {
        userId: 'mock-user-id', // In real app, get from auth context
        drill,
        storagePath: videoUri,
        durationSec: recordingTime,
        deviceMeta: {
          os: 'ios', // or 'android'
          model: 'iPhone 14', // Get actual device info
        }
      }, {
        headers: {
          'Authorization': `Bearer ${global.authToken}`,
        },
      });

      // Create assessment
      await axios.post(`${API_BASE}/assessments`, {
        userId: 'mock-user-id',
        videoId: response.data._id,
        score: Math.random() * 100, // Mock score
        kpis: {
          accuracy: Math.random(),
          latencyMs: Math.random() * 200,
          cheatScore: Math.random() * 0.1,
        }
      }, {
        headers: {
          'Authorization': `Bearer ${global.authToken}`,
        },
      });

      Alert.alert('Success', 'Assessment completed!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to upload video');
    }
  };

  if (hasPermission === null) {
    return <View style={styles.container}><Text>Requesting camera permission...</Text></View>;
  }
  
  if (hasPermission === false) {
    return <View style={styles.container}><Text>No access to camera</Text></View>;
  }

  return (
    <View style={styles.container}>
      <Camera
        style={styles.camera}
        type={Camera.Constants.Type.back}
        ref={cameraRef}
      >
        <View style={styles.overlay}>
          <Card style={styles.infoCard}>
            <Card.Content>
              <Title>Recording Assessment</Title>
              <Paragraph>Drill: {drill}</Paragraph>
              <Text style={styles.timer}>
                {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
              </Text>
            </Card.Content>
          </Card>
          
          <View style={styles.controls}>
            {!isRecording ? (
              <Button
                mode="contained"
                onPress={startRecording}
                style={styles.recordButton}
                icon="record"
              >
                Start Recording
              </Button>
            ) : (
              <Button
                mode="contained"
                onPress={stopRecording}
                style={styles.stopButton}
                icon="stop"
              >
                Stop Recording
              </Button>
            )}
          </View>
        </View>
      </Camera>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'space-between',
    padding: 20,
  },
  infoCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  timer: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
  },
  controls: {
    alignItems: 'center',
  },
  recordButton: {
    backgroundColor: '#dc2626',
  },
  stopButton: {
    backgroundColor: '#059669',
  },
});




