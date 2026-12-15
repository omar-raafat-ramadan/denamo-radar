import { appConfig } from '@/config/appConfig';

type DevOnlyProps = {
    children: React.ReactNode;
};

export default function DevOnly({ children }: DevOnlyProps): React.ReactNode | null {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (appConfig.env.isDev) {
        return children;
    }

    return null;
}
