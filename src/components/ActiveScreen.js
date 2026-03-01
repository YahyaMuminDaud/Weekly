import React, { useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Animated,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import ProgressDots from './ProgressDots';

export default function ActiveScreen({ tasks, currentIndex, completedCount, onComplete }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const cardSlideOut = useRef(new Animated.Value(0)).current;
  const checkScale = useRef(new Animated.Value(0)).current;
  const btnScale = useRef(new Animated.Value(1)).current;
  const [completing, setCompleting] = React.useState(false);

  useEffect(() => {
    // Reset and animate in on task change
    cardSlideOut.setValue(0);
    fadeAnim.setValue(0);
    slideAnim.setValue(30);
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 350, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 120, friction: 12, useNativeDriver: true }),
    ]).start();
  }, [currentIndex]);

  const handleComplete = () => {
    if (completing) return;
    setCompleting(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // Check pop animation
    Animated.spring(checkScale, {
      toValue: 1,
      tension: 200,
      friction: 8,
      useNativeDriver: true,
    }).start();

    // Card slides out
    Animated.timing(cardSlideOut, {
      toValue: -400,
      duration: 500,
      useNativeDriver: true,
    }).start(() => {
      checkScale.setValue(0);
      setCompleting(false);
      onComplete();
    });
  };

  const onBtnPressIn = () => {
    Animated.spring(btnScale, { toValue: 0.97, useNativeDriver: true, speed: 50 }).start();
  };
  const onBtnPressOut = () => {
    Animated.spring(btnScale, { toValue: 1, useNativeDriver: true, speed: 50 }).start();
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* Progress */}
      <View style={styles.progressContainer}>
        <ProgressDots total={tasks.length} current={currentIndex} completed={completedCount} />
        <Text style={styles.progressLabel}>
          TASK {currentIndex + 1} OF {tasks.length}
        </Text>
      </View>

      {/* Card */}
      <View style={styles.cardArea}>
        <Animated.View
          style={[
            styles.card,
            {
              transform: [
                { translateX: cardSlideOut },
                { translateY: slideAnim },
              ],
            },
          ]}
        >
          <View style={styles.cardGlow} />
          <Text style={styles.cardLabel}>CURRENT TASK</Text>
          <Text style={styles.cardTask}>{tasks[currentIndex]}</Text>
          <View style={styles.cardDivider} />

          {completing && (
            <Animated.Text
              style={[styles.checkMark, { transform: [{ scale: checkScale }] }]}
            >
              ✓
            </Animated.Text>
          )}
        </Animated.View>

        {currentIndex < tasks.length - 1 && (
          <Text style={styles.hiddenLabel}>▪ ▪ ▪ NEXT TASK HIDDEN ▪ ▪ ▪</Text>
        )}
      </View>

      {/* Complete Button */}
      <Animated.View style={{ transform: [{ scale: btnScale }] }}>
        <TouchableOpacity
          onPress={handleComplete}
          onPressIn={onBtnPressIn}
          onPressOut={onBtnPressOut}
          activeOpacity={1}
          disabled={completing}
        >
          <LinearGradient
            colors={['#2aff87', '#00cc55']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.completeBtn}
          >
            <Text style={styles.completeBtnText}>I DID THIS  ✓</Text>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  progressContainer: { alignItems: 'center', marginBottom: 32, gap: 10 },
  progressLabel: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 10,
    color: 'rgba(255,255,255,0.2)',
    letterSpacing: 2,
  },
  cardArea: { flex: 1, justifyContent: 'center' },
  card: {
    backgroundColor: '#1a1a2e',
    borderRadius: 24,
    padding: 32,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.07)',
    overflow: 'hidden',
    position: 'relative',
  },
  cardGlow: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 120,
    height: 120,
    backgroundColor: 'rgba(232,197,71,0.07)',
    borderRadius: 60,
  },
  cardLabel: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 9,
    letterSpacing: 3,
    color: 'rgba(232,197,71,0.55)',
    marginBottom: 16,
  },
  cardTask: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 28,
    color: '#fff',
    lineHeight: 36,
    letterSpacing: -0.3,
  },
  cardDivider: {
    width: 40,
    height: 2,
    backgroundColor: '#e8c547',
    marginTop: 20,
    borderRadius: 2,
    opacity: 0.6,
  },
  checkMark: {
    position: 'absolute',
    top: 16,
    right: 20,
    fontSize: 40,
    color: '#2aff87',
  },
  hiddenLabel: {
    textAlign: 'center',
    fontFamily: 'DMMono_400Regular',
    fontSize: 10,
    color: 'rgba(255,255,255,0.1)',
    letterSpacing: 2,
    marginTop: 12,
  },
  completeBtn: {
    borderRadius: 20,
    paddingVertical: 20,
    alignItems: 'center',
    marginTop: 32,
  },
  completeBtnText: {
    fontFamily: 'DMMono_500Medium',
    fontSize: 14,
    color: '#0a2a15',
    letterSpacing: 2,
  },
});
