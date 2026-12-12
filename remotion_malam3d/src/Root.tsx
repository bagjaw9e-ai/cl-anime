import React from 'react';
import {Composition} from 'remotion';
import {Smoke} from './Smoke';
import {CharSheet, PANELS, PANEL_H, PANEL_W} from './CharSheet';
import {StyleStill, StyleTest} from './StyleTest';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Smoke" component={Smoke} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="CharSheet" component={CharSheet} durationInFrames={PANELS.length} fps={30} width={PANEL_W} height={PANEL_H} />
    <Composition id="StyleTest" component={StyleTest} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="StyleStill" component={StyleStill} durationInFrames={4} fps={30} width={1080} height={1920} />
  </>
);
