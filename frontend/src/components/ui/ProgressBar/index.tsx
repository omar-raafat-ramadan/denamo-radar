import type { JSX } from 'react';

import type { ProgressBarIndicatorProps } from './components/ProgressBarIndicator';
import ProgressBarIndicator from './components/ProgressBarIndicator';
import type { ProgressBarRootProps } from './components/ProgressBarRoot';
import ProgressBarRoot from './components/ProgressBarRoot';
import { normalizeProgressValue } from './normalizeProgressValue';

export type ProgressBarProps = ProgressBarRootProps & ProgressBarIndicatorProps;

export default function ProgressBar({ value, ...props }: ProgressBarProps): JSX.Element {
    const normalizedValue = normalizeProgressValue(value);

    return (
        <ProgressBarRoot {...props} value={normalizedValue}>
            <ProgressBarIndicator {...props} value={normalizedValue} />
        </ProgressBarRoot>
    );
}
