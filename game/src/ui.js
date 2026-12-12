// Postmark Odyssey — rendering. One render(run) paints the current screen
// into #app; main.js owns input via data-action attributes. Layout is a
// 1280x800 stage so screenshots read clearly at contact-sheet size.
import { CARDS, CARD_TYPES, CHARMS, NODE_META } from "./data.js";
import { cardDef, cardName, cardText, intentText, nodeById, reachable } from "./engine.js";
import { courierSvg, foeSvg, glyph, skyBackdrop } from "./art.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function cardHtml(card, opts = {}) {
  const def = cardDef(card);
  const classes = ["card", `rarity-${def.rarity}`, `type-${def.type}`];
  if (opts.selected) classes.push("selected");
  if (opts.unplayable) classes.push("unplayable");
  if (opts.small) classes.push("small");
  const action = opts.action ? `data-action="${opts.action}" data-uid="${card.uid}" data-id="${card.id}"` : "";
  const key = opts.keyLabel ? `<span class="card-key">${opts.keyLabel}</span>` : "";
  return `<button class="${classes.join(" ")}" ${action} ${opts.disabled ? "disabled" : ""}
    aria-label="${esc(cardName(card))}, cost ${def.cost}. ${esc(cardText(card))}">
    <span class="card-cost">${def.cost}</span>${key}
    <span class="card-art">${glyph(def.icon)}</span>
    <span class="card-name">${esc(cardName(card))}</span>
    <span class="card-type">${CARD_TYPES[def.type]} · ${def.rarity}</span>
    <span class="card-text">${esc(cardText(card))}</span>
  </button>`;
}

function charmRow(run) {
  if (!run.charms.length) return `<span class="charm-empty">No charms yet — elites carry them</span>`;
  return run.charms.map((id) =>
    `<span class="charm" title="${esc(CHARMS[id].name)}: ${esc(CHARMS[id].text)}">${glyph(CHARMS[id].icon)} ${esc(CHARMS[id].name)}</span>`).join("");
}

function topBar(run, extra = "") {
  return `<header class="topbar">
    <span class="brand">✉ POSTMARK ODYSSEY</span>
    <span class="pill hp-pill">♥ ${run.hp}/${run.maxHp} HP</span>
    <span class="pill gold-pill">¢ ${run.gold} gold</span>
    <span class="pill">Floor ${Math.max(1, run.floor + 1)}/12</span>
    <button class="pill btn" data-action="deck">🂠 Deck (${run.deck.length})</button>
    <span class="pill seed-pill">Seed ${esc(run.seed)}</span>
    ${extra}
    <button class="pill btn" data-action="mute" aria-label="Toggle sound">♪</button>
  </header>
  <div class="charmbar">${charmRow(run)}</div>`;
}

function statusChips(entity, isPlayer = false) {
  const chips = [];
  if (entity.block > 0) chips.push(`<span class="chip block">🛡 Block ${entity.block}</span>`);
  if (entity.strength) chips.push(`<span class="chip buff">⬆ Strength ${entity.strength}</span>`);
  if (isPlayer && entity.dexterity) chips.push(`<span class="chip buff">⬆ Dexterity ${entity.dexterity}</span>`);
  if (isPlayer && entity.thorns) chips.push(`<span class="chip buff">✸ Thorns ${entity.thorns}</span>`);
  if (entity.ink > 0) chips.push(`<span class="chip ink">✒ Ink ${entity.ink}</span>`);
  if (entity.exposed > 0) chips.push(`<span class="chip debuff">◎ Exposed ${entity.exposed}</span>`);
  if (entity.weak > 0) chips.push(`<span class="chip debuff">≋ Weak ${entity.weak}</span>`);
  return chips.length ? `<div class="chips">${chips.join("")}</div>` : "";
}

function hpBar(hp, max, cls = "") {
  const pct = Math.max(0, Math.min(100, (hp / max) * 100));
  return `<div class="hpbar ${cls}"><div class="hpfill" style="width:${pct}%"></div><span>${Math.max(0, hp)}/${max}</span></div>`;
}

function combatScreen(run) {
  const c = run.combat;
  const foes = c.foes.map((foe, i) => {
    const dead = foe.hp <= 0;
    const targetable = c.selected && !dead;
    return `<div class="foe ${dead ? "dead" : ""} ${targetable ? "targetable" : ""}"
        ${targetable ? `data-action="target" data-foe="${i}" role="button" tabindex="0"` : ""}>
      <div class="intent" title="${esc(foe.intent?.label || "")}">
        <span class="intent-label">INTENT</span>
        <span class="intent-value">${dead ? "✕" : intentText(foe)}</span>
        <span class="intent-move">${dead ? "Delivered." : esc(foe.intent?.label || "")}</span>
      </div>
      ${foeSvg(foe.art, "foe-art")}
      <div class="foe-name">${esc(foe.name)}${foe.elite ? " ★" : ""}${foe.boss ? " ♛" : ""}</div>
      ${hpBar(foe.hp, foe.maxHp, "foe-hp")}
      ${statusChips(foe)}
    </div>`;
  }).join("");

  const hand = c.hand.map((card, i) => cardHtml(card, {
    action: "card", keyLabel: i + 1,
    selected: c.selected === card,
    unplayable: cardDef(card).cost > c.energy,
  })).join("");

  const hint = c.selected
    ? `Choose a target for ${esc(cardName(c.selected))} — or click the card again to cancel.`
    : "Click a card (or press 1–9), then a foe. Enter ends your turn.";

  return `${topBar(run)}
  <main class="combat">
    <section class="arena">
      <div class="hero">
        ${courierSvg("hero-art")}
        <div class="foe-name">You — Sky-Courier</div>
        ${hpBar(run.hp, run.maxHp, "hero-hp")}
        ${statusChips(c, true)}
      </div>
      <div class="versus">TURN ${c.turn}</div>
      <div class="foes">${foes}</div>
    </section>
    ${run.message ? `<div class="banner">${esc(run.message)}</div>` : ""}
    <section class="handzone">
      <div class="energy-orb" aria-label="Energy ${c.energy} of ${c.maxEnergy + c.powerEnergy}">
        <span class="energy-num">${c.energy}</span>
        <span class="energy-label">ENERGY</span>
      </div>
      <div class="pile" title="Draw pile"><span class="pile-count">${c.drawPile.length}</span><span>DECK</span></div>
      <div class="hand">${hand || `<div class="empty-hand">Hand empty — end your turn.</div>`}</div>
      <div class="pile discard" title="Discard pile"><span class="pile-count">${c.discardPile.length}</span><span>DISCARD</span></div>
      <button class="end-turn" data-action="end-turn">END<br>TURN ⏎</button>
    </section>
    <div class="hint">${hint}</div>
  </main>`;
}

function mapScreen(run) {
  const here = nodeById(run, run.at);
  const canGo = new Set(reachable(run).map((n) => n.id));
  const W = 760, H = 560;
  const pos = (node) => {
    const row = run.map[node.floor];
    const x = row.length === 1 ? W / 2 : 90 + (node.index / (row.length - 1)) * (W - 180);
    const y = H - 34 - node.floor * ((H - 68) / 11);
    return { x, y };
  };
  let edges = "";
  for (const row of run.map) for (const node of row) for (const nextId of node.next) {
    const a = pos(node), b = pos(nodeById(run, nextId));
    const live = node.id === run.at;
    edges += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="edge ${live ? "live" : ""}"/>`;
  }
  let nodes = "";
  for (const row of run.map) for (const node of row) {
    const p = pos(node);
    const meta = NODE_META[node.type];
    const state = node.id === run.at ? "here" : canGo.has(node.id) ? "open" : node.done ? "done" : "locked";
    nodes += `<g class="map-node ${state} type-${node.type}" transform="translate(${p.x},${p.y})"
        ${state === "open" ? `data-action="node" data-node="${node.id}" role="button" tabindex="0"` : ""}>
      <circle r="21"/><text class="node-icon" y="7">${meta.icon}</text>
      ${state === "here" ? `<text class="node-you" y="-30">YOU</text>` : ""}
      ${node.type === "boss" ? `<text class="node-boss" y="40">POSTMASTER GENERAL</text>` : ""}
    </g>`;
  }
  const legend = ["battle", "elite", "rest", "shop", "event", "boss"]
    .map((t) => `<div class="legend-row"><span class="legend-icon type-${t}">${NODE_META[t].icon}</span> ${NODE_META[t].label}</div>`).join("");
  return `${topBar(run)}
  <main class="map-layout">
    <section class="panel map-panel">
      <h2>THE SKY-ROUTE — CHOOSE YOUR NEXT ROOM</h2>
      <svg class="map-svg" viewBox="0 0 ${W} ${H}">${edges}${nodes}</svg>
    </section>
    <aside class="panel side-panel">
      <h3>Route legend</h3>${legend}
      <h3>Your satchel</h3>
      <p>♥ ${run.hp}/${run.maxHp} · ¢ ${run.gold} · 🂠 ${run.deck.length} cards</p>
      <p class="small">Every road ends at the Postmaster General on floor 12. Beat him to deliver the letter — or fall, and the route reshuffles.</p>
      ${run.message ? `<div class="banner">${esc(run.message)}</div>` : ""}
      <button class="big-btn" data-action="deck">View deck</button>
    </aside>
  </main>`;
}

function rewardScreen(run) {
  const r = run.reward;
  const choices = r.choices.map((id) => cardHtml({ uid: 0, id, upgraded: false }, { action: "reward-card" })).join("");
  return `${topBar(run)}
  <main class="center-layout">
    <section class="panel wide-panel">
      <h2>${r.elite ? "★ ELITE DELIVERED!" : "✉ ROUTE CLEARED!"}</h2>
      <p class="reward-line">You pocket <b>¢ ${r.gold} gold</b>${r.charm ? ` and bolt on a charm: <b>${esc(CHARMS[r.charm].name)}</b> — ${esc(CHARMS[r.charm].text)}` : ""}.</p>
      <h3>CHOOSE A CARD FOR YOUR DECK</h3>
      <div class="choice-row">${choices}</div>
      <button class="big-btn ghost" data-action="reward-skip">Skip — keep the deck lean</button>
    </section>
  </main>`;
}

function restScreen(run) {
  const upgradable = run.deck.filter((c) => !c.upgraded);
  return `${topBar(run)}
  <main class="center-layout"><section class="panel wide-panel">
    <h2>☕ WAYSTATION REST</h2>
    <p class="reward-line">A kettle, a bench, a view of three floating towns. The letter can wait an hour.</p>
    <div class="choice-row">
      <button class="room-choice" data-action="rest-heal"><span class="room-icon">♥</span><b>Sleep</b><span>Heal ${Math.floor(run.maxHp * 0.3)} HP (30% of max)</span></button>
      <button class="room-choice" data-action="rest-upgrade" ${upgradable.length ? "" : "disabled"}><span class="room-icon">⬆</span><b>Re-stamp a card</b><span>Upgrade one card permanently</span></button>
    </div>
  </section></main>`;
}

function upgradeScreen(run) {
  const cards = run.deck.filter((c) => !c.upgraded)
    .map((card) => cardHtml(card, { action: "upgrade-card", small: true })).join("");
  return `${topBar(run)}
  <main class="center-layout"><section class="panel wide-panel scroll-panel">
    <h2>⬆ CHOOSE A CARD TO UPGRADE</h2>
    <div class="deck-grid">${cards}</div>
  </section></main>`;
}

function removeScreen(run) {
  const cards = run.deck.map((card) => cardHtml(card, { action: "remove-card", small: true })).join("");
  return `${topBar(run)}
  <main class="center-layout"><section class="panel wide-panel scroll-panel">
    <h2>✂ CHOOSE A CARD TO REMOVE FROM YOUR DECK</h2>
    <div class="deck-grid">${cards}</div>
  </section></main>`;
}

function shopScreen(run) {
  const s = run.shop;
  const cards = s.cards.map((item, i) => `
    <div class="shop-item">
      ${cardHtml({ uid: 0, id: item.id, upgraded: false }, { small: true })}
      <button class="price-btn" data-action="buy-card" data-index="${i}" ${item.sold || run.gold < item.price ? "disabled" : ""}>
        ${item.sold ? "SOLD" : `¢ ${item.price}`}</button>
    </div>`).join("");
  const charm = s.charm ? `<div class="shop-item charm-item">
      <div class="charm-card"><span class="card-art">${glyph(CHARMS[s.charm.id].icon)}</span>
      <b>${esc(CHARMS[s.charm.id].name)}</b><span>${esc(CHARMS[s.charm.id].text)}</span></div>
      <button class="price-btn" data-action="buy-charm" ${s.charm.sold || run.gold < s.charm.price ? "disabled" : ""}>
        ${s.charm.sold ? "SOLD" : `¢ ${s.charm.price}`}</button></div>` : "";
  return `${topBar(run)}
  <main class="center-layout"><section class="panel wide-panel">
    <h2>✉ THE STAMP MARKET</h2>
    <p class="reward-line">“Fresh stamps, honest prices, no refunds on destiny.” You carry <b>¢ ${run.gold}</b>.</p>
    <div class="choice-row shop-row">${cards}${charm}</div>
    <div class="shop-actions">
      <button class="big-btn ghost" data-action="buy-remove" ${s.removed || run.gold < s.removePrice ? "disabled" : ""}>
        ✂ Remove a card — ¢ ${s.removePrice}${s.removed ? " (done)" : ""}</button>
      <button class="big-btn" data-action="leave-shop">Leave market →</button>
    </div>
  </section></main>`;
}

function eventScreen(run) {
  const ev = run.event;
  const choices = ev.choices.map((choice, i) => `
    <button class="room-choice event-choice" data-action="event-choice" data-index="${i}">
      <b>${esc(choice.label)}</b><span>${esc(choice.hint)}</span></button>`).join("");
  return `${topBar(run)}
  <main class="center-layout"><section class="panel wide-panel">
    <h2>? ${esc(ev.title).toUpperCase()}</h2>
    <p class="event-body">${esc(ev.body)}</p>
    <div class="choice-row">${choices}</div>
  </section></main>`;
}

function deckScreen(run) {
  const sorted = [...run.deck].sort((a, b) => CARDS[a.id].cost - CARDS[b.id].cost || a.id.localeCompare(b.id));
  const cards = sorted.map((card) => cardHtml(card, { small: true })).join("");
  return `${topBar(run)}
  <main class="center-layout"><section class="panel wide-panel scroll-panel">
    <h2>🂠 YOUR DECK — ${run.deck.length} CARDS</h2>
    <div class="deck-grid">${cards}</div>
    <button class="big-btn" data-action="close-deck">Back</button>
  </section></main>`;
}

function titleScreen(run) {
  return `<main class="title-layout">
    <div class="title-card">
      <div class="title-stamp">FIRST-CLASS<br>SKY POST</div>
      <h1>POSTMARK<br>ODYSSEY</h1>
      <p class="tagline">A roguelike deckbuilder. One undeliverable letter.<br>
      Twelve floating post towns. A Postmaster General who stamps <b>RETURN</b> on everything.</p>
      <div class="title-hero">${courierSvg("title-art")}</div>
      <div class="howto">
        <span>🂠 Build your deck</span><span>⚡ Spend energy</span>
        <span>⚔ Read enemy intents</span><span>♛ End the run at floor 12</span>
      </div>
      <button class="start-btn" data-action="start">✉ BEGIN THE ROUTE</button>
      <p class="controls">Mouse or keys 1–9 play cards · Enter ends turn · M map · D deck · Seed ${esc(run.seed)}</p>
    </div>
  </main>`;
}

function endScreen(run, won) {
  const s = run.stats;
  return `<main class="title-layout"><div class="title-card end-card">
    <h1>${won ? "✉ DELIVERED!" : "RETURN TO SENDER"}</h1>
    <p class="tagline">${won
      ? "The Postmaster General reads the letter, goes very quiet, and stamps it RECEIVED. Somewhere below the clouds, someone finally gets their answer."
      : "Your satchel drifts down through the clouds. The letter, patient as ever, waits for the next courier."}</p>
    <div class="title-hero">${courierSvg("title-art")}</div>
    <div class="stats-grid">
      <div><b>${s.floorsCleared + 1}</b><span>floors reached</span></div>
      <div><b>${s.combatsWon}</b><span>routes cleared</span></div>
      <div><b>${s.cardsPlayed}</b><span>cards played</span></div>
      <div><b>${s.damageDealt}</b><span>damage dealt</span></div>
      <div><b>${run.deck.length}</b><span>cards in deck</span></div>
      <div><b>${run.charms.length}</b><span>charms bolted on</span></div>
    </div>
    <button class="start-btn" data-action="restart">↻ NEW ROUTE (new seed)</button>
  </div></main>`;
}

export function render(run) {
  const screens = {
    title: titleScreen, map: mapScreen, combat: combatScreen, reward: rewardScreen,
    rest: restScreen, upgrade: upgradeScreen, remove: removeScreen, shop: shopScreen,
    event: eventScreen, deck: deckScreen,
    victory: (r) => endScreen(r, true), defeat: (r) => endScreen(r, false),
  };
  const paint = screens[run.screen] || mapScreen;
  return `${skyBackdrop()}<div class="stage">${paint(run)}</div>`;
}
