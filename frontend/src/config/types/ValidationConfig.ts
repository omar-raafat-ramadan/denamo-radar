export type ValidationConfig = {
    string: { min: number; max: number };
    text: { min: number; max: number };
    fullName: { min: number; max: number; regex: RegExp };
    email: { min: number; max: number; regex: RegExp };
    password: { min: number; max: number; regex: RegExp };
    phoneNumber: { min: number; max: number; regex: RegExp };
};
