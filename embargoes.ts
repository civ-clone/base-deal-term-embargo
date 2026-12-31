import {
  againstIn,
  agreementsAgainst,
  areAgainst,
} from '@civ-clone/base-deal-term-against/against';
import Agreement from '@civ-clone/core-agreement/Agreement';
import EmbargoTerm from './EmbargoTerm';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';

/** Whom an agreement is an embargo on, or `null` if it isn't one. */
export const embargoedIn = (agreement: Agreement): Player | null =>
  againstIn(agreement, EmbargoTerm);

/** The agreements by which `player` may not trade with `third`, for now. */
export const embargoesOn = (
  game: Pick<Game, 'extension'>,
  player: Player,
  third: Player
): Agreement[] => agreementsAgainst(game, EmbargoTerm, player, third);

/** Whether `player` and `other` have an embargo on `third` together, for now. */
export const areEmbargoing = (
  game: Pick<Game, 'extension'>,
  player: Player,
  other: Player,
  third: Player
): boolean => areAgainst(game, EmbargoTerm, player, other, third);

/** Whether either of two players has agreed with somebody not to trade with the other, for now. */
export const isEmbargoed = (
  game: Pick<Game, 'extension'>,
  player: Player,
  other: Player
): boolean =>
  embargoesOn(game, player, other).length > 0 ||
  embargoesOn(game, other, player).length > 0;
