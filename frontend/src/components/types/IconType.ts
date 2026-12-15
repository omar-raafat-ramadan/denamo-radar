import type { SVGProps, JSX } from 'react';

export type IconType = React.ElementType | ((props: SVGProps<SVGSVGElement>) => JSX.Element);
