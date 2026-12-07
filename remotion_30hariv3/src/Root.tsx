import React from 'react';
import {Composition} from 'remotion';
import {UI_H, UI_W, UiSheet} from './UiSheet';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="UiSheet" component={UiSheet} durationInFrames={60} fps={30} width={UI_W} height={UI_H} />
  </>
);
