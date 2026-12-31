# base-deal-term-embargo

`EmbargoTerm`: an embargo by which two players agree not to trade goods with a third, while the agreement it's on runs.
Both sign it, as they do any treaty. What it shares with an alliance against somebody is in
[base-deal-term-against](https://github.com/civ-clone/base-deal-term-against).

- `isEmbargoed(game, player, other)` says whether either of two players has agreed not to trade with the other,
  `areEmbargoing(game, player, other, third)` whether two have an embargo on somebody together, `embargoesOn(game, player,
  third)` gives the agreements a player is in against them, and `embargoedIn(agreement)` whom one is on.
- **What can't be traded is the rule set's,** as is what becomes of trades already running: this package only says who is
  bound.
- It ends, broken by nobody, as whoever it is on is defeated.
- Whether a game has the term is the rule set's too (`TermInRules`), as are when, and on whom (`TermAvailable`), and for
  how long (`AgreementLength`). Barbarians are players like any other here.
- `core-agreement` has to be in the game, as for any term that runs.
