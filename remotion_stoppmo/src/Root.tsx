import React from 'react';
import {Composition} from 'remotion';
import {CharacterSheet, SHEET_H, SHEET_W} from './CharacterSheet';
import {ILL_H, ILL_W, IllustrationSheet} from './IllustrationSheet';
import {AS_H, AS_W, AssetSheet} from './AssetSheet';
import {PlaceStills, STILLS} from './PlaceStills';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="CharacterSheet" component={CharacterSheet} durationInFrames={120} fps={30} width={SHEET_W} height={SHEET_H} />
    <Composition id="IllustrationSheet" component={IllustrationSheet} durationInFrames={120} fps={30} width={ILL_W} height={ILL_H} />
    <Composition id="AssetSheet" component={AssetSheet} durationInFrames={120} fps={30} width={AS_W} height={AS_H} />
    <Composition id="PlaceStills" component={PlaceStills} durationInFrames={STILLS.length} fps={30} width={1080} height={1920} />
  </>
);
