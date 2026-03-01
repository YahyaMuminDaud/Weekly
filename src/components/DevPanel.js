import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';

export default function DevPanel({ streak, onStreakChange, onWeekWin, onWeekFail, onReset }) {
  return (
    <View style={styles.panel}>
      <Text style={styles.title}>⚡ STREAK TESTING</Text>

      {/* Streak adjuster */}
      <View style={styles.row}>
        <Text style={styles.streakLabel}>
          STREAK: <Text style={styles.streakVal}>{streak}</Text>
        </Text>
        <View style={styles.btnRow}>
          {[
            { label: '−', onPress: () => onStreakChange(Math.max(0, streak - 1)), color: '#ffffffaa' },
            { label: '+', onPress: () => onStreakChange(streak + 1), color: '#ffffffaa' },
            { label: '0', onPress: () => onStreakChange(0), color: '#ff6b3599' },
            { label: '10', onPress: () => onStreakChange(10), color: '#e8c54799' },
          ].map(({ label, onPress, color }) => (
            <TouchableOpacity key={label} onPress={onPress} style={styles.adjBtn}>
              <Text style={[styles.adjBtnText, { color }]}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Simulation buttons */}
      <View style={styles.simRow}>
        <TouchableOpacity onPress={onWeekWin} style={[styles.simBtn, styles.winBtn]}>
          <Text style={[styles.simBtnText, { color: '#2aff87' }]}>✓ WEEK WIN</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onWeekFail} style={[styles.simBtn, styles.failBtn]}>
          <Text style={[styles.simBtnText, { color: '#ff6b35' }]}>✗ WEEK FAIL</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onReset} style={[styles.simBtn, styles.resetBtn]}>
          <Text style={[styles.simBtnText, { color: 'rgba(255,255,255,0.35)' }]}>↺ RESET</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: '#0d0d18',
    borderWidth: 1,
    borderColor: 'rgba(232,197,71,0.2)',
    borderRadius: 16,
    padding: 14,
  },
  title: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 9,
    color: 'rgba(232,197,71,0.65)',
    letterSpacing: 2,
    marginBottom: 12,
  },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  streakLabel: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 10,
    color: 'rgba(255,255,255,0.35)',
    flex: 1,
  },
  streakVal: { color: '#fff' },
  btnRow: { flexDirection: 'row', gap: 6 },
  adjBtn: {
    width: 30, height: 30,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  adjBtnText: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 13,
  },
  simRow: { flexDirection: 'row', gap: 6 },
  simBtn: {
    flex: 1, paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
  },
  winBtn: { backgroundColor: 'rgba(0,204,85,0.1)', borderWidth: 1, borderColor: 'rgba(0,204,85,0.27)' },
  failBtn: { backgroundColor: 'rgba(255,45,0,0.1)', borderWidth: 1, borderColor: 'rgba(255,45,0,0.27)' },
  resetBtn: { backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  simBtnText: {
    fontFamily: 'DMMono_400Regular',
    fontSize: 9,
    letterSpacing: 1,
  },
});
