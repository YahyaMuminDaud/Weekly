import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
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
import DevPanel from './src/components/DevPanel';

export default function App() {
  const [state, setState] = useState({ ...DEFAULT_STATE, weekStart: getWeekStart() });
  const [devOpen, setDevOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular,
    PlayfairDisplay_700Bold,
    PlayfairDisplay_900Black,
    DMMono_400Regular,
    DMMono_500Medium,
  });

  // Load persisted state
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw);
          const currentWeekStart = getWeekStart();
          // Check if week has rolled over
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

  // Persist state on every change
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state, loaded]);

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  const weekDay = today.getDay();
  const weekNum = Math.ceil(today.getDate() / 7);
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

  // Dev helpers
  const simulateWeekWin = () => {
    const newStreak = state.streak + 1;
    setState({
      ...DEFAULT_STATE,
      weekStart: getWeekStart(),
      streak: newStreak,
      phase: 'complete',
      tasks: ['Sample task'],
      completionMessage: getCompletionMessage(newStreak),
    });
  };

  const simulateWeekFail = () => {
    setState({ ...DEFAULT_STATE, weekStart: getWeekStart(), streak: 0 });
  };

  const resetApp = () => {
    setState(prev => ({ ...DEFAULT_STATE, weekStart: getWeekStart(), streak: prev.streak }));
  };

  const setStreakManual = (n) => {
    setState(prev => ({ ...prev, streak: Math.max(0, n) }));
  };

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
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.wordmark}>weekly.</Text>
            <Text style={styles.dateLabel}>
              {days[weekDay].toUpperCase()} · WK {weekNum}
            </Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity
              onPress={() => setDevOpen(o => !o)}
              style={[styles.devBtn, devOpen && styles.devBtnActive]}
            >
              <Text style={[styles.devBtnText, devOpen && styles.devBtnTextActive]}>DEV</Text>
            </TouchableOpacity>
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
        </View>

        {/* Main content */}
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

        {/* Dev panel */}
        {devOpen && (
          <DevPanel
            streak={state.streak}
            onStreakChange={setStreakManual}
            onWeekWin={simulateWeekWin}
            onWeekFail={simulateWeekFail}
            onReset={resetApp}
          />
        )}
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
    paddingTop: Platform.OS === 'android' ? 8 : 4,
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  devBtn: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 4,
  },
  devBtnActive: {
    backgroundColor: 'rgba(232,197,71,0.13)',
    borderColor: 'rgba(232,197,71,0.4)',
  },
  devBtnText: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 8,
    color: 'rgba(255,255,255,0.27)',
    letterSpacing: 1,
  },
  devBtnTextActive: { color: '#e8c547' },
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
