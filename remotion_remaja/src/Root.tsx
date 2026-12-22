import React from 'react';
import {Composition} from 'remotion';
import {CharacterSheet, SHEET_H, SHEET_W} from './CharacterSheet';
import {N_STILLS, PlaceStills} from './PlaceStills';
import {IS_H, IS_W, IllustrationSheet} from './IllustrationSheet';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="CharacterSheet" component={CharacterSheet} durationInFrames={200} fps={30} width={SHEET_W} height={SHEET_H} />
    <Composition id="PlaceStills" component={PlaceStills} durationInFrames={N_STILLS} fps={30} width={1080} height={1920} />
    <Composition id="IllustrationSheet" component={IllustrationSheet} durationInFrames={200} fps={30} width={IS_W} height={IS_H} />
  </>
);
