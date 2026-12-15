import type { ComponentProps, JSX } from 'react';

import * as RpnInput from 'react-phone-number-input';

import { cn } from '@/components/utils';
import { env } from '@/core/env';

import CountrySelect from './components/CountrySelect';
import FlagComponent from './components/Flag';
import InputComponent from './components/Input';

type PhoneInputProps = Omit<
    ComponentProps<'input'>,
    'onChange' | 'value' | 'ref'
> &
    Omit<RpnInput.Props<typeof RpnInput.default>, 'onChange'> & {
        onChange?: (value: RpnInput.Value) => void;
    };

export default function PhoneInput({ className, onChange, value, countries, countrySelectProps, ...props }: PhoneInputProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    const defaultCountry = env.phoneDefaultCountry as RpnInput.Country;

    return (
        <RpnInput.default
            className={cn('flex', className)}
            flagComponent={FlagComponent}
            countrySelectComponent={CountrySelect}
            inputComponent={InputComponent}
            smartCaret={false}
            defaultCountry={defaultCountry}
            countries={countries}
            countrySelectProps={{ disabled: true, defaultCountry, ...countrySelectProps }}
            value={value}
            onChange={(value) => onChange?.(value ?? ('' as RpnInput.Value))}
            {...props}
        />
    );
}
