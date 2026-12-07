// OVERLAY (tidak ikut kamera): baterai LED segment, subtitle 3 kata, teks poin penting label maker, tracker card kiri bawah.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {KeyPoint, keyPointAt} from '../subtitles';
import {SegmentBattery} from './SegmentBattery';
import {SubtitleView} from './Subtitle';
import {LabelMakerText} from './LabelMakerText';
import {TrackerCard} from './TrackerCard';

export const Overlay: React.FC<{f?: number; keyPos?: (c: KeyPoint) => [number, number]}> = ({f: fo, keyPos}) => {
  const fr = useCurrentFrame();
  const f = fo ?? fr;
  const kp = keyPointAt(f);
  const [cx, cy] = kp && keyPos ? keyPos(kp) : [540, 900];
  return (
    <AbsoluteFill>
      <SegmentBattery f={f} />
      <SubtitleView f={f} />
      <TrackerCard f={f} />
      {kp && <LabelMakerText c={kp} f={f} cx={cx} cy={cy} />}
    </AbsoluteFill>
  );
};
