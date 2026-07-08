import { hierarchy, tree } from "d3-hierarchy";

/**
 * Layout constants. Tweak to taste.
 */
export const CARD_W = 150;
export const CARD_H = 74;
const SPOUSE_GAP = 26; // gap between two spouses in a couple
const UNIT_GAP = 46; // gap between sibling units
const GEN_GAP = 96; // vertical gap between generations
const UNIT_W_COUPLE = CARD_W * 2 + SPOUSE_GAP;
const UNIT_W_SINGLE = CARD_W;

/**
 * @typedef {Object} Person
 * @property {string} _key
 * @property {string} fullName
 * @property {"male"|"female"} gender
 * @property {number} generation
 * @property {string} birthDate
 * @property {string|null} deathDate
 * @property {string} [birthPlace]
 * @property {boolean} [isInMarried]
 *
 * @typedef {Object} FamilyData
 * @property {string} rootKey
 * @property {Person[]} persons
 * @property {{from:string,to:string}[]} parentEdges
 * @property {{from:string,to:string}[]} marriageEdges
 */

/**
 * Build a couple-aware tidy layout and emit React Flow nodes + edges.
 *
 * Strategy:
 *  1. Collapse each married couple into a single "unit" (blood anchor + spouse).
 *     A unit's children = union of both partners' children.
 *  2. Run d3-hierarchy's tree() on the unit tree. d3 resolves contour
 *     separation correctly so subtrees never overlap.
 *  3. Split each couple's two people around the computed unit center.
 *
 * @param {FamilyData} data
 */
export function buildFamilyLayout(data) {
  const byKey = Object.fromEntries(data.persons.map((p) => [p._key, p]));

  const spouseOf = {};
  for (const m of data.marriageEdges) {
    spouseOf[m.from] = m.to;
    spouseOf[m.to] = m.from;
  }

  const childrenOf = {};
  const parentsOf = {};
  for (const e of data.parentEdges) {
    (childrenOf[e.from] ||= []).push(e.to);
    (parentsOf[e.to] ||= []).push(e.from);
  }

  // Build units top-down from the root.
  const units = {};
  const visited = new Set();
  (function makeUnit(anchor, gen) {
    if (visited.has(anchor)) return;
    visited.add(anchor);
    const spouse = spouseOf[anchor] || null;
    const kids = new Set([
      ...(childrenOf[anchor] || []),
      ...(spouse ? childrenOf[spouse] || [] : []),
    ]);
    units[anchor] = { anchor, spouse, children: [...kids], gen };
    for (const k of kids) makeUnit(k, gen + 1);
  })(data.rootKey, 1);

  const unitWidth = (a) => (units[a].spouse ? UNIT_W_COUPLE : UNIT_W_SINGLE);
  const kidsOf = (a) => units[a].children.filter((k) => units[k]);

  const root = hierarchy(data.rootKey, (a) => kidsOf(a));
  tree()
    .nodeSize([CARD_W, CARD_H + GEN_GAP])
    .separation(
      (a, b) =>
        (unitWidth(a.data) / 2 + UNIT_GAP + unitWidth(b.data) / 2) / CARD_W
    )(root);

  const unitX = {};
  root.each((n) => (unitX[n.data] = n.x));

  // Person positions (top-left)
  const pos = {};
  for (const a of Object.keys(units)) {
    if (unitX[a] === undefined) continue;
    const u = units[a];
    const cx = unitX[a];
    const y = (u.gen - 1) * (CARD_H + GEN_GAP);
    if (u.spouse) {
      pos[a] = { x: cx - SPOUSE_GAP / 2 - CARD_W, y };
      pos[u.spouse] = { x: cx + SPOUSE_GAP / 2, y };
    } else {
      pos[a] = { x: cx - CARD_W / 2, y };
    }
  }

  const nodes = data.persons
    .filter((p) => pos[p._key])
    .map((p) => ({
      id: p._key,
      type: "person",
      position: pos[p._key],
      data: { person: p },
    }));

  const marriageEdges = data.marriageEdges
    .filter((m) => pos[m.from] && pos[m.to])
    .map((m) => ({
      id: `m-${m.from}-${m.to}`,
      source: m.from,
      target: m.to,
      sourceHandle: "r",
      targetHandle: "l",
      type: "marriage",
    }));

  const lineageEdges = [];
  for (const a of Object.keys(units)) {
    for (const child of units[a].children) {
      if (!units[child]) continue;
      lineageEdges.push({
        id: `p-${a}-${child}`,
        source: a,
        sourceHandle: "b",
        target: child,
        targetHandle: "t",
        type: "lineage",
      });
    }
  }

  return {
    nodes,
    edges: [...lineageEdges, ...marriageEdges],
    byKey,
    parentsOf,
    childrenOf,
    spouseOf,
    units,
  };
}

/**
 * Compute the ancestor+descendant highlight set for a person.
 * Includes spouses of ancestors and the person's own spouse.
 */
export function computeLineage(layout, personKey) {
  const { parentsOf, childrenOf, spouseOf } = layout;
  const set = new Set([personKey]);

  const up = [personKey];
  while (up.length) {
    const k = up.pop();
    for (const par of parentsOf[k] || []) {
      if (!set.has(par)) {
        set.add(par);
        up.push(par);
      }
      if (spouseOf[par]) set.add(spouseOf[par]);
    }
  }

  const down = [personKey];
  while (down.length) {
    const k = down.pop();
    for (const ch of childrenOf[k] || []) {
      if (!set.has(ch)) {
        set.add(ch);
        down.push(ch);
      }
    }
  }

  if (spouseOf[personKey]) set.add(spouseOf[personKey]);
  return set;
}
