'use client';

import type { JSX } from 'react';
import { useEffect, useState } from 'react';

import { Monitor, MoonStar, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from '@/components/ui/Button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/DropdownMenu';
import { cn } from '@/components/utils';

type ThemeSwitcherProps = {
    className?: string;
};

export function ThemeSwitcher({ className }: ThemeSwitcherProps): JSX.Element | null {
    // ----------------------------------------------------------------------------------------------------
    // MARK: States & Constants
    // ----------------------------------------------------------------------------------------------------
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    // Avoid hydration mismatch by only rendering after component is mounted
    useEffect(() => {
        const id = setTimeout(() => {
            setMounted(true);
        }, 0);
        return (): void => clearTimeout(id);
    }, []);

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (!mounted) {
        return null;
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className={cn('rounded-md', className)}>
                    {theme === 'system' && <Monitor className="h-5 w-5" />}
                    {theme === 'dark' && <MoonStar className="h-5 w-5" />}
                    {theme === 'light' && <Sun className="h-5 w-5" />}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setTheme('system')}>
                    <Monitor className="h-5 w-5" /> System
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('dark')}>
                    <MoonStar className="h-5 w-5" /> Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme('light')}>
                    <Sun className="h-5 w-5" /> Light
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
