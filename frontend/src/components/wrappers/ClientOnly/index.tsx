'use client';

type ClientOnlyProps = {
    children: React.ReactNode;
};

export default function ClientOnly({ children }: ClientOnlyProps): React.ReactNode | null {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (typeof window !== 'undefined') {
        return children;
    }

    return null;
}
