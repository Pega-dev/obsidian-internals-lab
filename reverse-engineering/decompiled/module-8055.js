import { booleanish, number, spaceSeparated } from "./module-5176.js";
import r from "./module-7297.js";
const booleanish_1 = booleanish;
const number_1 = number;
const spaceSeparated_1 = spaceSeparated;
export default r({
    transform (e, t) {
        if (t === "role") {
            return t;
        }
        return `aria-${t.slice(4).toLowerCase()}`;
    },
    properties: {
        ariaActiveDescendant: null,
        ariaAtomic: booleanish_1,
        ariaAutoComplete: null,
        ariaBusy: booleanish_1,
        ariaChecked: booleanish_1,
        ariaColCount: number_1,
        ariaColIndex: number_1,
        ariaColSpan: number_1,
        ariaControls: spaceSeparated_1,
        ariaCurrent: null,
        ariaDescribedBy: spaceSeparated_1,
        ariaDetails: null,
        ariaDisabled: booleanish_1,
        ariaDropEffect: spaceSeparated_1,
        ariaErrorMessage: null,
        ariaExpanded: booleanish_1,
        ariaFlowTo: spaceSeparated_1,
        ariaGrabbed: booleanish_1,
        ariaHasPopup: null,
        ariaHidden: booleanish_1,
        ariaInvalid: null,
        ariaKeyShortcuts: null,
        ariaLabel: null,
        ariaLabelledBy: spaceSeparated_1,
        ariaLevel: number_1,
        ariaLive: null,
        ariaModal: booleanish_1,
        ariaMultiLine: booleanish_1,
        ariaMultiSelectable: booleanish_1,
        ariaOrientation: null,
        ariaOwns: spaceSeparated_1,
        ariaPlaceholder: null,
        ariaPosInSet: number_1,
        ariaPressed: booleanish_1,
        ariaReadOnly: booleanish_1,
        ariaRelevant: null,
        ariaRequired: booleanish_1,
        ariaRoleDescription: spaceSeparated_1,
        ariaRowCount: number_1,
        ariaRowIndex: number_1,
        ariaRowSpan: number_1,
        ariaSelected: booleanish_1,
        ariaSetSize: number_1,
        ariaSort: null,
        ariaValueMax: number_1,
        ariaValueMin: number_1,
        ariaValueNow: number_1,
        ariaValueText: null,
        role: null
    }
});
