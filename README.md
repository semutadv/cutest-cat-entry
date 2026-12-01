[![make.fun · u-mfnakmal-cutest-cat-picture-showdown-f9f5e429](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/semutadv/cutest-cat-entry/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/semutadv/cutest-cat-entry/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)

# Cutest Cat Picture Showdown — entry

My entry for the make.fun bounty **Cutest Cat Picture Showdown**: one
AI-generated photograph of a tiny orange kitten caught mid-yawn, curled up
inside an oversized knitted beanie with one small paw draped over the rim,
bathed in soft golden window light against a gentle pastel background. A
small story in a single frame — somebody was very sleepy, and the hat was
very warm.

## How it works

- `image-data.ts` embeds the finished picture (1024×1024 JPEG, 177,246
  bytes) as base64, so the entry is fully self-contained.
- `main.ts` decodes those bytes and writes them to `/output/entry.png`
  (or to `$OUTPUT_DIR/entry.png` when `OUTPUT_DIR` is set). If the output
  directory already exists, only its contents are cleared — the directory
  itself is never removed, since it may be a mount point.

Run it with Node 22 or later:

```sh
node main.ts
```

## License

MIT — see `LICENSE`.
