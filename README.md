# Flood Deck — every card raises the water

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/txwhoyy/flood-deck-roguelike/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/txwhoyy/flood-deck-roguelike/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

**Flood Deck: 30 cards, 12 relics, 3 floors — every card played raises the water one row.**

A complete roguelike deckbuilder in the browser. Draw 5, spend 3 Energy, read the enemy's intent, and choose your path through combat, elites, rest sites, shops and events across 3 flooded floors to face the Leviathan.

The core mechanic is the flood itself: every card you play raises the Water level by 1 row, shown rising in the arena. At Water 5, 10, 15… a Flood Pulse damages everyone. Surge and Leviathan Wake grow with the water; Bilge Pump pushes it back down. Surf the flood or drown in it.

- 30 unique cards (attacks, block, poison, vulnerable, weak, strength, draw, energy, healing)
- 12 relics with real passive effects
- 3 floors, branching room map, elites drop relics, card rewards pick 1 of 3
- Boss: The Leviathan, with readable intents every turn
- Fully static and offline — no build step, no dependencies

## How the flood works

- **Water +1 per card:** every card you play raises the Water level by 1 row (shown rising in the arena) — there is no free play, even a 0-cost card floods.
- **Flood Pulse at multiples of 5:** when Water hits 5, 10, 15… a Flood Pulse damages everyone on the field, scaling with depth (2 damage at Water 5, 4 at Water 10, 6 at Water 15). The arena label counts down the cards left before the next pulse and flashes red when the next card will trigger it.
- **Surge cards scale with Water:** Surge deals 8 + Water damage and Leviathan Wake deals 22 + Water, using the Water level after the card itself raises it — so they hit hardest right before a pulse.
- **Bilge Pump pushes back:** Bilge Pump lowers Water by 3 (net −2 after its own +1) and gains 5 Block, buying you turns before the next pulse; Open the Floodgate does the opposite, raising Water by 4 for energy and draw.

Strategy: count to the next multiple of 5 before you play — if the pulse would finish a low enemy, trigger it on purpose and block through your share; if it would kill you, pump the water down or end the turn early instead of playing one card too many.

## Run

Open `game/index.html` in a browser, or export the dossier:

```sh
node main.ts
```

Screenshot scenes: `game/index.html?shot=combat`, `?shot=map`, `?shot=reward`, `?shot=boss`.

Entered on make.fun https://make.fun/?ref=g586rfkm
