import React from 'react';
import {Composition} from 'remotion';
import {ShotTest, Still} from './Still';
import {Anim, CEK, Cek, Main} from './Main';
import {FRAMES} from './data/shots';
import {CharSheet, CutSheet, FaceSheet, HandSheet, PropSheet} from './sheets';
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Anim" component={Anim} durationInFrames={Math.floor(FRAMES / 2)} fps={15} width={1080} height={1920} />
    <Composition id="Main" component={Main} durationInFrames={FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Cek" component={Cek} durationInFrames={Math.max(1, CEK.length)} fps={30} width={1080} height={1920} />
    <Composition id="Still" component={Still} durationInFrames={65} fps={30} width={1080} height={1920} />
    <Composition id="ShotTest" component={ShotTest} defaultProps={{n: 63}} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="CharSheet" component={CharSheet} durationInFrames={4} fps={30} width={1600} height={1000} />
    <Composition id="FaceSheet" component={FaceSheet} durationInFrames={4} fps={30} width={1200} height={1200} />
    <Composition id="CutSheet" component={CutSheet} durationInFrames={3} fps={30} width={1080} height={1920} />
    <Composition id="PropSheet" component={PropSheet} durationInFrames={1} fps={30} width={1600} height={900} />
    <Composition id="HandSheet" component={HandSheet} durationInFrames={1} fps={30} width={1100} height={900} />
  </>
);
