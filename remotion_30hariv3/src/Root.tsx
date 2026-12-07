import React from 'react';
import {Composition} from 'remotion';
import {UI_H, UI_W, UiSheet} from './UiSheet';
import {CharacterSheet, SHEET_H, SHEET_W} from './CharacterSheet';
import {ILL_H, ILL_W, IllustrationSheet} from './IllustrationSheet';
import {ASSET_H, ASSET_W, AssetSheet} from './AssetSheet';
import {PlaceStills, STILLS} from './PlaceStills';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="UiSheet" component={UiSheet} durationInFrames={60} fps={30} width={UI_W} height={UI_H} />
    <Composition id="CharacterSheet" component={CharacterSheet} durationInFrames={120} fps={30} width={SHEET_W} height={SHEET_H} />
    <Composition id="IllustrationSheet" component={IllustrationSheet} durationInFrames={120} fps={30} width={ILL_W} height={ILL_H} />
    <Composition id="AssetSheet" component={AssetSheet} durationInFrames={120} fps={30} width={ASSET_W} height={ASSET_H} />
    <Composition id="PlaceStills" component={PlaceStills} durationInFrames={STILLS.length} fps={30} width={1080} height={1920} />
  </>
);
