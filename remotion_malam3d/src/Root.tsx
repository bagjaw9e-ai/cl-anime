import React from 'react';
import {Composition} from 'remotion';
import {Smoke} from './Smoke';
import {CharSheet, PANELS, PANEL_H, PANEL_W} from './CharSheet';
import {StyleStill, StyleTest} from './StyleTest';
import {EnvSheet, ROOMS} from './sheets/EnvSheet';
import {PropSheet, PROPS} from './sheets/PropSheet';
import {Animatic, BeatStills, Main, STILL_FRAMES} from './Main';
import {TOTAL_FRAMES} from './timeline';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Smoke" component={Smoke} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="CharSheet" component={CharSheet} durationInFrames={PANELS.length} fps={30} width={PANEL_W} height={PANEL_H} />
    <Composition id="StyleTest" component={StyleTest} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="StyleStill" component={StyleStill} durationInFrames={4} fps={30} width={1080} height={1920} />
    <Composition id="EnvSheet" component={EnvSheet} durationInFrames={ROOMS.length * 2} fps={30} width={540} height={960} />
    <Composition id="PropSheet" component={PropSheet} durationInFrames={PROPS.length} fps={30} width={480} height={480} />
    <Composition id="Main" component={Main} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Animatic" component={Animatic} durationInFrames={TOTAL_FRAMES} fps={30} width={540} height={960} />
    <Composition id="BeatStills" component={BeatStills} durationInFrames={Math.max(1, STILL_FRAMES.length)} fps={30} width={540} height={960} />
  </>
);
