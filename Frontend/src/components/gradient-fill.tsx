import { useId } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

interface GradientFillProps {
  colors: readonly [string, string];
  /** Gradient direction: top-left → bottom-right by default. */
  vertical?: boolean;
}

/** Absolute-fill linear gradient; place it as the first child of a view with `overflow: 'hidden'`. */
export function GradientFill({ colors: [from, to], vertical = false }: GradientFillProps) {
  const id = `grad${useId().replace(/:/g, '')}`;
  return (
    <Svg style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2={vertical ? '0' : '1'} y2="1">
          <Stop offset="0" stopColor={from} />
          <Stop offset="1" stopColor={to} />
        </LinearGradient>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}
