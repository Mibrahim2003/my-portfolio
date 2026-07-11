import { createContext, useContext } from 'react';

/** Current integer scale factor (logical px → screen px). Provided by Scene. */
export const ScaleContext = createContext(1);

export function useScale(): number {
  return useContext(ScaleContext);
}
