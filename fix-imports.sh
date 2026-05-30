#!/bin/bash

# Fix data files
sed -i "s/from type'/from '.\/types'/g" src/data/*.ts

# Fix pages
sed -i "s/from type'/from '..\/types'/g" src/pages/*.tsx

# Fix components two levels deep
sed -i "s/from type'/from '..\/..\/types'/g" src/components/*/*.tsx

# Fix common components imports
sed -i 's/import { ReactNode }/import type { ReactNode }/g' src/components/common/*.tsx
sed -i 's/import { ButtonHTMLAttributes, ReactNode }/import type { ButtonHTMLAttributes, ReactNode }/g' src/components/common/*.tsx
sed -i 's/import { InputHTMLAttributes }/import type { InputHTMLAttributes }/g' src/components/common/*.tsx
