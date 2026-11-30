import React from 'react';
import {Composition} from 'remotion';
import {CharacterSheet, SHEET_H, SHEET_W} from './CharacterSheet';
import {CardsSheet, CS_H, CS_W} from './CardsSheet';
import {Animatic, Main} from './Main';
import {DURATION_FRAMES} from './sections';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Main" component={Main} durationInFrames={DURATION_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Animatic" component={Animatic} durationInFrames={DURATION_FRAMES} fps={30} width={540} height={960} />
    <Composition id="CharacterSheet" component={CharacterSheet} durationInFrames={120} fps={30} width={SHEET_W} height={SHEET_H} />
    <Composition id="CardsSheet" component={CardsSheet} durationInFrames={DURATION_FRAMES} fps={30} width={CS_W} height={CS_H} />
  </>
);
