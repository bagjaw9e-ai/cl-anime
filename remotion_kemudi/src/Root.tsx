import React from 'react';
import {Composition} from 'remotion';
import {CharacterSheet, PoseMotion, SHEET_H, SHEET_W} from './CharacterSheet';
import {ISH, ISW, IllustrationSheet, PlaceShot} from './IllustrationSheet';
import {Main} from './Main';
import {TOTAL_FRAMES} from './timeline';
import './fonts';
export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Main} width={1080} height={1920} fps={30} durationInFrames={TOTAL_FRAMES} />
    <Composition id="CharacterSheet" component={CharacterSheet} width={SHEET_W} height={SHEET_H} fps={30} durationInFrames={1} />
    <Composition id="PoseMotion" component={PoseMotion} width={2156} height={2580} fps={30} durationInFrames={180} />
    <Composition id="IllustrationSheet" component={IllustrationSheet} width={ISW} height={ISH} fps={30} durationInFrames={1} />
    <Composition id="PlaceShot" component={PlaceShot} width={1080} height={1920} fps={30} durationInFrames={24} />
  </>
);
