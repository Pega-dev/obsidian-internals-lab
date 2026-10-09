let n = 0;
function r() {
    return 2 ** ++n;
}
export const boolean = r();
export const booleanish = r();
export const overloadedBoolean = r();
export const number = r();
export const spaceSeparated = r();
export const commaSeparated = r();
export const commaOrSpaceSeparated = r();
