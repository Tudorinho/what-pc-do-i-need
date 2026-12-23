# What PC Do I Need?

Say what you want to do, and get a complete PC with a reason for every part. Someone who wants Apex Legends at 240 fps
gets a different PC from someone who plays Minecraft or watches films, and the site shows why.

**[Open the site](https://tudorinho.github.io/what-pc-do-i-need/)**

![The result for Apex Legends at 240 fps: a band split by what each part costs, and the reason for the open part](docs/result.png)

## How a PC is chosen

1. A survey of at most five questions gives a goal, such as "Apex Legends, 240 fps, 1080p".
2. For every game there is a written judgement of the highest frame rate each processor and graphics card reaches.
   `src/data/judgements` holds them, each with its source.
3. The engine takes the cheapest processor and graphics card that reach the goal, then fits the rest around them:
   power, card length, cooler height, board size and power supply length all have to match.
4. If nothing on the list reaches the goal, the site says so and shows the closest it can back.

Every claim has one of two labels:

- **Measured**: a publication ran that part in that game and named its hardware and settings. The site shows the number
  and the link.
- **Estimate**: there is no such test, so the claim is worked out from others. The site explains how and shows no number
  of its own.

The engine is plain TypeScript with no Vue in it. The tests run it over every possible set of answers and check that the
parts fit, that nothing cheaper would do, and that asking for less never costs more.

## Built with

Vue 3, TypeScript, Vue Router, Vite, Vitest, and Playwright with axe. It is a static site on GitHub Pages: no backend, no
tracking, no requests to other sites.

## Development

```
npm install
npm run dev
```

| Command             | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm test`          | Unit tests for the data and the engine              |
| `npm run e2e`       | Browser tests, after a build with `BASE_PATH` set   |
| `npm run lint`      | ESLint and Prettier                                 |
| `npm run typecheck` | TypeScript, templates included                      |
| `npm run prices`    | How old the prices are, and whether any are made up |

The browser tests expect the site under its folder on GitHub Pages:

```
BASE_PATH=/what-pc-do-i-need npm run build && npm run e2e
```

### Adding a part

1. Add it to `src/data/parts.ts` with its price, the day you read it, and its sizes from the maker.
2. For a processor or graphics card, add a judgement for every game in `src/data/judgements`. The tests list the ones
   that are missing.
3. Run `npm test`.

## Prices

Prices come from product pages on eMAG, and on Alternate for some parts, read on the day shown with each PC. They
are not updated automatically.

This project is not connected to any shop, to the makers of the parts or to the makers of the games.
