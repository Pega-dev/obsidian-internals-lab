import { E_, I9, Ii } from "./module-6639.js";
import { CA, T2, aq } from "./module-8803.js";
export class u extends E_ {
    constructor(){
        super(...arguments);
        this.prefix = "capacitor-storage_";
        this.sync = false;
        this.access = T2.whenUnlocked;
    }
    async setSynchronize(sync) {
        this.sync = sync;
        if (Ii.getPlatform() === "ios") {
            return this.setSynchronizeKeychain({
                sync
            });
        }
    }
    async getSynchronize() {
        return this.sync;
    }
    async setDefaultKeychainAccess(e) {
        this.access = e;
    }
    async tryOperation(e) {
        try {
            return await e();
        } catch (error) {
            if (error instanceof I9 && (t = error.code) !== undefined && Object.keys(CA).includes(t)) {
                throw new aq(error.message, error.code);
            }
            throw error;
        }
        var t;
    }
    async get(e, t = true, n) {
        if (e) {
            const { data } = await this.tryOperation(async ()=>this.internalGetItem({
                    prefixedKey: this.prefixedKey(e),
                    sync: n ?? this.sync
                }));
            if (data === null) {
                return null;
            }
            if (t) {
                const e = ((data_1)=>{
                    const t = a.exec(data_1);
                    if (t) {
                        const e = Number.parseInt(t[1], 10);
                        const n = Number.parseInt(t[2], 10) - 1;
                        const i = Number.parseInt(t[3], 10);
                        const r = Number.parseInt(t[4], 10);
                        const o = Number.parseInt(t[5], 10);
                        const a = Number.parseInt(t[6], 10);
                        const s = Number.parseInt(t[7], 10);
                        const l = Date.UTC(e, n, i, r, o, a, s);
                        return new Date(l);
                    }
                    return null;
                })(data);
                if (e) {
                    return e;
                }
            }
            try {
                return JSON.parse(data);
            } catch (e) {
                throw new aq("Invalid data", CA.invalidData);
            }
        }
        return u.missingKey();
    }
    async getItem(e) {
        if (e) {
            const { data } = await this.tryOperation(async ()=>this.internalGetItem({
                    prefixedKey: this.prefixedKey(e),
                    sync: this.sync
                }));
            return data;
        }
        return null;
    }
    async set(e, t, n = true, i, r) {
        if (e) {
            let o = t;
            if (n && t instanceof Date) {
                o = t.toISOString();
            }
            return this.tryOperation(async ()=>this.internalSetItem({
                    prefixedKey: this.prefixedKey(e),
                    data: JSON.stringify(o),
                    sync: i ?? this.sync,
                    access: r ?? this.access
                }));
        }
        return u.missingKey();
    }
    async setItem(e, data) {
        if (e) {
            return this.tryOperation(async ()=>this.internalSetItem({
                    prefixedKey: this.prefixedKey(e),
                    data,
                    sync: this.sync,
                    access: this.access
                }));
        }
        return u.missingKey();
    }
    async remove(e, t) {
        if (e) {
            const { success } = await this.tryOperation(async ()=>this.internalRemoveItem({
                    prefixedKey: this.prefixedKey(e),
                    sync: t ?? this.sync
                }));
            return success;
        }
        return u.missingKey();
    }
    async removeItem(e) {
        if (e) {
            await this.tryOperation(async ()=>this.internalRemoveItem({
                    prefixedKey: this.prefixedKey(e),
                    sync: this.sync
                }));
        } else {
            u.missingKey();
        }
    }
    async keys(e) {
        const { keys } = await this.tryOperation(async ()=>this.getPrefixedKeys({
                prefix: this.prefix,
                sync: e ?? this.sync
            }));
        const length = this.prefix.length;
        return keys.map((e)=>e.slice(length));
    }
    async getKeyPrefix() {
        return this.prefix;
    }
    async setKeyPrefix(e) {
        this.prefix = e;
    }
    prefixedKey(e) {
        return this.prefix + e;
    }
    static missingKey() {
        throw new aq("No key provided", CA.missingKey);
    }
}
const a = /^"(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2}).(\d{3})Z"$/u;
