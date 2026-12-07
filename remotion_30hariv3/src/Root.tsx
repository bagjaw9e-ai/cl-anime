import React from 'react';
import {Composition} from 'remotion';
import {UI_H, UI_W, UiSheet} from './UiSheet';
import {CharacterSheet, SHEET_H, SHEET_W} from './CharacterSheet';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="UiSheet" component={UiSheet} durationInFrames={60} fps={30} width={UI_W} height={UI_H} />
    <Composition id="CharacterSheet" component={CharacterSheet} durationInFrames={120} fps={30} width={SHEET_W} height={SHEET_H} />
  </>
);
