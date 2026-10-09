export let CA;
export let T2;
CA = {
    missingKey: "missingKey",
    invalidData: "invalidData",
    osError: "osError",
    unknownError: "unknownError"
};
T2 = {
    whenUnlocked: 0,
    0: "whenUnlocked",
    whenUnlockedThisDeviceOnly: 1,
    1: "whenUnlockedThisDeviceOnly",
    afterFirstUnlock: 2,
    2: "afterFirstUnlock",
    afterFirstUnlockThisDeviceOnly: 3,
    3: "afterFirstUnlockThisDeviceOnly",
    whenPasscodeSetThisDeviceOnly: 4,
    4: "whenPasscodeSetThisDeviceOnly"
};
export class aq extends Error {
    constructor(e, t){
        super(e);
        this.name = "StorageError";
        this.code = t;
    }
}
