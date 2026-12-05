import { useId } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Circle, Defs, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { tones, type Tone } from '@/theme';

const SKIES: Record<Tone, [string, string]> = {
  sand: ['#F3C9A3', '#C9D3EE'],
  blue: ['#8FA8E6', '#DCE6FA'],
  teal: ['#8DBACB', '#E3F0F4'],
  lilac: ['#B8A9E6', '#ECE8F8'],
  mint: ['#9ED2B3', '#E6F4EC'],
  peach: ['#F2B996', '#FBE9DD'],
};

function useGradientId(prefix: string) {
  return `${prefix}${useId().replace(/:/g, '')}`;
}

/**
 * Stylised institute building against a sky, used for banners and the mission header.
 * `shade` darkens the lower part so white text on top stays readable.
 */
export function CampusIllustration({ tone = 'blue', shade = true }: { tone?: Tone; shade?: boolean }) {
  const sky = useGradientId('sky');
  const fade = useGradientId('fade');
  const [top, bottom] = SKIES[tone];
  const windows = [];
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 6; col += 1) {
      if (col === 2 || col === 3) continue;
      windows.push(<Rect key={`${row}-${col}`} x={118 + col * 22} y={88 + row * 28} width={12} height={16} rx={1} />);
    }
  }

  return (
    <Svg style={StyleSheet.absoluteFill} viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={top} />
          <Stop offset="1" stopColor={bottom} />
        </LinearGradient>
        <LinearGradient id={fade} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0.35" stopColor="#0B1F4D" stopOpacity={0} />
          <Stop offset="1" stopColor="#0B1F4D" stopOpacity={0.75} />
        </LinearGradient>
      </Defs>
      <Rect width={360} height={200} fill={`url(#${sky})`} />
      <Circle cx={286} cy={62} r={22} fill="#FCE7C8" opacity={0.9} />
      <G fill="#E9EEF8">
        <Path d="M96 70 L180 36 L264 70 Z" />
        <Rect x={102} y={70} width={156} height={100} />
      </G>
      <Rect x={150} y={44} width={60} height={20} fill="#DCE4F5" />
      <G fill="#3D5BA9" opacity={0.85}>
        {windows}
        <Rect x={166} y={120} width={28} height={50} rx={2} />
      </G>
      <Circle cx={36} cy={196} r={44} fill="#244A5A" />
      <Circle cx={334} cy={200} r={38} fill="#244A5A" />
      <Rect y={168} width={360} height={32} fill="#1E3A8A" opacity={0.35} />
      {shade ? <Rect width={360} height={200} fill={`url(#${fade})`} /> : null}
    </Svg>
  );
}

/** Classroom-style header art for training cards: a projected slide and a row of heads. */
export function TrainingArt({ tone }: { tone: Tone }) {
  const bg = useGradientId('tr');
  const palette = tones[tone];
  return (
    <Svg style={StyleSheet.absoluteFill} viewBox="0 0 360 120" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={palette.solid} />
          <Stop offset="1" stopColor={palette.solidDeep} />
        </LinearGradient>
      </Defs>
      <Rect width={360} height={120} fill={`url(#${bg})`} />
      <Circle cx={330} cy={10} r={60} fill="#FFFFFF" opacity={0.08} />
      <Circle cx={20} cy={120} r={48} fill="#FFFFFF" opacity={0.08} />
      <Rect x={140} y={28} width={104} height={58} rx={4} fill="#FFFFFF" opacity={0.18} />
      <G fill="#FFFFFF" opacity={0.55}>
        <Rect x={152} y={38} width={56} height={5} rx={2.5} />
        <Rect x={152} y={50} width={80} height={5} rx={2.5} />
        <Rect x={152} y={62} width={64} height={5} rx={2.5} />
      </G>
      <G fill="#0B1F4D" opacity={0.45}>
        {[100, 128, 156, 184, 212, 240].map((x) => (
          <Circle key={x} cx={x + 6} cy={110} r={12} />
        ))}
      </G>
    </Svg>
  );
}
