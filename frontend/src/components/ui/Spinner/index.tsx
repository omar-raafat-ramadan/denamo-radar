import type { JSX } from 'react';

import clsx from 'clsx';
import { LoaderIcon } from 'lucide-react';

import { componentsConfig } from '@/components/config';
import { composeFontColorClasses } from '@/components/functions/composeFontColorClasses';
import type { Adaptive } from '@/components/types/Adaptive';
import type { Color } from '@/components/types/Color';
import type { Size } from '@/components/types/Size';

import Icon from '../Icon';

type SpinnerProps = {
    size?: Adaptive<Size>;
    color?: Adaptive<Color>;
    className?: string;
    testId?: string;
};

export default function Spinner({
    size = componentsConfig.spinner.size,
    color = componentsConfig.spinner.color,
    className,
}: SpinnerProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <div className={clsx(className)}>
            <div className="flex items-center justify-center align-middle">
                <Icon icon={LoaderIcon} className={clsx(composeFontColorClasses(color), 'animate-spin')} size={size} />
            </div>
        </div>
    );
}
