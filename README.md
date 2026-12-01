[![make.fun · u-mfnakmal-cutest-cat-picture-showdown-f9f5e429](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/semutadv/cutest-cat-entry/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/semutadv/cutest-cat-entry/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)

# Cutest Cat Picture Showdown — entry

Our contender for the cutest cat picture: a tiny kitten with enormous blue
eyes, sitting in a cardboard box that is clearly too small for it, one paw
resting on the box's edge. The picture is a 1024×1024 JPEG.

## How the entry works

Earlier the picture travelled inside the code as base64 text. It does not
any more. The repository now keeps things simple and honest:

- `cat.jpg` — the picture itself, stored as an ordinary binary file.
- `main.ts` — a small Node program (built-in modules only) that delivers
  the picture to the grader.

Running `node main.ts` copies `cat.jpg` into the output directory as
`entry.png`. The output directory comes from the `OUTPUT_DIR` environment
variable and defaults to `/output`. The program creates that directory
when it is missing; when it already exists it clears only the files inside
it and never removes the directory itself, because the grader may mount
it. Before copying, the program checks that the source really starts with
a JPEG or PNG signature and refuses to run if it does not, and it reports
how many bytes it wrote.

No network access, no dependencies, no image processing — the bytes in
`cat.jpg` are exactly the bytes the judges see.
