'use client';

import { useEffect, useState, type JSX } from 'react';

import { ListFilter, X } from 'lucide-react';

import HStack from '@/components/layout/HStack';
import { Button } from '@/components/ui/Button';
import { ButtonGroup } from '@/components/ui/ButtonGroup';
import { SheetContent, SheetHeader, SheetTitle, SheetTrigger, Sheet } from '@/components/ui/Sheet';
import Text from '@/components/ui/Text';

type FilterDrawerProps = {
    children: JSX.Element;
    showResetFiltersButton?: boolean;
    resetFilters?: () => void;
};

export default function FilterDrawer({ children, showResetFiltersButton = false, resetFilters }: FilterDrawerProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    
    const [isOpen, setIsOpen] = useState(false);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Side Effects
    // ----------------------------------------------------------------------------------------------------
    // Add keyboard shortcut listener
    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent): void {
            // Check for Ctrl+Shift+F (Windows/Linux) or Cmd+Shift+F (Mac)
            if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'f') {
                // Prevent the default behavior
                event.preventDefault();

                // Toggle the drawer
                setIsOpen((prev) => !prev);
            }
        }

        // Add event listener to document
        document.addEventListener('keydown', handleKeyDown);

        // Cleanup event listener on component unmount
        return (): void => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <ButtonGroup>
                <SheetTrigger asChild>
                    <Button variant="outline" size="default">
                        <ListFilter className="size-4" />
                        <span className="hidden md:block">Filters</span>
                    </Button>
                </SheetTrigger>
                {showResetFiltersButton && (
                    <Button variant="outline" size="icon" onClick={resetFilters}>
                        <X className="size-4" />
                    </Button>
                )}
            </ButtonGroup>
            <SheetContent side="right">
                <SheetHeader>
                    <SheetTitle>
                        <HStack justify="start" gap={2}>
                            <ListFilter className="size-4" />
                            <Text size="lg" weight="medium">
                                Filters
                            </Text>
                        </HStack>
                    </SheetTitle>   
                </SheetHeader>
                <div className="flex flex-col gap-4 px-4 flex-1 pb-10">{children}</div>
            </SheetContent>
        </Sheet>
    );
}
