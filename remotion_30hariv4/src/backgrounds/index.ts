import type React from 'react';
import type {BgProps} from './kit';
import * as a from './places1';
import * as b from './places2';
import * as c from './places3';
export const PLACES = {...a, ...b, ...c} as unknown as Record<string, React.FC<BgProps>>;
