import type { JSX } from 'react';

import TableBody from './components/TableBody';
import TableCaption from './components/TableCaption';
import TableFooter from './components/TableFooter';
import TableHead from './components/TableHead';
import TableHeader from './components/TableHeader';
import TableRoot from './components/TableRoot';
import TableRow from './components/TableRow';
import type { TableColumns } from './types/TableColumns';

export type TableProps = {
    columns: TableColumns[];
    children: React.ReactNode;
    caption?: string;
    footer?: React.ReactNode;
    className?: string;
};

export default function Table({ columns, caption, children, footer, className }: TableProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <TableRoot className={className}>
            <TableCaption>{caption}</TableCaption>
            <TableHeader>
                <TableRow>
                    {columns.map((column) => (
                        <TableHead key={column.id} className={column.className}>
                            {column.title}
                        </TableHead>
                    ))}
                </TableRow>
            </TableHeader>
            <TableBody>{children}</TableBody>
            {<TableFooter>{footer}</TableFooter>}
        </TableRoot>
    );
}
