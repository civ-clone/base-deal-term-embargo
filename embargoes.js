"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isEmbargoed = exports.areEmbargoing = exports.embargoesOn = exports.embargoedIn = void 0;
const against_1 = require("@civ-clone/base-deal-term-against/against");
const EmbargoTerm_1 = require("./EmbargoTerm");
/** Whom an agreement is an embargo on, or `null` if it isn't one. */
const embargoedIn = (agreement) => (0, against_1.againstIn)(agreement, EmbargoTerm_1.default);
exports.embargoedIn = embargoedIn;
/** The agreements by which `player` may not trade with `third`, for now. */
const embargoesOn = (game, player, third) => (0, against_1.agreementsAgainst)(game, EmbargoTerm_1.default, player, third);
exports.embargoesOn = embargoesOn;
/** Whether `player` and `other` have an embargo on `third` together, for now. */
const areEmbargoing = (game, player, other, third) => (0, against_1.areAgainst)(game, EmbargoTerm_1.default, player, other, third);
exports.areEmbargoing = areEmbargoing;
/** Whether either of two players has agreed with somebody not to trade with the other, for now. */
const isEmbargoed = (game, player, other) => (0, exports.embargoesOn)(game, player, other).length > 0 ||
    (0, exports.embargoesOn)(game, other, player).length > 0;
exports.isEmbargoed = isEmbargoed;
//# sourceMappingURL=embargoes.js.map