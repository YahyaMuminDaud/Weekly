import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import FlameIcon from './FlameIcon';
import { getFlameIntensity } from '../utils/constants';

export default function CompleteScreen({ streak, taskCount, completionMessage }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const flameScale = useRef(new Animated.Value(0.5)).current;

  const intensity = Math.min(1, getFlameIntensity(streak) + 0.1);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 80, friction: 10, useNativeDriver: true }),
      Animated.spring(flameScale, { toValue: 1, tension: 60, friction: 8, delay: 200, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.container,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      <Animated.View style={{ transform: [{ scale: flameScale }], marginBottom: 16 }}>
        <FlameIcon size={90} intensity={intensity} />
      </Animated.View>

      <Text style={styles.title}>Week{'\n'}Complete.</Text>

      <Text style={styles.meta}>
        {taskCount} TASKS · {streak} WEEK STREAK
      </Text>

      <View style={styles.messageCard}>
        <Text style={styles.message}>{completionMessage}</Text>
      </View>

      <Text style={styles.nextWeek}>NEW WEEK UNLOCKS SUNDAY</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'PlayfairDisplay_900Black',
    fontSize: 38,
    color: '#fff',
    lineHeight: 44,
    textAlign: 'center',
    letterSpacing: -0.5,
    marginBottom: 12,
  },
  meta: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 11,
    color: 'rgba(255,255,255,0.27)',
    letterSpacing: 2,
    marginBottom: 32,
  },
  messageCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 18,
    paddingVertical: 22,
    paddingHorizontal: 28,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    marginBottom: 36,
    maxWidth: 300,
  },
  message: {
    fontFamily: 'PlayfairDisplay_400Regular',
    fontSize: 15,
    color: 'rgba(255,255,255,0.45)',
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
  },
  nextWeek: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 10,
    color: 'rgba(255,255,255,0.13)',
    letterSpacing: 2,
  },
});
