import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';

import { useAppColor } from '@/feature/shared/utils/styles/appColor';
import { PrimaryButton } from '@/feature/shared/widgets/PrimaryButton';

import { SampleHeading, SampleLayout } from '../SampleLayout';

const SIZE = 240;
const CENTER = SIZE / 2;

/** Point on a circle, angle in degrees (0 = top, clockwise). */
function polar(radius: number, degrees: number) {
  const radians = ((degrees - 90) * Math.PI) / 180;
  return { x: CENTER + radius * Math.cos(radians), y: CENTER + radius * Math.sin(radians) };
}

function arcPath(radius: number, from: number, to: number) {
  const start = polar(radius, from);
  const end = polar(radius, to);
  const largeArc = to - from > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

export function SvgDrawingExample() {
  const colors = useAppColor();
  const [percent, setPercent] = useState(65);

  return (
    <SampleLayout intro="Custom drawing with react-native-svg: a progress ring built from an arc path, and a clock face built from lines. This is the React Native counterpart of Flutter's CustomPainter.">
      <PrimaryButton
        title={`Progress: ${percent}% (tap to change)`}
        onPress={() =>
          setPercent((value) => (value >= 100 ? 0 : value + 15 > 100 ? 100 : value + 15))
        }
      />

      <SampleHeading>Progress ring</SampleHeading>
      <View style={styles.center}>
        <Svg width={SIZE} height={SIZE}>
          <Circle
            cx={CENTER}
            cy={CENTER}
            r={90}
            stroke={colors.divider}
            strokeWidth={16}
            fill="none"
          />
          {percent > 0 ? (
            <Path
              d={arcPath(90, 0, Math.min(percent, 99.9) * 3.6)}
              stroke={colors.primaryColor}
              strokeWidth={16}
              strokeLinecap="round"
              fill="none"
            />
          ) : null}
          <SvgText
            x={CENTER}
            y={CENTER + 10}
            fontSize={32}
            fontWeight="bold"
            fill={colors.textPrimary}
            textAnchor="middle"
          >
            {percent}%
          </SvgText>
        </Svg>
      </View>

      <SampleHeading>Clock face</SampleHeading>
      <View style={styles.center}>
        <Svg width={SIZE} height={SIZE}>
          <Rect x={0} y={0} width={SIZE} height={SIZE} rx={24} fill={colors.backgroundSecondary} />
          <G>
            {Array.from({ length: 12 }, (_, index) => {
              const outer = polar(100, index * 30);
              const inner = polar(index % 3 === 0 ? 82 : 90, index * 30);
              return (
                <Line
                  key={index}
                  x1={inner.x}
                  y1={inner.y}
                  x2={outer.x}
                  y2={outer.y}
                  stroke={colors.textPrimary}
                  strokeWidth={index % 3 === 0 ? 4 : 2}
                />
              );
            })}
          </G>
          <Line
            x1={CENTER}
            y1={CENTER}
            x2={polar(50, 60).x}
            y2={polar(50, 60).y}
            stroke={colors.textPrimary}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <Line
            x1={CENTER}
            y1={CENTER}
            x2={polar(75, 180).x}
            y2={polar(75, 180).y}
            stroke={colors.primaryColor}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <Circle cx={CENTER} cy={CENTER} r={6} fill={colors.accentColor} />
        </Svg>
      </View>
    </SampleLayout>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});
