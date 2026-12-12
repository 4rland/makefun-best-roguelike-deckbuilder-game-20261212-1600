// Postmark Odyssey — card, charm, foe and event data.
// Every name, creature and mechanism here is original to this game: you are a
// sky-courier carrying one undeliverable letter across a chain of floating
// post towns. Cards are stamps, parcels and route tricks; "charms" are the
// brass fittings bolted to your mail satchel.

export const CARD_TYPES = { attack: "Strike", skill: "Route", power: "Standing Order" };

// fx keys understood by the engine:
//   dmg, hits, block, draw, energy, ink (damage over time), exposed (+50% dmg taken),
//   weak (-25% dmg dealt), strength, dexterity, heal, gold, exhaustSelf,
//   allEnemies, randomHits, retainBlock, thorns, regen, maxHp, copyHand (echo)
export const CARDS = {
  // ---- starter deck ----
  stampStrike: { name: "Stamp Strike", cost: 1, type: "attack", rarity: "starter", icon: "stamp",
    text: "Deal 6 damage.", fx: { dmg: 6 }, up: { dmg: 9 }, upText: "Deal 9 damage." },
  parcelGuard: { name: "Parcel Guard", cost: 1, type: "skill", rarity: "starter", icon: "parcel",
    text: "Gain 5 Block.", fx: { block: 5 }, up: { block: 8 }, upText: "Gain 8 Block." },
  tailwind: { name: "Tailwind", cost: 0, type: "skill", rarity: "starter", icon: "wind",
    text: "Draw 1 card.", fx: { draw: 1 }, up: { draw: 2 }, upText: "Draw 2 cards." },
  heavyParcel: { name: "Heavy Parcel", cost: 2, type: "attack", rarity: "starter", icon: "crate",
    text: "Deal 13 damage.", fx: { dmg: 13 }, up: { dmg: 17 }, upText: "Deal 17 damage." },

  // ---- common ----
  twinPostage: { name: "Twin Postage", cost: 1, type: "attack", rarity: "common", icon: "stamp2",
    text: "Deal 4 damage twice.", fx: { dmg: 4, hits: 2 }, up: { dmg: 5, hits: 2 }, upText: "Deal 5 damage twice." },
  waxSeal: { name: "Wax Seal", cost: 1, type: "skill", rarity: "common", icon: "seal",
    text: "Gain 7 Block. Draw 1 card.", fx: { block: 7, draw: 1 }, up: { block: 10, draw: 1 }, upText: "Gain 10 Block. Draw 1 card." },
  inkSplash: { name: "Ink Splash", cost: 1, type: "attack", rarity: "common", icon: "ink",
    text: "Deal 3 damage. Apply 3 Ink.", fx: { dmg: 3, ink: 3 }, up: { dmg: 4, ink: 5 }, upText: "Deal 4 damage. Apply 5 Ink." },
  openEnvelope: { name: "Open Envelope", cost: 1, type: "attack", rarity: "common", icon: "letter",
    text: "Deal 7 damage. The foe is Exposed for 1 turn.", fx: { dmg: 7, exposed: 1 },
    up: { dmg: 9, exposed: 2 }, upText: "Deal 9 damage. The foe is Exposed for 2 turns." },
  reroute: { name: "Reroute", cost: 1, type: "skill", rarity: "common", icon: "route",
    text: "Gain 4 Block. Gain 1 Energy next turn.", fx: { block: 4, energyNext: 1 },
    up: { block: 7, energyNext: 1 }, upText: "Gain 7 Block. Gain 1 Energy next turn." },
  paperCut: { name: "Paper Cut", cost: 0, type: "attack", rarity: "common", icon: "cut",
    text: "Deal 4 damage.", fx: { dmg: 4 }, up: { dmg: 6 }, upText: "Deal 6 damage." },
  sortTheMail: { name: "Sort the Mail", cost: 1, type: "skill", rarity: "common", icon: "sort",
    text: "Draw 2 cards. Discard 1 at random.", fx: { draw: 2, discardRandom: 1 },
    up: { draw: 3, discardRandom: 1 }, upText: "Draw 3 cards. Discard 1 at random." },
  keroseneLamp: { name: "Kerosene Lamp", cost: 1, type: "skill", rarity: "common", icon: "lamp",
    text: "All foes are Weak for 1 turn.", fx: { weak: 1, allEnemies: true },
    up: { weak: 2, allEnemies: true }, upText: "All foes are Weak for 2 turns." },

  // ---- uncommon ----
  expressDelivery: { name: "Express Delivery", cost: 2, type: "attack", rarity: "uncommon", icon: "rocket",
    text: "Deal 11 damage. Draw 1 card.", fx: { dmg: 11, draw: 1 }, up: { dmg: 15, draw: 1 }, upText: "Deal 15 damage. Draw 1 card." },
  registeredMail: { name: "Registered Mail", cost: 2, type: "skill", rarity: "uncommon", icon: "shield",
    text: "Gain 13 Block.", fx: { block: 13 }, up: { block: 17 }, upText: "Gain 17 Block." },
  letterBomb: { name: "Confetti Parcel", cost: 2, type: "attack", rarity: "uncommon", icon: "burst",
    text: "Deal 8 damage to ALL foes.", fx: { dmg: 8, allEnemies: true },
    up: { dmg: 11, allEnemies: true }, upText: "Deal 11 damage to ALL foes." },
  carbonCopy: { name: "Carbon Copy", cost: 1, type: "skill", rarity: "uncommon", icon: "copy",
    text: "Echo: add a copy of a random card in hand.", fx: { echo: 1 }, up: { echo: 1, draw: 1 },
    upText: "Echo: add a copy of a random card in hand. Draw 1." },
  nightShift: { name: "Night Shift", cost: 1, type: "power", rarity: "uncommon", icon: "moon",
    text: "Standing Order: draw 1 extra card each turn.", fx: { powerDraw: 1 },
    up: { powerDraw: 1, draw: 2 }, upText: "Standing Order: draw 1 extra card each turn. Draw 2 now." },
  brassKnuckles: { name: "Brass Post Horn", cost: 1, type: "power", rarity: "uncommon", icon: "horn",
    text: "Standing Order: gain 2 Strength.", fx: { strength: 2 }, up: { strength: 3 }, upText: "Standing Order: gain 3 Strength." },
  paddedSatchel: { name: "Padded Satchel", cost: 1, type: "power", rarity: "uncommon", icon: "bag",
    text: "Standing Order: gain 2 Dexterity.", fx: { dexterity: 2 }, up: { dexterity: 3 }, upText: "Standing Order: gain 3 Dexterity." },
  deadLetter: { name: "Dead Letter", cost: 1, type: "attack", rarity: "uncommon", icon: "ghost",
    text: "Deal damage equal to your discard pile (max 18).", fx: { dmgDiscard: 18 },
    up: { dmgDiscard: 26 }, upText: "Deal damage equal to your discard pile (max 26)." },
  postageDue: { name: "Postage Due", cost: 1, type: "attack", rarity: "uncommon", icon: "coin",
    text: "Deal 8 damage. Gain 6 gold.", fx: { dmg: 8, gold: 6 }, up: { dmg: 11, gold: 9 }, upText: "Deal 11 damage. Gain 9 gold." },
  secondClass: { name: "Second-Class Post", cost: 0, type: "skill", rarity: "uncommon", icon: "snail",
    text: "Gain 3 Block and 1 Energy. Exhaust.", fx: { block: 3, energy: 1, exhaustSelf: true },
    up: { block: 5, energy: 1, exhaustSelf: true }, upText: "Gain 5 Block and 1 Energy. Exhaust." },

  // ---- rare ----
  airMail: { name: "Air Mail!", cost: 3, type: "attack", rarity: "rare", icon: "plane",
    text: "Deal 24 damage. Draw 2 cards.", fx: { dmg: 24, draw: 2 }, up: { dmg: 32, draw: 2 }, upText: "Deal 32 damage. Draw 2 cards." },
  grandSortingOffice: { name: "Grand Sorting Office", cost: 2, type: "power", rarity: "rare", icon: "office",
    text: "Standing Order: gain 1 Energy each turn.", fx: { powerEnergy: 1 },
    up: { powerEnergy: 1, draw: 2 }, upText: "Standing Order: gain 1 Energy each turn. Draw 2 now." },
  returnToSender: { name: "Return to Sender", cost: 2, type: "skill", rarity: "rare", icon: "return",
    text: "Gain 8 Block. Thorns 6 this combat.", fx: { block: 8, thorns: 6 },
    up: { block: 12, thorns: 9 }, upText: "Gain 12 Block. Thorns 9 this combat." },
  firstDayCover: { name: "First-Day Cover", cost: 1, type: "skill", rarity: "rare", icon: "cover",
    text: "Heal 7. Gain 5 Block. Exhaust.", fx: { heal: 7, block: 5, exhaustSelf: true },
    up: { heal: 11, block: 7, exhaustSelf: true }, upText: "Heal 11. Gain 7 Block. Exhaust." },
  avalancheOfMail: { name: "Avalanche of Mail", cost: 3, type: "attack", rarity: "rare", icon: "avalanche",
    text: "Deal 5 damage to random foes 5 times.", fx: { dmg: 5, randomHits: 5 },
    up: { dmg: 6, randomHits: 6 }, upText: "Deal 6 damage to random foes 6 times." },
  theUndeliverable: { name: "The Undeliverable", cost: 2, type: "attack", rarity: "rare", icon: "letter",
    text: "Deal 10 damage. Apply 6 Ink and Exposed 2.", fx: { dmg: 10, ink: 6, exposed: 2 },
    up: { dmg: 13, ink: 9, exposed: 2 }, upText: "Deal 13 damage. Apply 9 Ink and Exposed 2." },
};

export const REWARD_POOL = Object.keys(CARDS).filter((id) => CARDS[id].rarity !== "starter");

export const CHARMS = {
  brassCompass: { name: "Brass Compass", icon: "compass", text: "Start each combat with 6 Block." },
  spareStamp: { name: "Spare Stamp", icon: "stamp", text: "Draw 1 extra card on turn 1." },
  kettle: { name: "Courier's Kettle", icon: "kettle", text: "Heal 4 after every combat." },
  redString: { name: "Red String", icon: "string", text: "Your first attack each combat deals +4 damage." },
  luckyPostmark: { name: "Lucky Postmark", icon: "postmark", text: "Gain 25% more gold." },
  waxedCanvas: { name: "Waxed Canvas", icon: "canvas", text: "+8 max HP. Gain 1 Dexterity in combat." },
  tinWhistle: { name: "Tin Whistle", icon: "whistle", text: "Start each combat with 1 extra Energy." },
  magnifier: { name: "Sorting Magnifier", icon: "glass", text: "Card rewards offer 4 choices instead of 3." },
};
export const CHARM_POOL = Object.keys(CHARMS);

// Foes of the sky-post route. moves: weighted intents the engine picks from;
// kind: attack | attackMulti | block | buff | debuff | summon handled by boss script.
export const FOES = {
  parcelImp: { name: "Parcel Imp", hp: [18, 22], art: "imp", moves: [
    { kind: "attack", dmg: 6, label: "Nips your satchel" },
    { kind: "attack", dmg: 4, hits: 2, label: "Double nip" },
    { kind: "debuff", weak: 1, label: "Tangles your route" } ] },
  tollGull: { name: "Toll Gull", hp: [22, 27], art: "gull", moves: [
    { kind: "attack", dmg: 8, label: "Demands a toll" },
    { kind: "block", block: 8, label: "Perches and preens" },
    { kind: "attack", dmg: 5, goldSteal: 5, label: "Snatches coins" } ] },
  misfiledGolem: { name: "Misfiled Golem", hp: [34, 40], art: "golem", moves: [
    { kind: "attack", dmg: 11, label: "Alphabetical slam" },
    { kind: "buff", strength: 2, label: "Re-files itself" },
    { kind: "attack", dmg: 7, label: "Paperweight drop" } ] },
  inkSquid: { name: "Inkwell Squid", hp: [24, 29], art: "squid", moves: [
    { kind: "attack", dmg: 6, inkSelf: 0, label: "Ink jet" },
    { kind: "debuff", exposed: 1, label: "Blots your map" },
    { kind: "attack", dmg: 9, label: "Tentacle postmark" } ] },
  stampCollector: { name: "The Stamp Collector", hp: [30, 36], art: "collector", elite: true, moves: [
    { kind: "attack", dmg: 12, label: "Appraises you, roughly" },
    { kind: "block", block: 12, label: "Mounts a rare stamp" },
    { kind: "attack", dmg: 6, hits: 2, label: "Tweezers! Tweezers!" },
    { kind: "buff", strength: 3, label: "Completes a set" } ] },
  weatherVane: { name: "Runaway Weather Vane", hp: [26, 31], art: "vane", moves: [
    { kind: "attack", dmg: 5, hits: 3, label: "Spins in a gale" },
    { kind: "debuff", weak: 2, label: "Headwind" },
    { kind: "attack", dmg: 10, label: "North-pointing jab" } ] },
  parcelMimic: { name: "Parcel Mimic", hp: [28, 34], art: "mimic", moves: [
    { kind: "attack", dmg: 10, label: "It was never a parcel" },
    { kind: "block", block: 10, label: "Re-tapes itself" },
    { kind: "attack", dmg: 7, exposed: 1, label: "Fragile — this side up" } ] },
  postmasterGeneral: { name: "The Postmaster General", hp: [118, 118], art: "boss", boss: true, moves: [
    { kind: "attack", dmg: 14, label: "FINAL NOTICE" },
    { kind: "attack", dmg: 7, hits: 3, label: "Triplicate forms" },
    { kind: "block", block: 16, label: "Behind the counter" },
    { kind: "buff", strength: 3, label: "Raises postage" },
    { kind: "debuff", weak: 2, exposed: 1, label: "Insufficient address" } ] },
};

export const ENCOUNTERS = {
  early: [["parcelImp"], ["tollGull"], ["parcelImp", "parcelImp"], ["inkSquid"], ["tollGull", "parcelImp"]],
  mid: [["misfiledGolem"], ["weatherVane", "tollGull"], ["parcelMimic"], ["inkSquid", "inkSquid"], ["misfiledGolem", "parcelImp"]],
  late: [["weatherVane", "inkSquid"], ["parcelMimic", "tollGull"], ["misfiledGolem", "weatherVane"], ["inkSquid", "parcelMimic", "parcelImp"]],
  elite: [["stampCollector"], ["stampCollector", "parcelImp"]],
  boss: [["postmasterGeneral"]],
};

export const EVENTS = [
  { id: "shrine", title: "Shrine of Lost Parcels", art: "shrine",
    body: "A thousand undelivered parcels lean against a brass shrine. One is humming. One is addressed, impossibly, to you.",
    choices: [
      { label: "Open yours", hint: "Gain a random charm. Lose 6 HP.", fx: "charmHurt" },
      { label: "Leave an offering", hint: "Pay 30 gold. Heal 12.", fx: "offerHeal" },
      { label: "Walk on", hint: "Nothing happens. The humming fades.", fx: "none" } ] },
  { id: "ferry", title: "The Cloud Ferry", art: "ferry",
    body: "The ferryman poles a raft of compressed fog. \"One fare,\" she says, \"paid in memories of routes not taken.\"",
    choices: [
      { label: "Pay the fare", hint: "Remove a card from your deck.", fx: "removeCard" },
      { label: "Help pole", hint: "Gain 45 gold. Lose 5 HP.", fx: "goldHurt" },
      { label: "Take the long way", hint: "Upgrade a random card.", fx: "upgradeRandom" } ] },
  { id: "sorting", title: "Midnight Sorting Office", art: "office",
    body: "No staff. No clocks. Yet the pigeonholes sort themselves, and one slot glows with your name in fresh ink.",
    choices: [
      { label: "Reach in", hint: "Gain a rare card. Take 8 damage.", fx: "rareHurt" },
      { label: "Study the system", hint: "Gain 5 max HP.", fx: "maxHp" },
      { label: "Back away slowly", hint: "Heal 6.", fx: "healSmall" } ] },
];

export const NODE_META = {
  battle: { icon: "⚔", label: "Route Ambush" },
  elite: { icon: "★", label: "Elite Collector" },
  rest: { icon: "☕", label: "Waystation Rest" },
  shop: { icon: "✉", label: "Stamp Market" },
  event: { icon: "?", label: "Strange Postmark" },
  boss: { icon: "♛", label: "The Postmaster General" },
  start: { icon: "⌂", label: "Home Post Town" },
};
