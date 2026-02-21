// Strategy data for double rogue 2v2 arena
// Keys are alphabetically sorted class pairs: "mage+warrior", "rogue+rogue"
// Inline tokens: {skill:cheapshot} → skill icon + label, {class:priest} → class icon

const STRATEGIES = {
  "shaman+warrior": {
    kill: "shaman",
    cc: "warrior",
    note: "{skill:blind} Warrior instantly. DR {skill:blind} after. Train Shaman",
    nie: [
      "{skill:cheapshot} {class:shaman} Shaman",
      "{skill:kidneyshot} {class:shaman} Shaman",
      "{skill:blind} {class:warrior} Warrior (instant)",
      "Vanish",
      "{skill:garrote} {class:shaman} Shaman",
      "{skill:rupture} {class:shaman} Shaman"
    ],
    ie: [
      "{skill:garrote} {class:shaman} Shaman",
      "{skill:expose-armor} {class:shaman} Shaman",
      "{skill:blind} {class:warrior} Warrior (DR)",
      "{skill:cheapshot} {class:shaman} Shaman (DR)",
      "{skill:rupture} {class:shaman} Shaman"
    ]
  },

  "druid+warrior": {
    kill: "druid",
    cc: "warrior",
    note: "{skill:blind} Warrior instantly. DR {skill:blind} after. Get bleeds up on Druid → pool energy → kill Druid when he comes out of form",
    nie: [
      "{skill:cheapshot} {class:druid} Druid",
      "{skill:kidneyshot} {class:druid} Druid",
      "{skill:blind} {class:warrior} Warrior (instant)",
      "Vanish",
      "{skill:garrote} {class:druid} Druid",
      "{skill:rupture} {class:druid} Druid"
    ],
    ie: [
      "{skill:garrote} {class:druid} Druid",
      "{skill:expose-armor} {class:druid} Druid",
      "{skill:blind} {class:warrior} Warrior (DR)",
      "{skill:cheapshot} {class:druid} Druid (DR)",
      "{skill:rupture} {class:druid} Druid"
    ]
  },

  "priest+rogue": {
    conditional: true,
    scenarios: [
      {
        label: "IF we sap Rogue",
        kill: "rogue",
        cc: "priest",
        nie: [
          "{skill:cheapshot} {class:rogue} Rogue",
          "{skill:kidneyshot} {class:rogue} Rogue",
          "{skill:rupture} {class:rogue} Rogue"
        ],
        ie: [
          "{skill:garrote} {class:rogue} Rogue",
          "Resap {class:priest} Priest",
          "{skill:cheapshot} {class:rogue} Rogue",
          "{skill:kidneyshot} {class:rogue} Rogue",
          "{skill:blind} {class:priest} Priest",
          "{skill:blind} {class:priest} Priest (DR)"
        ]
      },
      {
        label: "OTHERWISE kill Priest",
        kill: "priest",
        cc: "rogue",
        nie: [
          "{skill:cheapshot} {class:priest} Priest",
          "{skill:kidneyshot} {class:priest} Priest",
          "{skill:blind} {class:rogue} Rogue",
          "Vanish",
          "{skill:garrote} {class:priest} Priest",
          "{skill:rupture} {class:priest} Priest"
        ],
        ie: [
          "{skill:garrote} {class:priest} Priest",
          "Hemo {class:priest} Priest",
          "{skill:expose-armor} {class:priest} Priest",
          "Vanish",
          "{skill:garrote} {class:priest} Priest",
          "{skill:kidneyshot} {class:priest} Priest",
          "{skill:blind} {class:rogue} Rogue (DR)",
          "{skill:cheapshot} {class:priest} Priest (DR)",
          "{skill:rupture} {class:priest} Priest"
        ]
      }
    ]
  },

  "mage+priest": {
    kill: "mage",
    cc: "priest",
    note: "Sap Priest. Beni kills Mage. Keni controls Priest (resap → stun → {skill:blind} chain)",
    nie: [
      "{skill:ambush} {class:mage} Mage (Cloak if needed)",
      "Hemo {class:mage} Mage",
      "{skill:eviscerate} {class:mage} Mage"
    ],
    ie: [
      "Help DPS {class:mage} Mage",
      "Resap {class:priest} Priest",
      "{skill:cheapshot} {class:priest} Priest",
      "{skill:kidneyshot} {class:priest} Priest",
      "{skill:blind} {class:priest} Priest",
      "{skill:blind} {class:priest} Priest (DR)"
    ]
  },

  "druid+warlock": {
    kill: "druid",
    cc: "warlock",
    note: "Sap Warlock. {skill:blind} succubus. Get bleeds up on Druid → pool energy → kill Druid when he comes out of form",
    nie: [
      "{skill:cheapshot} {class:druid} Druid",
      "{skill:kidneyshot} {class:druid} Druid",
      "{skill:blind} {class:warlock} Warlock",
      "Vanish",
      "{skill:garrote} {class:druid} Druid",
      "{skill:rupture} {class:druid} Druid"
    ],
    ie: [
      "{skill:garrote} {class:druid} Druid",
      "Hemo {class:druid} Druid",
      "{skill:expose-armor} {class:druid} Druid",
      "Vanish",
      "{skill:garrote} {class:druid} Druid",
      "{skill:kidneyshot} {class:druid} Druid",
      "{skill:blind} succubus",
      "{skill:cheapshot} {class:druid} Druid (DR)",
      "{skill:rupture} {class:druid} Druid"
    ]
  },

  "mage+rogue": {
    kill: "mage",
    cc: "rogue",
    note: "Kill mage. CC rogue. Pre-Cloak → pop trinket → {skill:ambush} → Vanish when block. Repeat.",
    nie: [
      "Pre-Cloak",
      "Trinket",
      "{skill:ambush} {class:mage} Mage",
      "Vanish when Ice Block, repeat"
    ],
    ie: [
      "{skill:garrote} {class:mage} Mage",
      "{skill:expose-armor} {class:mage} Mage",
      "{skill:blind} {class:rogue} Rogue",
      "{skill:cheapshot} {class:mage} Mage (DR)",
      "{skill:rupture} {class:mage} Mage"
    ]
  },

  "druid+rogue": {
    conditional: true,
    scenarios: [
      {
        label: "VS Feral Druid",
        kill: "rogue",
        cc: "druid",
        note: "Kill rogue, CC feral",
        nie: [
          "{skill:cheapshot} {class:rogue} Rogue",
          "{skill:kidneyshot} {class:rogue} Rogue",
          "{skill:blind} {class:druid} Druid",
          "Vanish",
          "{skill:garrote} {class:rogue} Rogue",
          "{skill:rupture} {class:rogue} Rogue"
        ],
        ie: [
          "{skill:garrote} {class:rogue} Rogue",
          "{skill:expose-armor} {class:rogue} Rogue",
          "{skill:blind} {class:druid} Druid (DR)",
          "{skill:cheapshot} {class:rogue} Rogue (DR)",
          "{skill:rupture} {class:rogue} Rogue"
        ]
      },
      {
        label: "VS Resto Druid",
        kill: "druid",
        cc: "rogue",
        nie: [
          "{skill:cheapshot} {class:druid} Druid",
          "{skill:kidneyshot} {class:druid} Druid",
          "{skill:blind} {class:rogue} Rogue",
          "Vanish",
          "{skill:garrote} {class:druid} Druid",
          "{skill:rupture} {class:druid} Druid"
        ],
        ie: [
          "{skill:garrote} {class:druid} Druid",
          "Hemo {class:druid} Druid",
          "{skill:expose-armor} {class:druid} Druid",
          "Vanish",
          "{skill:garrote} {class:druid} Druid",
          "{skill:kidneyshot} {class:druid} Druid",
          "{skill:cheapshot} {class:druid} Druid (DR)",
          "{skill:rupture} {class:druid} Druid"
        ]
      }
    ]
  },

  "rogue+rogue": {
    kill: "rogue",
    cc: "rogue",
    note: "{skill:garrote} one Rogue → spam {skill:ambush} Vanish until dead",
    nie: [
      "{skill:garrote} {class:rogue} Rogue",
      "{skill:ambush} {class:rogue} Rogue",
      "Vanish → repeat"
    ],
    ie: [
      "{skill:garrote} {class:rogue} Rogue",
      "{skill:ambush} {class:rogue} Rogue",
      "Vanish → repeat"
    ]
  },

  "priest+warlock": {
    kill: "warlock",
    cc: "priest",
    note: "Sap priest 3 times. Kill warlock with bleeds, not stuns.",
    nie: [
      "{skill:garrote} {class:warlock} Warlock",
      "{skill:rupture} {class:warlock} Warlock",
      "Hemo {class:warlock} Warlock",
      "{skill:eviscerate} {class:warlock} Warlock",
      "{skill:blind} {class:priest} Priest"
    ],
    ie: [
      "Sap {class:priest} Priest",
      "{skill:blind} {class:priest} Priest",
      "{skill:garrote} {class:warlock} Warlock",
      "{skill:expose-armor} {class:warlock} Warlock",
      "Hemo {class:warlock} Warlock",
      "{skill:eviscerate} {class:warlock} Warlock"
    ]
  },

  "rogue+warlock": {
    conditional: true,
    scenarios: [
      {
        label: "IF we find Rogue",
        kill: "rogue",
        cc: "warlock",
        nie: [
          "{skill:cheapshot} {class:rogue} Rogue",
          "{skill:kidneyshot} {class:rogue} Rogue"
        ],
        ie: [
          "{skill:garrote} {class:rogue} Rogue",
          "{skill:rupture} {class:rogue} Rogue",
          "Vanish",
          "{skill:cheapshot} {class:rogue} Rogue (DR)",
          "{skill:kidneyshot} {class:rogue} Rogue"
        ]
      },
      {
        label: "OTHERWISE kill Warlock",
        kill: "warlock",
        cc: "rogue",
        nie: [
          "{skill:cheapshot} {class:warlock} Warlock",
          "{skill:kidneyshot} {class:warlock} Warlock",
          "{skill:blind} {class:rogue} Rogue",
          "Vanish",
          "{skill:garrote} {class:warlock} Warlock",
          "{skill:rupture} {class:warlock} Warlock"
        ],
        ie: [
          "{skill:garrote} {class:warlock} Warlock",
          "Hemo {class:warlock} Warlock",
          "{skill:expose-armor} {class:warlock} Warlock",
          "Vanish",
          "{skill:garrote} {class:warlock} Warlock",
          "{skill:kidneyshot} {class:warlock} Warlock",
          "{skill:cheapshot} {class:warlock} Warlock (DR)",
          "{skill:rupture} {class:warlock} Warlock"
        ]
      }
    ]
  },

};

// Kill priority for fallback: squishiest first
const KILL_PRIORITY = ["mage", "warlock", "priest", "shaman", "hunter", "druid", "rogue", "warrior"];

function getStrategy(class1, class2) {
  const key = [class1, class2].sort().join("+");
  if (STRATEGIES[key]) {
    return { ...STRATEGIES[key], key, isDefault: false };
  }
  return generateDefaultStrategy(class1, class2, key);
}

function generateDefaultStrategy(class1, class2, key) {
  // Determine kill target (lower index = squishier = kill first)
  const p1 = KILL_PRIORITY.indexOf(class1);
  const p2 = KILL_PRIORITY.indexOf(class2);
  const kill = p1 <= p2 ? class1 : class2;
  const cc = p1 <= p2 ? class2 : class1;

  return {
    key,
    kill,
    cc,
    isDefault: true,
    nie: [
      `{skill:cheapshot} {class:${kill}} ${capitalize(kill)}`,
      `{skill:kidneyshot} {class:${kill}} ${capitalize(kill)}`,
      `{skill:blind} {class:${cc}} ${capitalize(cc)}`,
      `Vanish`,
      `{skill:garrote} {class:${kill}} ${capitalize(kill)}`,
      `{skill:rupture} {class:${kill}} ${capitalize(kill)}`
    ],
    ie: [
      `{skill:garrote} {class:${kill}} ${capitalize(kill)}`,
      `{skill:expose-armor} {class:${kill}} ${capitalize(kill)}`,
      `{skill:blind} {class:${cc}} ${capitalize(cc)} (DR)`,
      `{skill:cheapshot} {class:${kill}} ${capitalize(kill)} (DR)`,
      `{skill:rupture} {class:${kill}} ${capitalize(kill)}`
    ]
  };
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
