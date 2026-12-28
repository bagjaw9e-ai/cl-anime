// Vignette MINIMALIS (brief): tipis, cuma di pojok.
import React from 'react';
export const MinimalVignette: React.FC<{o?: number}> = ({o = 0.4}) => (
  <g><radialGradient id="mvg" cx="0.5" cy="0.46" r="0.78"><stop offset="0.75" stopColor="#04050B" stopOpacity={0} /><stop offset="1" stopColor="#04050B" stopOpacity={o} /></radialGradient><rect width={1080} height={1920} fill="url(#mvg)" /></g>
);
