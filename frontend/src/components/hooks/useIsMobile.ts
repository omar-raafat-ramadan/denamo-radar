import { useEffect, useState } from 'react';

import { componentsConfig } from '@/components/config';

export function useIsMobile(): boolean {
    const [isMobile, setIsMobile] = useState<boolean | undefined>(undefined);

    useEffect(() => {
        const mql = window.matchMedia(`(max-width: ${componentsConfig.breakpoints.mobile - 1}px)`);
        function onChange(): void {
            setIsMobile(window.innerWidth < componentsConfig.breakpoints.mobile);
        }
        mql.addEventListener('change', onChange);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setIsMobile(window.innerWidth < componentsConfig.breakpoints.mobile);
        return (): void => mql.removeEventListener('change', onChange);
    }, []);

    return !!isMobile;
}
