import { useCallback, type JSX } from 'react';

import { componentsConfig } from '@/components/config';

import SliderRange from './components/SliderRange';
import SliderRoot from './components/SliderRoot';
import SliderThumb from './components/SliderThumb';
import SliderTrack from './components/SliderTrack';

export type SliderProps = React.ComponentProps<typeof SliderRoot> & {
    className?: string;
    defaultValue?: number[];
    value?: number[];
    min?: number;
    max?: number;
    track?: React.ReactNode;
    range?: React.ReactNode;
    thumbs?: React.ReactNode[];
};

export default function Slider({
    className,
    defaultValue,
    value,
    min = componentsConfig.slider.min,
    max = componentsConfig.slider.max,
    track,
    range,
    thumbs,
    ...props
}: SliderProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const getValues = useCallback(() => {
        if (Array.isArray(value)) return value;
        if (Array.isArray(defaultValue)) return defaultValue;
        return [min, max];
    }, [value, defaultValue, min, max]);

    const _values = getValues();

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <SliderRoot
            className={className}
            defaultValue={defaultValue}
            value={value}
            min={min}
            max={max}
            {...props}
        >
            {track ?? (
                <SliderTrack>
                    {range ?? <SliderRange />}
                </SliderTrack>
            )}
            {thumbs ?? Array.from({ length: _values.length }, (_, index) => (
                <SliderThumb key={index} />
            ))}
        </SliderRoot>
    );
}
