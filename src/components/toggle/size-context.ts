import { createContext } from 'react';

export type Size = 'sm' | 'md' | 'lg';

/** The size a `ToggleGroup` hands to the toggles inside it. */
export const SizeContext = createContext<Size | undefined>(undefined);
