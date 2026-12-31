import {
  areEmbargoing,
  embargoedIn,
  embargoesOn,
  isEmbargoed,
} from '../embargoes';
import Deal from '@civ-clone/core-deal/Deal';
import Defeated from '@civ-clone/core-player/Rules/Defeated';
import Effect from '@civ-clone/core-rule/Effect';
import EmbargoTerm from '../EmbargoTerm';
import Game from '@civ-clone/core-game/Game';
import Player from '@civ-clone/core-player/Player';
import TermValid from '@civ-clone/core-deal/Rules/TermValid';
import TermInRules from '@civ-clone/core-deal/Rules/TermInRules';
import AgreementEnded from '@civ-clone/core-agreement/Rules/AgreementEnded';
import { AgreementEnding } from '@civ-clone/core-agreement/agreeing';
import { Agreement, agreements } from '@civ-clone/core-agreement/Agreement';
import { carryOut } from '@civ-clone/core-deal/carryOut';
import { checkDeal } from '@civ-clone/core-deal/settle';
import { choicesOf } from '@civ-clone/core-deal/terms';
import { expect } from 'chai';
import register from '../registerRules';
import { register as registerAgreements } from '@civ-clone/core-agreement/registerRules';

describe('EmbargoTerm', (): void => {
  const setUp = () => {
    const game = new Game(),
      [one, two, three, four] = [0, 1, 2, 3].map(() => new Player(game.rules));

    game.players.register(one, two, three, four);
    registerAgreements(game);
    register(game);
    game.rules.register(new TermInRules(new Effect((): boolean => true)));

    return {
      game,
      one,
      two,
      three,
      four,
      embargo: new Deal(
        one,
        two,
        new EmbargoTerm(one, two, three),
        new EmbargoTerm(two, one, three)
      ),
    };
  };

  it('keeps either of the two from trading with a third, and nobody else', async (): Promise<void> => {
    const { game, one, two, three, four, embargo } = setUp();

    expect(isEmbargoed(game, one, three)).equal(false);
    expect(checkDeal(embargo, game.rules)).equal(null);
    await carryOut(embargo, game.rules);

    [
      [one, three],
      [three, one],
      [two, three],
      [three, two],
    ].forEach(([player, other]) =>
      expect(isEmbargoed(game, player, other)).equal(true)
    );
    [
      [one, two],
      [one, four],
      [three, four],
    ].forEach(([player, other]) =>
      expect(isEmbargoed(game, player, other)).equal(false)
    );
    expect(areEmbargoing(game, two, one, three)).equal(true);
    expect(areEmbargoing(game, one, four, three)).equal(false);
    expect(embargoesOn(game, one, three).map(embargoedIn)).eql([three]);
  });

  it('is offered on anybody they have none on together, and ends as they are defeated', async (): Promise<void> => {
    const { game, one, two, three, four, embargo } = setUp(),
      on = (): Player[] =>
        choicesOf(one, two, EmbargoTerm, game.rules).map((term) =>
          (term as EmbargoTerm).against()
        ),
      reasons: string[] = [];

    game.rules.register(
      new AgreementEnded(
        new Effect((_: Agreement, { reason }: AgreementEnding): void => {
          reasons.push(reason);
        })
      )
    );

    expect(on()).eql([three, four]);
    await carryOut(embargo, game.rules);
    expect(on()).eql([four]);

    game.rules.process(Defeated, three, null);
    expect(game.extension(agreements).entries()).length(0);
    expect(reasons).eql(['enemy-defeated']);
  });

  it('has rules of its own name', (): void => {
    const { game } = setUp();

    expect(game.rules.get(TermValid).map((rule) => rule.id())).eql([
      'base-deal-term-embargo:valid',
    ]);
  });

  it('is known to a saved game', (): void => {
    const { game } = setUp();

    expect(game.classes.get('EmbargoTerm')).equal(EmbargoTerm);
  });
});
