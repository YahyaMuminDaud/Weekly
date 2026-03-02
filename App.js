import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet,
  Platform, StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFonts } from 'expo-font';
import {
  PlayfairDisplay_400Regular,
  PlayfairDisplay_700Bold,
  PlayfairDisplay_900Black,
} from '@expo-google-fonts/playfair-display';
import {
  DMMono_400Regular,
  DMMono_500Medium,
} from '@expo-google-fonts/dm-mono';

import {
  DEFAULT_STATE,
  STORAGE_KEY,
  getCompletionMessage,
  getWeekStart,
  getFlameIntensity,
} from './src/utils/constants';
import FlameIcon from './src/components/FlameIcon';
import SetupScreen from './src/components/SetupScreen';
import ActiveScreen from './src/components/ActiveScreen';
import CompleteScreen from './src/components/CompleteScreen';

export default function App() {
  const [state, setState] = useState({ ...DEFAULT_STATE, weekStart: getWeekStart() });
  const [loaded, setLoaded] = useState(false);

  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular,
    PlayfairDisplay_700Bold,
    PlayfairDisplay_900Black,
    DMMono_400Regular,
    DMMono_500Medium,
  });

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw);
          const currentWeekStart = getWeekStart();
          if (saved.weekStart && saved.weekStart < currentWeekStart) {
            const wasComplete = saved.phase === 'complete';
            setState({
              ...DEFAULT_STATE,
              weekStart: currentWeekStart,
              streak: wasComplete ? saved.streak : 0,
            });
          } else {
            setState(saved);
          }
        }
      } catch (e) {
        console.warn('Failed to load state:', e);
      }
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state, loaded]);

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const today = new Date();
  const dateLabel = `${days[today.getDay()].toUpperCase()}, ${months[today.getMonth()]} ${today.getDate()}`;
  const flameIntensity = getFlameIntensity(state.streak);

  const handleLock = useCallback((tasks) => {
    setState(prev => ({
      ...prev,
      phase: 'active',
      tasks,
      currentIndex: 0,
      completedCount: 0,
    }));
  }, []);

  const handleComplete = useCallback(() => {
    setState(prev => {
      const next = prev.currentIndex + 1;
      const isComplete = next >= prev.tasks.length;
      const newStreak = isComplete ? prev.streak + 1 : prev.streak;
      return {
        ...prev,
        currentIndex: isComplete ? prev.currentIndex : next,
        completedCount: prev.completedCount + 1,
        phase: isComplete ? 'complete' : 'active',
        streak: newStreak,
        completionMessage: isComplete
          ? getCompletionMessage(newStreak)
          : prev.completionMessage,
      };
    });
  }, []);

  if (!fontsLoaded || !loaded) {
    return (
      <View style={styles.splash}>
        <Text style={styles.splashText}>weekly.</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0f" />
      <View style={styles.safeArea}>
        <View style={styles.header}>
          <View>
            <Text style={styles.wordmark}>weekly.</Text>
            <Text style={styles.dateLabel}>{dateLabel}</Text>
          </View>
          <View style={styles.streakContainer}>
            {state.streak > 0 && (
              <Text style={[
                styles.streakNum,
                state.streak > 3 && { color: '#ff6b35' },
              ]}>
                {state.streak}
              </Text>
            )}
            <FlameIcon size={36} intensity={flameIntensity} />
          </View>
        </View>

        <View style={styles.content}>
          {state.phase === 'setup' && (
            <SetupScreen onLock={handleLock} />
          )}
          {state.phase === 'active' && (
            <ActiveScreen
              tasks={state.tasks}
              currentIndex={state.currentIndex}
              completedCount={state.completedCount}
              onComplete={handleComplete}
            />
          )}
          {state.phase === 'complete' && (
            <CompleteScreen
              streak={state.streak}
              taskCount={state.tasks.length}
              completionMessage={state.completionMessage || getCompletionMessage(state.streak)}
            />
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 24 : 44,
  },
  splash: {
    flex: 1,
    backgroundColor: '#0a0a0f',
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashText: {
    fontSize: 32,
    color: '#fff',
    fontStyle: 'italic',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? 16 : 14,
    paddingBottom: 12,
  },
  wordmark: {
    fontFamily: 'PlayfairDisplay_900Black',
    fontSize: 22,
    color: '#fff',
    letterSpacing: -0.5,
    lineHeight: 26,
  },
  dateLabel: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 10,
    color: 'rgba(255,255,255,0.27)',
    letterSpacing: 2,
    marginTop: 2,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  streakNum: {
    fontFamily: 'DMMono_500Medium',
    fontSize: 18,
    color: 'rgba(255,255,255,0.55)',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
});