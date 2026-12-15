import type { JSX } from 'react';

import type * as RPNInput from 'react-phone-number-input';
import flags from 'react-phone-number-input/flags';

export default function FlagComponent({ country, countryName }: RPNInput.FlagProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const Flag = flags[country];

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <span className="flex h-4 w-6 overflow-hidden rounded-sm bg-foreground/20 [&_svg:not([class*='size-'])]:size-full">
            {Flag && <Flag title={countryName} />}
        </span>
    );
}
