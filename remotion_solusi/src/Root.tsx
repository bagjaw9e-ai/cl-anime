import React from 'react';
import {Composition} from 'remotion';
import {CharacterSheet, PoseMotion, SHEET_H, SHEET_W} from './CharacterSheet';
import './fonts';
export const Root: React.FC = () => (
  <>
    <Composition id="CharacterSheet" component={CharacterSheet} width={SHEET_W} height={SHEET_H} fps={30} durationInFrames={1} />
    <Composition id="PoseMotion" component={PoseMotion} width={2156} height={2150} fps={30} durationInFrames={180} />
  </>
);
