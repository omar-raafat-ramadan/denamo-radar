'use client';

import { useState, type JSX } from 'react';

type DataRendererProps = {
    data: unknown;
};

type ExpandedState = Record<string, boolean>;

export default function DataRenderer({ data }: DataRendererProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const [expanded, setExpanded] = useState<ExpandedState>({});

    function toggleExpand(key: string): void {
        setExpanded((prevState) => ({
            ...prevState,
            [key]: !prevState[key],
        }));
    }

    function renderData(data: unknown, parentKey = ''): JSX.Element | null {
        if (typeof data === 'object' && data !== null) {
            const entries = Object.entries(data) as [string, unknown][];
            return (
                <>
                    {entries.map(([key, value]) => {
                        const compositeKey = parentKey ? `${parentKey}.${key}` : key;
                        const isExpanded = expanded[compositeKey];
                        const arrow = isExpanded ? '▼ ' : '▶ ';

                        return (
                            <div key={compositeKey} className="ps-4 font-mono font-medium text-sm">
                                <span
                                    className="cursor-pointer text-warning-800 dark:text-warning-600"
                                    onClick={() => toggleExpand(compositeKey)}
                                >
                                    <span className="text-xs text-purple-950 dark:text-success-500">
                                        {typeof value === 'object' && value !== null ? arrow : ''}
                                    </span>
                                    <strong className="text-purple-800 dark:text-success-600">{key}:</strong>{' '}
                                    {typeof value === 'object' && value !== null ? '' : JSON.stringify(value)}
                                </span>
                                {isExpanded && typeof value === 'object' && value !== null && renderData(value, compositeKey)}
                            </div>
                        );
                    })}
                </>
            );
        }
        return <p className="ps-4 font-mono font-medium text-sm text-warning-800 dark:text-warning-600">{data as string}</p>;
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return <div className="bg-slate-100 dark:bg-neutral-800 p-4 rounded-xl">{renderData(data)}</div>;
}
