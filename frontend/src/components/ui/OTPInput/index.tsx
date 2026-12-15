import type { JSX } from 'react';

import { testIds } from '@/components/constants/testIds';

import Label from '../Label';

import OTPInputGroup from './components/OTPInputGroup';
import OTPInputRoot from './components/OTPInputRoot';
import OTPInputSeparator from './components/OTPInputSeparator';
import OTPInputSlot from './components/OTPInputSlot';

export type OTPInputProps = {
    value: string;
    onChange: (value: string) => void;
    maxLength: number;
    groupCount: number;
    onBlur?: () => void;
    hasSeparator?: boolean;
    label?: string;
};

export default function OTPInput({
    maxLength = 6,
    groupCount = 2,
    hasSeparator = true,
    label,
    onChange,
    onBlur,
    value,
}: OTPInputProps): JSX.Element {
    // ----------------------------------------------------------------------------------------------------
    // MARK: Logic
    // ----------------------------------------------------------------------------------------------------
    const slotsPerGroup = Math.ceil(maxLength / groupCount);

    function renderGroups(): JSX.Element[] {
        const groups = [];
        let slotIndex = 0;

        for (let groupIndex = 0; groupIndex < groupCount; groupIndex++) {
            const groupSlots = [];
            const remainingSlots = maxLength - slotIndex;
            const currentGroupSize = Math.min(slotsPerGroup, remainingSlots);

            // Generate slots for current group
            for (let index = 0; index < currentGroupSize; index++) {
                groupSlots.push(<OTPInputSlot key={slotIndex} index={slotIndex} />);
                slotIndex++;
            }

            // Add group
            groups.push(<OTPInputGroup key={`group-${groupIndex}`}>{groupSlots}</OTPInputGroup>);

            // Add separator between groups (but not after the last group)
            if (hasSeparator && groupIndex < groupCount - 1 && slotIndex < maxLength) {
                groups.push(<OTPInputSeparator key={`separator-${groupIndex}`} />);
            }
        }

        return groups;
    }

    // ----------------------------------------------------------------------------------------------------
    // MARK: Main Component UI
    // ----------------------------------------------------------------------------------------------------
    if (label) {
        return (
            <div className="grid w-full max-w-sm items-center gap-3">
                <Label htmlFor="otp-input" data-testid={testIds.otpInput.label}>
                    {label}
                </Label>
                <OTPInputRoot value={value} maxLength={maxLength} onChange={onChange} onBlur={onBlur}>
                    {renderGroups()}
                </OTPInputRoot>
            </div>
        );
    }
    return (
        <OTPInputRoot value={value} maxLength={maxLength} onChange={onChange} onBlur={onBlur}>
            {renderGroups()}
        </OTPInputRoot>
    );
}
