import { describe, expect, it } from 'bun:test';

import { arMessages } from '@/i18n/messages/ar';
import { enMessages } from '@/i18n/messages/en';

import { issueFrequencyOptions, titleLength, workaroundOptions } from '../constants/requestFormOptions';
import { requestStatusOptions } from '../constants/requestOptions';
import { buildRequestFormSchema } from '../functions/buildRequestFormSchema';
import { buildCreateRequestBody, buildUpdateRequestBody } from '../functions/buildRequestRequestBody';
import type { RequestFormValues } from '../types/RequestFormValues';

function makeDefectValues(overrides: Partial<RequestFormValues> = {}): RequestFormValues {
    return {
        requestType: 'DEFECT',
        gearModuleId: 'mod-sales',
        gearModuleOther: '',
        title: 'Sales order confirmation hangs indefinitely',
        businessImpact: 'HIGH',
        relatedRecordId: 'SO-001245',
        additionalNotes: '',
        affectedScreen: 'Sales Orders > Create SO > Confirm',
        stepsToReproduce: '1. Open Sales Orders 2. Create SO 3. Click Confirm',
        actualResult: 'The screen keeps loading and the sales order is not created.',
        expectedResult: 'The sales order should be created successfully and display an SO number.',
        issueFrequency: 'Every time',
        whoIsAffected: 'My team',
        deviceBrowser: 'Chrome',
        workaroundAvailable: 'no',
        workaroundDescription: '',
        evidence: [new File(['img'], 'screen.png', { type: 'image/png' })],
        currentProcessPainPoint: '',
        requestedFunctionality: '',
        expectedBusinessOutcome: '',
        affectedDepartments: [],
        affectedDepartmentsOther: '',
        preferredDeliveryDate: null,
        businessDeadlineReason: '',
        supportingMaterial: [],
        ...overrides,
    };
}

describe('Request Form Business Requirements Compliance', () => {
    it('enforces 8–120 character title length guidance', () => {
        expect(titleLength).toEqual({ min: 8, max: 120 });
        const schema = buildRequestFormSchema();

        const tooShort = schema.safeParse(makeDefectValues({ title: 'Too shrt' /* 8 chars -> valid */, }));
        expect(tooShort.success).toBe(true);

        const sevenChars = schema.safeParse(makeDefectValues({ title: '1234567' }));
        expect(sevenChars.success).toBe(false);

        const tooLong = schema.safeParse(makeDefectValues({ title: 'a'.repeat(121) }));
        expect(tooLong.success).toBe(false);
    });

    it('matches PDF defect issue frequency and workaround options', () => {
        expect(issueFrequencyOptions.map((o) => o.label)).toEqual([
            'Every time',
            'Often',
            'Sometimes',
            'Happened once',
            'Not sure',
        ]);

        expect(workaroundOptions.map((o) => o.value)).toEqual(['yes', 'no', 'not_sure']);
    });

    it('supports Not sure workaround choice without requiring description and omits boolean in API payload', () => {
        const schema = buildRequestFormSchema();
        const notSureValues = makeDefectValues({
            workaroundAvailable: 'not_sure',
            workaroundDescription: '',
        });

        expect(schema.safeParse(notSureValues).success).toBe(true);

        const createBody = buildCreateRequestBody(notSureValues, false);
        expect(createBody.workaroundAvailable).toBeUndefined();

        const updateBody = buildUpdateRequestBody(notSureValues);
        expect(updateBody.workaroundAvailable).toBeNull();
    });

    it('requires workaround description only when workaroundAvailable is yes', () => {
        const schema = buildRequestFormSchema();
        const missingDesc = schema.safeParse(
            makeDefectValues({ workaroundAvailable: 'yes', workaroundDescription: '' })
        );
        expect(missingDesc.success).toBe(false);

        const withDesc = schema.safeParse(
            makeDefectValues({
                workaroundAvailable: 'yes',
                workaroundDescription: 'Refresh the page and retry from Orders list.',
            })
        );
        expect(withDesc.success).toBe(true);
    });

    it('requires at least one screenshot or video with exact PDF error message for defects', () => {
        const schema = buildRequestFormSchema({ existingAttachmentCount: 0 });
        const result = schema.safeParse(makeDefectValues({ evidence: [] }));
        expect(result.success).toBe(false);
        if (!result.success) {
            const evidenceIssue = result.error.issues.find((i) => i.path.includes('evidence'));
            expect(evidenceIssue?.message).toBe('Add at least one screenshot or video.');
        }
    });

    it('exposes exact PDF status labels for HOD Rejection and Testing', () => {
        expect(requestStatusOptions.HOD_REJECTED.label).toBe('HOD Rejection');
        expect(requestStatusOptions.IN_QA.label).toBe('Testing');
    });

    it('keeps English and Arabic i18n dictionaries structurally aligned', () => {
        expect(Object.keys(arMessages).sort()).toEqual(Object.keys(enMessages).sort());
        expect(Object.keys(arMessages.nav).sort()).toEqual(Object.keys(enMessages.nav).sort());
        expect(Object.keys(arMessages.statuses).sort()).toEqual(Object.keys(enMessages.statuses).sort());
        expect(Object.keys(arMessages.form).sort()).toEqual(Object.keys(enMessages.form).sort());
    });
});
