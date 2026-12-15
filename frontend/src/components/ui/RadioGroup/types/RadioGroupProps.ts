import type * as RadioGroupPrimitive from '@radix-ui/react-radio-group';

import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { FlexDirection } from '@/components/types/FlexDirection';
import type { FontSize } from '@/components/types/FontSize';
import type { FontWeight } from '@/components/types/FontWeight';

import type { RadioItemProps } from '../components/RadioItem';

import type { RadioGroupOptions } from './RadioGroupOptions';

export type RadioGroupProps = Omit<React.ComponentProps<typeof RadioGroupPrimitive.Root>, 'value' | 'onValueChange'> &
    Omit<RadioItemProps, 'value'> & {
        options: RadioGroupOptions[];
        value?: string | number | boolean;
        onValueChange?: (value: string | boolean) => void;
        fontSize?: Adaptive<FontSize>;
        fontWeight?: Adaptive<FontWeight>;
        fontColor?: Adaptive<Color>;
        gap?: Adaptive<number>;
        hGap?: Adaptive<number>;
        vGap?: Adaptive<number>;
        itemsGap?: Adaptive<number>;
        itemsHGap?: Adaptive<number>;
        itemsVGap?: Adaptive<number>;
        direction?: Adaptive<FlexDirection>;
        checkedFontColor?: Adaptive<Color>;
        isDisabled?: boolean;
        className?: string;
        optionClassName?: string;
        testId?: string;
    };
