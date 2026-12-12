import React from 'react';
import {Composition} from 'remotion';
import {Smoke} from './Smoke';
import {CharSheet, PANELS, PANEL_H, PANEL_W} from './CharSheet';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Smoke" component={Smoke} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="CharSheet" component={CharSheet} durationInFrames={PANELS.length} fps={30} width={PANEL_W} height={PANEL_H} />
  </>
);
