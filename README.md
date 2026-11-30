# buildcalcs

Try the free online calculators: https://buildcalcs.app

Zero-dependency JavaScript library for home improvement and DIY material estimates — the same formulas that power [buildcalcs.app](https://buildcalcs.app).

Most construction calculators online are closed web pages. `buildcalcs` puts the math in an open, tested package so developers can use it in their own apps, websites, and tools.

## Install

```bash
npm install buildcalcs
```

## Usage

```js
import { concreteSlab, paint, roofing } from 'buildcalcs';

concreteSlab({ length: 10, width: 10, thicknessIn: 4 });
// { cubicFeet: 36.67, cubicYards: 1.36, bags: 62 }

paint({ perimeter: 48, height: 8, doors: 1, windows: 1 });
// { paintableSqFt: 348, gallons: 1.99, gallonsToBuy: 2 }

roofing({ footprintSqFt: 1500, pitch: 6 });
// { pitchFactor: 1.118, roofSqFt: 1844.76, squares: 18.45, bundles: 56 }
```

## Calculators

| Function | Estimates | Key inputs |
|---|---|---|
| `concreteSlab` | cubic feet, cubic yards, bags (40/60/80 lb) | length, width (ft), thicknessIn |
| `paint` | paintable area, gallons | perimeter, height (ft), doors, windows, coats |
| `tile` | tiles, boxes | areaSqFt, tile size (in) |
| `drywall` | sheets (4x8, 4x10, 4x12) | perimeter, height, ceilingSqFt |
| `flooring` | boxes | areaSqFt, sqFtPerBox |
| `bulkMaterial` | mulch / gravel / soil in cu yd and bags | areaSqFt, depthIn |
| `roofing` | squares, shingle bundles | footprintSqFt, pitch (rise per 12) |
| `fence` | posts, pickets, rails | lengthFt, postSpacingFt |

All inputs use US customary units. Waste defaults to 10% where relevant and can be changed with `wastePct`. Invalid inputs throw a `TypeError` or `RangeError`.

> These are estimates for planning. Always confirm quantities with your supplier or contractor.

## Development

```bash
npm test
```

Requires Node.js 18+. No dependencies.

## Contributing

New calculators, metric-unit support and bug fixes are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © Abubaker Chughtai
Built by Abubaker Chughtai — https://abubakerchughtai.me
