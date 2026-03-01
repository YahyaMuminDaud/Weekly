import React, { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import Svg, { Path, Ellipse, Defs, LinearGradient, Stop } from 'react-native-svg';

export default function FlameIcon({ size = 48, intensity = 1 }) {
  const flickerAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (intensity <= 0) return;
    const flicker = Animated.loop(
      Animated.sequence([
        Animated.timing(flickerAnim, {
          toValue: 1.04,
          duration: 700,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(flickerAnim, {
          toValue: 0.96,
          duration: 600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(flickerAnim, {
          toValue: 1,
          duration: 700,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    flicker.start();
    return () => flicker.stop();
  }, [intensity]);

  const colors =
    intensity === 0
      ? ['#555', '#333']
      : intensity < 0.4
      ? ['#ff6b35', '#ff9500']
      : intensity < 0.7
      ? ['#ff4500', '#ffab00']
      : ['#ff2d00', '#ff8c00'];

  const scale = 0.6 + intensity * 0.4;
  const gradientId = `flame_${Math.round(intensity * 10)}`;

  return (
    <Animated.View
      style={{
        width: size,
        height: size,
        alignItems: 'center',
        justifyContent: 'center',
        transform: [{ scale: flickerAnim }],
        opacity: intensity === 0 ? 0.4 : 1,
      }}
    >
      <Svg width={size * scale} height={size * scale} viewBox="0 0 48 48" fill="none">
        <Defs>
          <LinearGradient id={gradientId} x1="24" y1="48" x2="24" y2="4" gradientUnits="userSpaceOnUse">
            <Stop offset="0%" stopColor={colors[0]} />
            <Stop offset="100%" stopColor={colors[1]} />
          </LinearGradient>
        </Defs>
        <Path
          d="M24 4C24 4 16 14 16 22C16 26.4 19.6 30 24 30C28.4 30 32 26.4 32 22C32 20 31.2 18.2 30 16.8C30 16.8 28 22 24 22C24 22 20 19 24 12C24 12 28 17 30 16.8C30 16.8 36 8 24 4Z"
          fill={`url(#${gradientId})`}
          opacity={intensity === 0 ? 0.3 : 1}
        />
        <Ellipse
          cx="24"
          cy="38"
          rx="8"
          ry="6"
          fill={intensity === 0 ? '#444' : colors[0]}
          opacity={intensity === 0 ? 0.3 : 0.6}
        />
        <Path
          d="M20 44C20 44 18 38 24 36C30 38 28 44 28 44"
          fill={intensity === 0 ? '#333' : colors[0]}
          opacity={intensity === 0 ? 0.3 : 0.8}
        />
      </Svg>
    </Animated.View>
  );
}
