import Agreement from '@civ-clone/core-agreement/Agreement';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
/** Whom an agreement is an embargo on, or `null` if it isn't one. */
export declare const embargoedIn: (agreement: Agreement) => Player | null;
/** The agreements by which `player` may not trade with `third`, for now. */
export declare const embargoesOn: (
  game: Pick<Game, 'extension'>,
  player: Player,
  third: Player
) => Agreement[];
/** Whether `player` and `other` have an embargo on `third` together, for now. */
export declare const areEmbargoing: (
  game: Pick<Game, 'extension'>,
  player: Player,
  other: Player,
  third: Player
) => boolean;
/** Whether either of two players has agreed with somebody not to trade with the other, for now. */
export declare const isEmbargoed: (
  game: Pick<Game, 'extension'>,
  player: Player,
  other: Player
) => boolean;
