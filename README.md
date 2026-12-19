# Save the Burnt Rice: A Three-Step Kitchen Rescue

[![Makefun competition](https://make.fun/badge/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea.svg)](https://make.fun/bounty/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea)
[![Rank](https://make.fun/badge/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea/nimonandang15/burnt-rice-top-layer-rescue/rank.svg)](https://make.fun/bounty/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea)
[![Reward](https://make.fun/badge/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea/nimonandang15/burnt-rice-top-layer-rescue/reward.svg)](https://make.fun/bounty/u-kiencx-save-the-burnt-rice-a-three-step-kitchen-425b32ea)

A tiny deterministic program that writes exactly three short steps, in English, to rescue the edible top layer of freshly cooked rice whose bottom has scorched — keeping the grains fluffy, the charred bits out, and the burnt smell down.

## The three steps

1. Heat off, lid on, don't stir/scrape; rest 2 min so smoke settles.
2. Broad-spoon pale top rice to a clean wide bowl, leaving 1cm above crust; spread loose, no water/mashing.
3. Bread slice on top, damp towel over it, 5 min to absorb smoke; bin bread, fork-fluff, air 1 min.

## Run

```sh
node main.ts
```

This writes the three steps (277 characters) to `/output/entry.txt`. For a local check in another directory: `OUTPUT_DIR=/tmp/out node main.ts`.

## License

MIT — see [LICENSE](LICENSE).
