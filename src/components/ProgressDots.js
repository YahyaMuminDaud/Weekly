import React, { useRef, useEffect } from 'react';
import { View, Animated } from 'react-native';

function Dot({ isDone, isCurrent, index }) {
  const widthAnim = useRef(new Animated.Value(isCurrent ? 28 : 8)).current;

  useEffect(() => {
    Animated.spring(widthAnim, {
      toValue: isCurrent ? 28 : 8,
      useNativeDriver: false,
      tension: 200,
      friction: 15,
    }).start();
  }, [isCurrent]);

  return (
    <Animated.View
      style={{
        width: widthAnim,
        height: 8,
        borderRadius: 4,
        backgroundColor: isDone ? '#e8c547' : isCurrent ? '#fff' : 'rgba(255,255,255,0.13)',
        marginHorizontal: 3,
      }}
    />
  );
}

export default function ProgressDots({ total, current, completed }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', maxWidth: 240 }}>
      {Array.from({ length: total }).map((_, i) => (
        <Dot
          key={i}
          index={i}
          isDone={i < completed}
          isCurrent={i === current}
        />
      ))}
    </View>
  );
}
