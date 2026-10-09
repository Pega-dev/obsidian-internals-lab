import { u } from "./module-4853.js";
export class SecureStorageWeb extends u {
    async setSynchronizeKeychain(e) {}
    async internalGetItem(e) {
        return {
            data: localStorage.getItem(e.prefixedKey)
        };
    }
    async internalSetItem(e) {
        localStorage.setItem(e.prefixedKey, e.data);
    }
    async internalRemoveItem(e) {
        if (localStorage.getItem(e.prefixedKey) !== null) {
            localStorage.removeItem(e.prefixedKey);
            return {
                success: true
            };
        }
        return {
            success: false
        };
    }
    async clear() {
        const { keys } = await this.getPrefixedKeys({
            prefix: this.prefix
        });
        for (const t of keys){
            localStorage.removeItem(t);
        }
    }
    async clearItemsWithPrefix(e) {
        console.warn("clearItemsWithPrefix is native only");
    }
    async getPrefixedKeys(e) {
        const keys = [];
        for(let n = 0; n < localStorage.length; n++){
            const i = localStorage.key(n);
            if (i?.startsWith(e.prefix)) {
                keys.push(i);
            }
        }
        return {
            keys
        };
    }
}
