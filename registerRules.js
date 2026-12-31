"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const EmbargoTerm_1 = require("./EmbargoTerm");
const againstRules_1 = require("@civ-clone/base-deal-term-against/againstRules");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
/** Embargoes on a third player as a term in `game`. */
const register = (game) => {
    game.classes.register(EmbargoTerm_1.default);
    game.rules.register(...(0, againstRules_1.default)('base-deal-term-embargo', game, EmbargoTerm_1.default));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map