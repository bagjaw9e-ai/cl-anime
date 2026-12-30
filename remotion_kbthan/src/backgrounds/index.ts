import type React from 'react';
import type {BgProps} from './kit';
import * as a from './places';
export const PLACES = a as unknown as Record<string, React.FC<BgProps>>;
