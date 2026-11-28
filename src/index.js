/**
 * buildcalcs — zero-dependency home improvement & DIY material estimators.
 * All inputs use US customary units (feet, inches, square feet) unless noted.
 * https://buildcalcs.app
 */

const round = (n, d = 2) => Math.round(n * 10 ** d) / 10 ** d;
// Round away float noise (e.g. 110.00000000000001) before ceiling.
const ceil = (n) => Math.ceil(round(n, 6));

function assertPositive(obj) {
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
      throw new TypeError(`"${key}" must be a non-negative number, got ${value}`);
    }
  }
}

/** Yield in cubic feet of common premixed concrete bag sizes. */
export const CONCRETE_BAG_YIELD = { 40: 0.3, 60: 0.45, 80: 0.6 };

/**
 * Concrete for a rectangular slab.
 * @param {{length:number,width:number,thicknessIn:number,wastePct?:number,bagLb?:40|60|80}} o
 */
export function concreteSlab({ length, width, thicknessIn, wastePct = 10, bagLb = 80 }) {
  assertPositive({ length, width, thicknessIn, wastePct });
  if (!CONCRETE_BAG_YIELD[bagLb]) throw new RangeError('bagLb must be 40, 60 or 80');
  const cubicFeet = length * width * (thicknessIn / 12) * (1 + wastePct / 100);
  return {
    cubicFeet: round(cubicFeet),
    cubicYards: round(cubicFeet / 27),
    bags: ceil(cubicFeet / CONCRETE_BAG_YIELD[bagLb]),
  };
}

/**
 * Wall paint for a room.
 * @param {{perimeter:number,height:number,doors?:number,windows?:number,coats?:number,coveragePerGallon?:number}} o
 */
export function paint({ perimeter, height, doors = 0, windows = 0, coats = 2, coveragePerGallon = 350 }) {
  assertPositive({ perimeter, height, doors, windows, coats, coveragePerGallon });
  const area = Math.max(0, perimeter * height - doors * 21 - windows * 15);
  const gallons = (area * coats) / coveragePerGallon;
  return { paintableSqFt: round(area), gallons: round(gallons), gallonsToBuy: ceil(gallons) };
}

/**
 * Tiles for a floor or wall.
 * @param {{areaSqFt:number,tileWidthIn:number,tileLengthIn:number,wastePct?:number,tilesPerBox?:number}} o
 */
export function tile({ areaSqFt, tileWidthIn, tileLengthIn, wastePct = 10, tilesPerBox }) {
  assertPositive({ areaSqFt, tileWidthIn, tileLengthIn, wastePct });
  const tileSqFt = (tileWidthIn * tileLengthIn) / 144;
  const tiles = ceil((areaSqFt / tileSqFt) * (1 + wastePct / 100));
  return { tiles, boxes: tilesPerBox ? ceil(tiles / tilesPerBox) : null };
}

/**
 * Drywall sheets for walls (and optionally ceiling).
 * @param {{perimeter:number,height:number,ceilingSqFt?:number,sheet?:'4x8'|'4x10'|'4x12',wastePct?:number}} o
 */
export function drywall({ perimeter, height, ceilingSqFt = 0, sheet = '4x8', wastePct = 10 }) {
  assertPositive({ perimeter, height, ceilingSqFt, wastePct });
  const sheetSqFt = { '4x8': 32, '4x10': 40, '4x12': 48 }[sheet];
  if (!sheetSqFt) throw new RangeError('sheet must be 4x8, 4x10 or 4x12');
  const area = perimeter * height + ceilingSqFt;
  return { areaSqFt: round(area), sheets: ceil((area * (1 + wastePct / 100)) / sheetSqFt) };
}

/**
 * Flooring (laminate, vinyl plank, hardwood) sold by the box.
 * @param {{areaSqFt:number,sqFtPerBox:number,wastePct?:number}} o
 */
export function flooring({ areaSqFt, sqFtPerBox, wastePct = 10 }) {
  assertPositive({ areaSqFt, sqFtPerBox, wastePct });
  const needed = areaSqFt * (1 + wastePct / 100);
  return { sqFtNeeded: round(needed), boxes: ceil(needed / sqFtPerBox) };
}

/**
 * Bulk material (mulch, gravel, topsoil) by depth.
 * @param {{areaSqFt:number,depthIn:number,bagCuFt?:number}} o
 */
export function bulkMaterial({ areaSqFt, depthIn, bagCuFt = 2 }) {
  assertPositive({ areaSqFt, depthIn, bagCuFt });
  const cubicFeet = areaSqFt * (depthIn / 12);
  return { cubicFeet: round(cubicFeet), cubicYards: round(cubicFeet / 27), bags: ceil(cubicFeet / bagCuFt) };
}

/**
 * Asphalt shingle roofing from the building's flat footprint.
 * @param {{footprintSqFt:number,pitch:number,wastePct?:number,bundlesPerSquare?:number}} o pitch = rise per 12" run
 */
export function roofing({ footprintSqFt, pitch, wastePct = 10, bundlesPerSquare = 3 }) {
  assertPositive({ footprintSqFt, pitch, wastePct, bundlesPerSquare });
  const factor = Math.sqrt(1 + (pitch / 12) ** 2);
  const roofSqFt = footprintSqFt * factor * (1 + wastePct / 100);
  const squares = roofSqFt / 100;
  return { pitchFactor: round(factor, 3), roofSqFt: round(roofSqFt), squares: round(squares), bundles: ceil(squares * bundlesPerSquare) };
}

/**
 * Wood picket fence.
 * @param {{lengthFt:number,postSpacingFt?:number,picketWidthIn?:number,gapIn?:number,rails?:number}} o
 */
export function fence({ lengthFt, postSpacingFt = 8, picketWidthIn = 5.5, gapIn = 0, rails = 2 }) {
  assertPositive({ lengthFt, postSpacingFt, picketWidthIn, gapIn, rails });
  const sections = ceil(lengthFt / postSpacingFt);
  return {
    posts: sections + 1,
    pickets: ceil((lengthFt * 12) / (picketWidthIn + gapIn)),
    rails: sections * rails,
  };
}
