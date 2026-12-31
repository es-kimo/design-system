import type { Form as BaseForm } from '@base-ui/react/form';
import * as React from 'react';

/** When the form around a field checks it. `Field.Root` reads it to look again while an error is being fixed. */
export const ValidationModeContext = React.createContext<BaseForm.ValidationMode | undefined>(
  undefined,
);
