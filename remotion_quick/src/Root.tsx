import React from 'react';
import {Composition} from 'remotion';
import {Main} from './Main';
import {SHOTS, TOTAL} from './shots';
import {Probe, SheetBg, SheetChar, SheetIll, SheetRig} from './CharSheet';
import './fonts';
export const Root: React.FC = () => <>
  <Composition id="Main" component={Main} width={1080} height={1920} fps={30} durationInFrames={TOTAL} defaultProps={{audio: undefined}} />
  <Composition id="SheetChar" component={SheetChar} width={3300} height={1260} fps={30} durationInFrames={1} />
  <Composition id="SheetRig" component={SheetRig} width={3360} height={2020} fps={30} durationInFrames={120} />
  <Composition id="SheetBg" component={SheetBg} width={1080} height={1920} fps={30} durationInFrames={SHOTS.length} />
  <Composition id="Probe" component={Probe} width={1080} height={1920} fps={30} durationInFrames={SHOTS.length * 2} />
  <Composition id="SheetIll" component={SheetIll} width={2940} height={2000} fps={30} durationInFrames={1} />
</>;
