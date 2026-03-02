import React, { useRef, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, StyleSheet, Animated, Alert,
} from 'react-native';
import * as Haptics from 'expo-haptics';

export default function SetupScreen({ onLock }) {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const inputRef = useRef(null);
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  const shake = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 6, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -6, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
    ]).start();
  };

  const addTask = () => {
    const trimmed = input.trim();
    if (!trimmed) { shake(); return; }
    if (tasks.length >= 7) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTasks(prev => [...prev, trimmed]);
    setInput('');
    inputRef.current?.focus();
  };

  const removeTask = (index) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTasks(prev => prev.filter((_, i) => i !== index));
  };

  const handleLock = () => {
    if (tasks.length === 0) { shake(); return; }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    onLock(tasks);
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>

      {/* Top: centered title + input */}
      <View style={styles.centerBlock}>
        <View style={styles.header}>
          <Text style={styles.title}>Set your{'\n'}week's tasks.</Text>
          <Text style={styles.subtitle}>
            Once locked, tasks reveal one by one.{'\n'}No skipping. No peeking. Only doing.
          </Text>
        </View>

        {/* Input */}
        <Animated.View style={[styles.inputRow, { transform: [{ translateX: shakeAnim }] }]}>
        <TextInput
          ref={inputRef}
          style={styles.input}
          value={input}
          onChangeText={setInput}
          onSubmitEditing={addTask}
          placeholder={tasks.length === 0 ? 'Add a task...' : 'Add another...'}
          placeholderTextColor="rgba(255,255,255,0.25)"
          returnKeyType="done"
          maxLength={60}
          autoCorrect={false}
        />
        <TouchableOpacity
          onPress={addTask}
          disabled={tasks.length >= 7}
          style={[styles.addBtn, tasks.length >= 7 && styles.addBtnDisabled]}
        >
          <Text style={[styles.addBtnText, tasks.length >= 7 && styles.addBtnTextDisabled]}>+</Text>
        </TouchableOpacity>
      </Animated.View>
      </View>{/* end centerBlock */}

      {/* Task list */}
      <View style={styles.listContainer}>
        {tasks.length === 0 ? (
          <Text style={styles.emptyText}>NO TASKS YET</Text>
        ) : (
          tasks.map((task, i) => (
            <View key={i} style={styles.taskRow}>
              <Text style={styles.taskNum}>{i + 1}</Text>
              <Text style={styles.taskText} numberOfLines={1}>{task}</Text>
              <TouchableOpacity onPress={() => removeTask(i)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Text style={styles.removeBtn}>×</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>

      {tasks.length > 0 && (
        <Text style={styles.counter}>{tasks.length}/7 TASKS · {7 - tasks.length} REMAINING</Text>
      )}

      {/* Lock button */}
      {!showConfirm ? (
        <TouchableOpacity
          onPress={() => tasks.length > 0 ? setShowConfirm(true) : shake()}
          style={[styles.lockBtn, tasks.length === 0 && styles.lockBtnDisabled]}
          activeOpacity={0.85}
        >
          <Text style={[styles.lockBtnText, tasks.length === 0 && styles.lockBtnTextDisabled]}>
            LOCK & BEGIN
          </Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.confirmContainer}>
          <Text style={styles.confirmWarning}>
            ⚠ YOU CANNOT EDIT OR VIEW{'\n'}YOUR TASKS AFTER THIS.
          </Text>
          <View style={styles.confirmRow}>
            <TouchableOpacity
              onPress={() => setShowConfirm(false)}
              style={styles.cancelBtn}
            >
              <Text style={styles.cancelBtnText}>CANCEL</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleLock}
              style={styles.confirmBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.confirmBtnText}>LOCK IT IN</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { marginBottom: 24, alignItems: 'center' },
  centerBlock: {
    justifyContent: 'center',
    alignItems: 'stretch',
    paddingTop: 40,
    marginBottom: 24,
  },
  title: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 32,
    color: '#fff',
    lineHeight: 38,
    letterSpacing: -0.5,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 11,
    color: 'rgba(255,255,255,0.27)',
    letterSpacing: 0.5,
    lineHeight: 18,
    textAlign: 'center',
  },
  inputRow: { flexDirection: 'row', gap: 8, marginBottom: 16, marginTop: 8 },
  input: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
    color: '#fff',
    fontFamily: 'DMMono_400Regular',
    fontSize: 13,
  },
  addBtn: {
    width: 46, height: 46,
    borderRadius: 14,
    backgroundColor: '#e8c547',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnDisabled: { backgroundColor: 'rgba(255,255,255,0.05)' },
  addBtnText: { fontSize: 24, color: '#0a0a0f', lineHeight: 28 },
  addBtnTextDisabled: { color: 'rgba(255,255,255,0.15)' },
  listContainer: { flex: 1, marginBottom: 8 },
  emptyText: {
    textAlign: 'center',
    fontFamily: 'DMMono_400Regular',
    fontSize: 11,
    color: 'rgba(255,255,255,0.13)',
    letterSpacing: 2,
    marginTop: 32,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 8,
    gap: 10,
  },
  taskNum: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 10,
    color: 'rgba(232,197,71,0.55)',
    minWidth: 14,
  },
  taskText: {
    flex: 1,
    fontFamily: 'DMMono_400Regular',
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
  },
  removeBtn: { fontSize: 20, color: 'rgba(255,255,255,0.2)', lineHeight: 22 },
  counter: {
    textAlign: 'center',
    fontFamily: 'DMMono_400Regular',
    fontSize: 10,
    color: 'rgba(255,255,255,0.2)',
    letterSpacing: 1,
    marginBottom: 14,
  },
  lockBtn: {
    backgroundColor: '#e8c547',
    borderRadius: 18,
    paddingVertical: 17,
    alignItems: 'center',
  },
  lockBtnDisabled: { backgroundColor: 'rgba(255,255,255,0.05)' },
  lockBtnText: {
    fontFamily: 'DMMono_500Medium',
    fontSize: 13,
    color: '#0a0a0f',
    letterSpacing: 2,
  },
  lockBtnTextDisabled: { color: 'rgba(255,255,255,0.15)' },
  confirmContainer: {},
  confirmWarning: {
    textAlign: 'center',
    fontFamily: 'DMMono_400Regular',
    fontSize: 11,
    color: 'rgba(255,107,53,0.65)',
    letterSpacing: 1,
    marginBottom: 12,
    lineHeight: 18,
  },
  confirmRow: { flexDirection: 'row', gap: 8 },
  cancelBtn: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  cancelBtnText: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
  },
  confirmBtn: {
    flex: 2,
    backgroundColor: '#ff2d00',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  confirmBtnText: {
    fontFamily: 'DMMono_500Medium',
    fontSize: 12,
    color: '#fff',
    letterSpacing: 1,
  },
});