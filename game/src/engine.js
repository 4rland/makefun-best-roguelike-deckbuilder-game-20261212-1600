// Postmark Odyssey — deterministic run engine (seeded RNG, no Math.random).
// The UI layer calls these functions and re-renders; combat math lives here so
// it can be exercised headlessly by the screenshot states and local tests.
import { CARDS, CHARM_POOL, ENCOUNTERS, EVENTS, FOES, REWARD_POOL } from "./data.js";

export function hashSeed(text) {
  let h = 2166136261;
  for (const ch of String(text)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function makeRng(seed) {
  let state = hashSeed(seed) || 1;
  const next = () => {
    state ^= state << 13; state ^= state >>> 17; state ^= state << 5;
    return ((state >>> 0) % 100000) / 100000;
  };
  return {
    next,
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    shuffle: (arr) => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
    chance: (p) => next() < p,
  };
}

let uidCounter = 1;
export const makeCard = (id, upgraded = false) => ({ uid: uidCounter++, id, upgraded });
export const cardDef = (card) => CARDS[card.id];
export const cardFx = (card) => (card.upgraded && CARDS[card.id].up ? CARDS[card.id].up : CARDS[card.id].fx);
export const cardText = (card) => (card.upgraded && CARDS[card.id].upText ? CARDS[card.id].upText : CARDS[card.id].text);
export const cardName = (card) => CARDS[card.id].name + (card.upgraded ? "+" : "");

export function starterDeck() {
  const deck = [];
  for (let i = 0; i < 5; i++) deck.push(makeCard("stampStrike"));
  for (let i = 0; i < 4; i++) deck.push(makeCard("parcelGuard"));
  deck.push(makeCard("tailwind"), makeCard("heavyParcel"));
  return deck;
}

// Map: 12 floors of branching rooms over a sky-route, boss on floor 12.
// Each node links forward to 1-2 nodes on the next floor; every path ends a run.
export function generateMap(rng) {
  const floors = [];
  const width = [1, 3, 3, 4, 3, 4, 3, 4, 3, 3, 2, 1];
  for (let f = 0; f < 12; f++) {
    const row = [];
    for (let i = 0; i < width[f]; i++) {
      let type = "battle";
      if (f === 0) type = "start";
      else if (f === 11) type = "boss";
      else if (f === 10) type = "rest";
      else {
        const roll = rng.next();
        if (f >= 4 && roll < 0.14) type = "elite";
        else if (roll < 0.30) type = "event";
        else if (roll < 0.42) type = "shop";
        else if (roll < 0.54) type = "rest";
      }
      row.push({ id: `${f}-${i}`, floor: f, index: i, type, next: [], done: f === 0 });
    }
    floors.push(row);
  }
  // Guarantee a shop and an elite somewhere in the middle act.
  floors[5][rng.int(0, floors[5].length - 1)].type = "shop";
  floors[7][rng.int(0, floors[7].length - 1)].type = "elite";
  for (let f = 0; f < 11; f++) {
    for (const node of floors[f]) {
      const targets = floors[f + 1];
      const near = targets.filter((t) => Math.abs(t.index / Math.max(1, targets.length - 1) - node.index / Math.max(1, floors[f].length - 1)) < 0.55);
      const pool = near.length ? near : targets;
      node.next = [rng.pick(pool).id];
      if (rng.chance(0.45)) {
        const extra = rng.pick(pool).id;
        if (!node.next.includes(extra)) node.next.push(extra);
      }
    }
    // No orphan rooms: every node on the next floor gets an incoming edge.
    for (const t of floors[f + 1]) {
      if (!floors[f].some((n) => n.next.includes(t.id))) {
        rng.pick(floors[f]).next.push(t.id);
      }
    }
  }
  return floors;
}

export function newRun(seed) {
  const rng = makeRng(seed);
  return {
    seed, rng,
    screen: "title",
    hp: 72, maxHp: 72, gold: 99,
    deck: starterDeck(),
    charms: [],
    map: generateMap(rng),
    at: "0-0",
    floor: 0,
    combat: null,
    reward: null,
    shop: null,
    event: null,
    log: [],
    stats: { combatsWon: 0, cardsPlayed: 0, damageDealt: 0, goldEarned: 0, floorsCleared: 0 },
    message: "",
  };
}

export const nodeById = (run, id) => run.map.flat().find((n) => n.id === id);
export const reachable = (run) => nodeById(run, run.at).next.map((id) => nodeById(run, id));

export function gainGold(run, amount) {
  const total = run.charms.includes("luckyPostmark") ? Math.round(amount * 1.25) : amount;
  run.gold += total;
  run.stats.goldEarned += total;
  return total;
}

export function randomCharm(run) {
  const left = CHARM_POOL.filter((c) => !run.charms.includes(c));
  if (!left.length) return null;
  const charm = run.rng.pick(left);
  run.charms.push(charm);
  if (charm === "waxedCanvas") { run.maxHp += 8; run.hp += 8; }
  return charm;
}

export function rewardChoices(run, elite = false) {
  const count = run.charms.includes("magnifier") ? 4 : 3;
  const choices = [];
  while (choices.length < count) {
    const roll = run.rng.next();
    const rarity = elite ? (roll < 0.45 ? "rare" : "uncommon")
      : roll < 0.12 ? "rare" : roll < 0.45 ? "uncommon" : "common";
    const pool = REWARD_POOL.filter((id) => CARDS[id].rarity === rarity && !choices.includes(id));
    if (pool.length) choices.push(run.rng.pick(pool));
  }
  return choices;
}

// ---------------- combat ----------------

export function spawnFoe(run, foeId, floorScale) {
  const def = FOES[foeId];
  const hp = run.rng.int(def.hp[0], def.hp[1]) + floorScale;
  return {
    foeId, name: def.name, art: def.art, boss: !!def.boss, elite: !!def.elite,
    hp, maxHp: hp, block: 0, ink: 0, exposed: 0, weak: 0, strength: 0,
    intent: null, lastMove: -1,
  };
}

export function startCombat(run, nodeType) {
  const floor = run.floor;
  const band = nodeType === "boss" ? "boss" : nodeType === "elite" ? "elite"
    : floor <= 3 ? "early" : floor <= 7 ? "mid" : "late";
  const group = run.rng.pick(ENCOUNTERS[band]);
  const scale = nodeType === "boss" || nodeType === "elite" ? 0 : Math.floor(floor * 0.7);
  const combat = {
    foes: group.map((id) => spawnFoe(run, id, scale)),
    drawPile: run.rng.shuffle(run.deck),
    hand: [], discardPile: [], exhaustPile: [],
    energy: 3, maxEnergy: 3, turn: 1,
    block: run.charms.includes("brassCompass") ? 6 : 0,
    strength: 0, dexterity: run.charms.includes("waxedCanvas") ? 1 : 0,
    thorns: 0, exposed: 0, weak: 0,
    powerDraw: 0, powerEnergy: 0, energyNext: 0,
    firstAttackBonus: run.charms.includes("redString") ? 4 : 0,
    selected: null, over: false, nodeType,
    floaters: [],
  };
  if (run.charms.includes("tinWhistle")) combat.energy += 1;
  run.combat = combat;
  for (const foe of combat.foes) rollIntent(run, foe);
  drawCards(run, 5 + (run.charms.includes("spareStamp") ? 1 : 0));
  run.screen = "combat";
  run.message = nodeType === "boss" ? "The Postmaster General stamps your file: RETURN." : "";
  return combat;
}

export function rollIntent(run, foe) {
  const moves = FOES[foe.foeId].moves;
  let idx = run.rng.int(0, moves.length - 1);
  if (idx === foe.lastMove && moves.length > 1) idx = (idx + 1) % moves.length;
  foe.lastMove = idx;
  foe.intent = { ...moves[idx] };
  // Boss escalates: below half HP its stamps land harder.
  if (foe.boss && foe.hp <= foe.maxHp / 2 && foe.intent.dmg) foe.intent.dmg += 3;
  return foe.intent;
}

export function intentText(foe) {
  const m = foe.intent;
  if (!m) return "";
  if (m.kind === "attack") {
    const per = Math.max(0, m.dmg + foe.strength);
    return m.hits ? `⚔ ${per}×${m.hits}` : `⚔ ${per}`;
  }
  if (m.kind === "block") return `🛡 ${m.block}`;
  if (m.kind === "buff") return `⬆ +${m.strength} Str`;
  return "✦ Hex";
}

export function drawCards(run, count) {
  const c = run.combat;
  for (let i = 0; i < count; i++) {
    if (c.hand.length >= 10) break;
    if (!c.drawPile.length) {
      if (!c.discardPile.length) break;
      c.drawPile = run.rng.shuffle(c.discardPile);
      c.discardPile = [];
    }
    c.hand.push(c.drawPile.pop());
  }
}

function damageFoe(run, foe, raw) {
  const c = run.combat;
  let amount = raw;
  if (foe.exposed > 0) amount = Math.floor(amount * 1.5);
  const blocked = Math.min(foe.block, amount);
  foe.block -= blocked;
  amount -= blocked;
  foe.hp -= amount;
  run.stats.damageDealt += amount;
  c.floaters.push({ target: foe, text: amount > 0 ? `-${amount}` : "Blocked", kind: "hurt" });
  return amount;
}

function damagePlayer(run, raw) {
  const c = run.combat;
  let amount = raw;
  if (c.exposed > 0) amount = Math.floor(amount * 1.5);
  const blocked = Math.min(c.block, amount);
  c.block -= blocked;
  amount -= blocked;
  run.hp -= amount;
  c.floaters.push({ target: "player", text: amount > 0 ? `-${amount}` : "Blocked", kind: "hurt" });
  return amount;
}

export const aliveFoes = (run) => run.combat.foes.filter((f) => f.hp > 0);
export const cardNeedsTarget = (card) => {
  const fx = cardFx(card);
  return !fx.allEnemies && !fx.randomHits &&
    (fx.dmg !== undefined || fx.ink !== undefined || fx.exposed !== undefined || fx.dmgDiscard !== undefined);
};

export function playCard(run, card, target) {
  const c = run.combat;
  const def = cardDef(card);
  if (c.over || def.cost > c.energy || !c.hand.includes(card)) return false;
  c.energy -= def.cost;
  c.hand = c.hand.filter((h) => h !== card);
  run.stats.cardsPlayed++;
  const fx = cardFx(card);
  const targets = fx.allEnemies ? aliveFoes(run) : target ? [target] : [];

  if (fx.dmg !== undefined || fx.dmgDiscard !== undefined) {
    let base = fx.dmgDiscard !== undefined ? Math.min(fx.dmgDiscard, c.discardPile.length) : fx.dmg;
    base += c.strength;
    if (c.weak > 0) base = Math.floor(base * 0.75);
    if (c.firstAttackBonus && def.type === "attack") { base += c.firstAttackBonus; c.firstAttackBonus = 0; }
    if (fx.randomHits) {
      for (let i = 0; i < fx.randomHits && aliveFoes(run).length; i++) {
        damageFoe(run, run.rng.pick(aliveFoes(run)), base);
      }
    } else {
      for (const foe of targets) {
        for (let h = 0; h < (fx.hits || 1); h++) if (foe.hp > 0) damageFoe(run, foe, base);
      }
    }
  }
  for (const foe of targets) {
    if (fx.ink) foe.ink += fx.ink;
    if (fx.exposed) foe.exposed += fx.exposed;
  }
  if (fx.weak) for (const foe of targets.length ? targets : aliveFoes(run)) foe.weak += fx.weak;
  if (fx.block) c.block += fx.block + c.dexterity;
  if (fx.energy) c.energy += fx.energy;
  if (fx.energyNext) c.energyNext += fx.energyNext;
  if (fx.heal) run.hp = Math.min(run.maxHp, run.hp + fx.heal);
  if (fx.gold) gainGold(run, fx.gold);
  if (fx.strength) c.strength += fx.strength;
  if (fx.dexterity) c.dexterity += fx.dexterity;
  if (fx.thorns) c.thorns += fx.thorns;
  if (fx.powerDraw) c.powerDraw += fx.powerDraw;
  if (fx.powerEnergy) c.powerEnergy += fx.powerEnergy;
  if (fx.echo && c.hand.length) c.hand.push(makeCard(run.rng.pick(c.hand).id, run.rng.pick(c.hand).upgraded));
  if (fx.draw) drawCards(run, fx.draw);
  if (fx.discardRandom && c.hand.length) {
    const [gone] = c.hand.splice(run.rng.int(0, c.hand.length - 1), 1);
    c.discardPile.push(gone);
  }
  if (fx.exhaustSelf || def.type === "power") c.exhaustPile.push(card);
  else c.discardPile.push(card);
  c.selected = null;
  checkCombatEnd(run);
  return true;
}

export function endTurn(run) {
  const c = run.combat;
  if (c.over) return;
  c.discardPile.push(...c.hand);
  c.hand = [];
  c.selected = null;
  // Foes act on their telegraphed intents.
  for (const foe of aliveFoes(run)) {
    if (foe.ink > 0) { foe.hp -= foe.ink; c.floaters.push({ target: foe, text: `Ink -${foe.ink}`, kind: "ink" }); foe.ink = Math.max(0, foe.ink - 1); }
    if (foe.hp <= 0) continue;
    const m = foe.intent;
    if (m.kind === "attack") {
      let per = m.dmg + foe.strength;
      if (foe.weak > 0) per = Math.floor(per * 0.75);
      for (let h = 0; h < (m.hits || 1); h++) {
        damagePlayer(run, Math.max(0, per));
        if (c.thorns) foe.hp -= c.thorns;
        if (run.hp <= 0) break;
      }
      if (m.goldSteal) run.gold = Math.max(0, run.gold - m.goldSteal);
      if (m.exposed) c.exposed += m.exposed;
    } else if (m.kind === "block") foe.block += m.block;
    else if (m.kind === "buff") foe.strength += m.strength;
    else if (m.kind === "debuff") {
      if (m.weak) c.weak += m.weak;
      if (m.exposed) c.exposed += m.exposed;
    }
    if (run.hp <= 0) break;
  }
  if (checkCombatEnd(run)) return;
  // New turn.
  c.turn++;
  c.block = 0;
  for (const foe of c.foes) {
    foe.block = 0;
    if (foe.exposed > 0) foe.exposed--;
    if (foe.weak > 0) foe.weak--;
    if (foe.hp > 0) rollIntent(run, foe);
  }
  if (c.exposed > 0) c.exposed--;
  if (c.weak > 0) c.weak--;
  c.energy = c.maxEnergy + c.powerEnergy + c.energyNext;
  c.energyNext = 0;
  drawCards(run, 5 + c.powerDraw);
}

export function checkCombatEnd(run) {
  const c = run.combat;
  if (!c || c.over) return true;
  if (run.hp <= 0) {
    run.hp = 0;
    c.over = true;
    run.screen = "defeat";
    return true;
  }
  if (!aliveFoes(run).length) {
    c.over = true;
    run.stats.combatsWon++;
    if (run.charms.includes("kettle")) run.hp = Math.min(run.maxHp, run.hp + 4);
    const elite = c.nodeType === "elite";
    const boss = c.nodeType === "boss";
    const gold = gainGold(run, boss ? 0 : run.rng.int(elite ? 55 : 14, elite ? 80 : 30));
    run.reward = {
      choices: boss ? [] : rewardChoices(run, elite),
      gold, elite, boss,
      charm: elite ? randomCharm(run) : null,
    };
    run.screen = boss ? "victory" : "reward";
    return true;
  }
  return false;
}

// ---------------- rooms ----------------

export function enterNode(run, node) {
  run.at = node.id;
  run.floor = node.floor;
  node.done = true;
  run.stats.floorsCleared = Math.max(run.stats.floorsCleared, node.floor);
  run.message = "";
  if (node.type === "battle" || node.type === "elite" || node.type === "boss") startCombat(run, node.type);
  else if (node.type === "rest") run.screen = "rest";
  else if (node.type === "shop") { run.shop = makeShop(run); run.screen = "shop"; }
  else if (node.type === "event") { run.event = run.rng.pick(EVENTS); run.screen = "event"; }
  else run.screen = "map";
}

export function makeShop(run) {
  const cards = run.rng.shuffle(REWARD_POOL).slice(0, 4).map((id) => ({
    id, price: CARDS[id].rarity === "rare" ? 150 : CARDS[id].rarity === "uncommon" ? 90 : 55,
    sold: false,
  }));
  const charmPool = CHARM_POOL.filter((c) => !run.charms.includes(c));
  return {
    cards,
    charm: charmPool.length ? { id: run.rng.pick(charmPool), price: 160, sold: false } : null,
    removePrice: 75, removed: false,
  };
}

export function applyEvent(run, fx) {
  switch (fx) {
    case "charmHurt": run.hp -= 6; run.message = `A new charm clicks onto your satchel: ${randomCharm(run) || "nothing — it was empty"}.`; break;
    case "offerHeal":
      if (run.gold >= 30) { run.gold -= 30; run.hp = Math.min(run.maxHp, run.hp + 12); run.message = "The shrine accepts. Warmth, like a letter read twice."; }
      else run.message = "Not enough gold. The parcels pretend not to notice.";
      break;
    case "removeCard": run.screen = "remove"; return;
    case "goldHurt": run.hp -= 5; run.message = `You pole through fog and pocket ${gainGold(run, 45)} gold.`; break;
    case "upgradeRandom": {
      const plain = run.deck.filter((c) => !c.upgraded);
      if (plain.length) { const c = run.rng.pick(plain); c.upgraded = true; run.message = `${cardName(c)} — upgraded by the long road.`; }
      break;
    }
    case "rareHurt": {
      run.hp -= 8;
      const rare = REWARD_POOL.filter((id) => CARDS[id].rarity === "rare");
      const id = run.rng.pick(rare);
      run.deck.push(makeCard(id));
      run.message = `${CARDS[id].name} joins your deck. The slot bites, a little.`;
      break;
    }
    case "maxHp": run.maxHp += 5; run.hp += 5; run.message = "You understand the system now. +5 max HP."; break;
    case "healSmall": run.hp = Math.min(run.maxHp, run.hp + 6); run.message = "You back away. Your heart slows. +6 HP."; break;
    default: run.message = "The route continues.";
  }
  if (run.hp <= 0) { run.hp = 0; run.screen = "defeat"; }
  else run.screen = "map";
}
