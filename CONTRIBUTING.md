# Contributing to buildcalcs

Thanks for helping! Good first contributions:

- A new calculator (deck boards, insulation, wallpaper, brick, stairs…)
- Metric unit support
- Better default values with a cited source (e.g. manufacturer coverage rates)
- Bug reports with the inputs and the result you expected

## Steps

1. Fork the repo and create a branch: `git checkout -b add-deck-calculator`
2. Add your function to `src/index.js` with a JSDoc comment
3. Add tests in `test/index.test.js` and run `npm test`
4. Add a row to the table in `README.md`
5. Open a pull request explaining the formula and its source

Keep the library dependency-free.
