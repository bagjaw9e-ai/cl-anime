#!/bin/bash
# typecheck tanpa tsconfig (Remotion tidak membutuhkannya)
cd "$(dirname "$0")/.." && npx tsc --noEmit --jsx react-jsx --esModuleInterop --allowSyntheticDefaultImports --skipLibCheck --resolveJsonModule --target es2020 --lib es2021,dom --module esnext --moduleResolution bundler --strict src/index.ts
