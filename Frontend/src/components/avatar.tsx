import { Image } from 'expo-image';
import { useId } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { AppText } from '@/components/ui';
import { getInitials } from '@/features/content/data';
import { tones, type Tone } from '@/theme';

/** Soft diagonal gradient fill, used behind initials and on decorative tiles. */
export function GradientFill({ from, to }: { from: string; to: string }) {
  const id = `g${useId().replace(/:/g, '')}`;
  return (
    <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" preserveAspectRatio="none">
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={from} />
          <Stop offset="1" stopColor={to} />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}

interface AvatarProps {
  name: string;
  tone: Tone;
  /** Remote URL or bundled `require()` image. */
  photo?: string | number;
  /** Font size of the initials; the container is sized by `style`. */
  initialsSize?: number;
  style?: StyleProp<ViewStyle>;
}

/** Person photo, or initials on a soft gradient until a photo is supplied. */
export function Avatar({ name, tone, photo, initialsSize = 20, style }: AvatarProps) {
  const palette = tones[tone];
  return (
    <View style={[styles.base, style]} accessibilityLabel={`Photo of ${name}`} accessibilityRole="image">
      {photo ? (
        <Image source={photo} style={StyleSheet.absoluteFill} contentFit="cover" transition={150} />
      ) : (
        <>
          <GradientFill from={palette.from} to={palette.to} />
          <AppText style={{ color: palette.fg, fontSize: initialsSize, lineHeight: initialsSize * 1.2, fontWeight: '800' }}>
            {getInitials(name)}
          </AppText>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
