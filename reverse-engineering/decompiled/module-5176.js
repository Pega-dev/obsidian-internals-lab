let n = 0;
function i() {
    return 2 ** ++n;
}
export const boolean = i();
export const booleanish = i();
export const overloadedBoolean = i();
export const number = i();
export const spaceSeparated = i();
export const commaSeparated = i();
export const commaOrSpaceSeparated = i();
