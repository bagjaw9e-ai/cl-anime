import React from 'react';
import {Composition} from 'remotion';
import {CharacterSheetB, CharacterSheetM, CharacterSheetW, SHEET_H_B, SHEET_H_M, SHEET_H_W, SHEET_W} from './CharacterSheet';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="CharacterSheetM" component={CharacterSheetM} durationInFrames={120} fps={30} width={SHEET_W} height={SHEET_H_M} />
    <Composition id="CharacterSheetW" component={CharacterSheetW} durationInFrames={120} fps={30} width={SHEET_W} height={SHEET_H_W} />
    <Composition id="CharacterSheetB" component={CharacterSheetB} durationInFrames={120} fps={30} width={SHEET_W} height={SHEET_H_B} />
  </>
);
