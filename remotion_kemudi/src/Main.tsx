import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Frame} from './World';
export const Main: React.FC = () => <Frame f={useCurrentFrame()} />;
