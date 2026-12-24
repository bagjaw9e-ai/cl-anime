import React from 'react';
import {Composition} from 'remotion';
import {CharacterSheet, PoseMotion, SHEET_H, SHEET_W} from './CharacterSheet';
import {IllustrationSheet, UI_H, UI_W} from './IllustrationSheet';
import {Main} from './Main';
import {TOTAL_FRAMES} from './timeline';
import './fonts';
export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Main} width={1080} height={1920} fps={30} durationInFrames={TOTAL_FRAMES} />
    <Composition id="IllustrationSheet" component={IllustrationSheet} width={UI_W} height={UI_H} fps={30} durationInFrames={1} />
    <Composition id="CharacterSheet" component={CharacterSheet} width={SHEET_W} height={SHEET_H} fps={30} durationInFrames={1} />
    <Composition id="PoseMotion" component={PoseMotion} width={2156} height={1290} fps={30} durationInFrames={180} />
  </>
);
