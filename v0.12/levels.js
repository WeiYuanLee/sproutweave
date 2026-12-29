"use strict";
// Ordered campaign: fixed layouts and deterministic offer decks.
const MISSIONS={
 "level01": {
  "number": 1,
  "icon": "🌱",
  "limit": 7,
  "goals": [
   [
    "forest",
    3
   ],
   [
    "deer",
    1
   ],
   [
    "pollinator",
    1
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": false,
  "deck": [
   "tree",
   "tree",
   "tree",
   "lake",
   "flower"
  ],
  "focus": [
   "tree",
   "lake",
   "flower"
  ]
 },
 "level02": {
  "number": 2,
  "icon": "🦆",
  "limit": 8,
  "goals": [
   [
    "duck",
    2
   ],
   [
    "water",
    3
   ],
   [
    "shore",
    2
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": false,
  "deck": [
   "lake",
   "lake",
   "lake",
   "flower",
   "flower"
  ],
  "focus": [
   "lake",
   "flower"
  ]
 },
 "level03": {
  "number": 3,
  "icon": "🦋",
  "limit": 10,
  "goals": [
   [
    "pollinator",
    3
   ],
   [
    "forest",
    4
   ],
   [
    "shore",
    1
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": false,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "flower",
   "flower",
   "flower",
   "lake"
  ],
  "focus": [
   "tree",
   "flower",
   "lake"
  ]
 },
 "level04": {
  "number": 4,
  "icon": "🦊",
  "limit": 11,
  "goals": [
   [
    "fox",
    2
   ],
   [
    "forest",
    4
   ],
   [
    "deer",
    1
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": false,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "rock",
   "rock",
   "lake"
  ],
  "focus": [
   "tree",
   "rock",
   "lake"
  ]
 },
 "level05": {
  "number": 5,
  "icon": "🏡",
  "limit": 12,
  "goals": [
   [
    "homes",
    2
   ],
   [
    "forest",
    3
   ],
   [
    "pollinator",
    1
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": false,
  "deck": [
   "house",
   "flower",
   "tree",
   "tree",
   "flower",
   "tree",
   "house",
   "flower",
   "tree"
  ],
  "focus": [
   "house",
   "flower",
   "tree"
  ]
 },
 "level06": {
  "number": 6,
  "icon": "🔧",
  "limit": 7,
  "goals": [
   [
    "pressure",
    0,
    "max"
   ],
   [
    "forest",
    3
   ],
   [
    "deer",
    1
   ]
  ],
  "seed": [
   "TTHT..",
   "TTHL..",
   ".TL...",
   "......",
   "..R...",
   "......"
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree"
  ],
  "focus": [
   "tree"
  ]
 },
 "level07": {
  "number": 7,
  "icon": "🌳",
  "limit": 12,
  "goals": [
   [
    "ancient",
    1
   ],
   [
    "forest",
    6
   ],
   [
    "deer",
    2
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "lake",
   "lake"
  ],
  "focus": [
   "tree",
   "lake"
  ]
 },
 "level08": {
  "number": 8,
  "icon": "🪷",
  "limit": 12,
  "goals": [
   [
    "lotus",
    1
   ],
   [
    "water",
    4
   ],
   [
    "shore",
    3
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "lake",
   "lake",
   "lake",
   "lake",
   "flower",
   "flower",
   "flower"
  ],
  "focus": [
   "lake",
   "flower"
  ]
 },
 "level09": {
  "number": 9,
  "icon": "🏘️",
  "limit": 14,
  "goals": [
   [
    "homes",
    3
   ],
   [
    "forest",
    4
   ],
   [
    "pressure",
    2,
    "max"
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "flower",
   "house",
   "flower",
   "tree",
   "house",
   "tree",
   "house",
   "tree",
   "tree",
   "tree"
  ],
  "focus": [
   "flower",
   "house",
   "tree"
  ]
 },
 "level10": {
  "number": 10,
  "icon": "🌼",
  "limit": 17,
  "goals": [
   [
    "forest",
    5
   ],
   [
    "water",
    4
   ],
   [
    "pollinator",
    3
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "flower",
   "flower",
   "flower",
   "lake",
   "lake",
   "lake",
   "lake"
  ],
  "focus": [
   "tree",
   "flower",
   "lake"
  ]
 },
 "level11": {
  "number": 11,
  "icon": "💧",
  "limit": 10,
  "goals": [
   [
    "pressure",
    0,
    "max"
   ],
   [
    "water",
    4
   ],
   [
    "shore",
    3
   ]
  ],
  "seed": [
   ".FL...",
   "HLHLF.",
   ".LLF..",
   "..T...",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "lake",
   "tree",
   "lake"
  ],
  "focus": [
   "lake",
   "tree"
  ]
 },
 "level12": {
  "number": 12,
  "icon": "🦌",
  "limit": 13,
  "goals": [
   [
    "rareDeer",
    1
   ],
   [
    "forest",
    6
   ],
   [
    "deer",
    2
   ]
  ],
  "seed": [
   "TT.H..",
   "T.HL..",
   ".TLH..",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "tree",
   "lake",
   "tree",
   "tree",
   "tree"
  ],
  "focus": [
   "tree",
   "lake"
  ]
 },
 "level13": {
  "number": 13,
  "icon": "🦆",
  "limit": 15,
  "goals": [
   [
    "rareDuck",
    1
   ],
   [
    "water",
    5
   ],
   [
    "shore",
    3
   ]
  ],
  "seed": [
   "..L...",
   ".LHL..",
   ".LL...",
   "..F...",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "flower",
   "flower",
   "flower",
   "lake",
   "flower"
  ],
  "focus": [
   "flower",
   "lake"
  ]
 },
 "level14": {
  "number": 14,
  "icon": "🏡",
  "limit": 20,
  "goals": [
   [
    "homes",
    4
   ],
   [
    "forest",
    5
   ],
   [
    "pressure",
    2,
    "max"
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "flower",
   "house",
   "flower",
   "tree",
   "house",
   "tree",
   "house",
   "tree",
   "flower",
   "house",
   "flower",
   "tree",
   "tree",
   "tree"
  ],
  "focus": [
   "flower",
   "house",
   "tree"
  ]
 },
 "level15": {
  "number": 15,
  "icon": "🌳",
  "limit": 19,
  "goals": [
   [
    "ancient",
    2
   ],
   [
    "forest",
    6
   ],
   [
    "deer",
    2
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "lake",
   "lake",
   "tree",
   "tree",
   "tree",
   "lake",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree"
  ],
  "focus": [
   "tree",
   "lake"
  ]
 },
 "level16": {
  "number": 16,
  "icon": "🪷",
  "limit": 20,
  "goals": [
   [
    "lotus",
    2
   ],
   [
    "water",
    4
   ],
   [
    "shore",
    4
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "lake",
   "lake",
   "flower",
   "lake",
   "lake",
   "flower",
   "flower",
   "lake",
   "lake",
   "flower",
   "lake",
   "lake"
  ],
  "focus": [
   "lake",
   "flower"
  ]
 },
 "level17": {
  "number": 17,
  "icon": "✨",
  "limit": 22,
  "goals": [
   [
    "rareDeer",
    1
   ],
   [
    "rareDuck",
    1
   ],
   [
    "pressure",
    0,
    "max"
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "lake",
   "lake",
   "lake",
   "lake",
   "lake",
   "flower",
   "flower",
   "flower"
  ],
  "focus": [
   "tree",
   "lake",
   "flower"
  ]
 },
 "level18": {
  "number": 18,
  "icon": "🏘️",
  "limit": 17,
  "goals": [
   [
    "forest",
    5
   ],
   [
    "homes",
    4
   ],
   [
    "pressure",
    2,
    "max"
   ]
  ],
  "seed": [
   "FHF.T.",
   "HTH.HT",
   "FHF.L.",
   "....T.",
   "....T.",
   "......"
  ],
  "removal": true,
  "deck": [
   "tree",
   "lake",
   "tree",
   "tree",
   "tree"
  ],
  "focus": [
   "tree",
   "lake"
  ]
 },
 "level19": {
  "number": 19,
  "icon": "🦊",
  "limit": 20,
  "goals": [
   [
    "fox",
    4
   ],
   [
    "forest",
    6
   ],
   [
    "deer",
    2
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "rock",
   "rock",
   "rock",
   "rock",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "lake",
   "lake"
  ],
  "focus": [
   "rock",
   "tree",
   "lake"
  ]
 },
 "level20": {
  "number": 20,
  "icon": "🦋",
  "limit": 23,
  "goals": [
   [
    "pollinator",
    6
   ],
   [
    "shore",
    4
   ],
   [
    "lotus",
    1
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "flower",
   "flower",
   "flower",
   "flower",
   "flower",
   "flower",
   "lake",
   "lake",
   "lake",
   "lake"
  ],
  "focus": [
   "tree",
   "flower",
   "lake"
  ]
 },
 "level21": {
  "number": 21,
  "icon": "🌿",
  "limit": 18,
  "goals": [
   [
    "pressure",
    0,
    "max"
   ],
   [
    "forest",
    6
   ],
   [
    "water",
    5
   ]
  ],
  "seed": [
   "TTHT..",
   "THT...",
   "..H...",
   "..LHL.",
   "..LL..",
   "......"
  ],
  "removal": true,
  "deck": [
   "tree",
   "lake",
   "tree",
   "lake",
   "tree",
   "tree",
   "tree",
   "lake"
  ],
  "focus": [
   "tree",
   "lake"
  ]
 },
 "level22": {
  "number": 22,
  "icon": "🦌",
  "limit": 23,
  "goals": [
   [
    "rareDeer",
    2
   ],
   [
    "ancient",
    2
   ],
   [
    "forest",
    6
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "lake",
   "tree",
   "tree",
   "tree",
   "lake",
   "lake",
   "lake",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree"
  ],
  "focus": [
   "tree",
   "lake"
  ]
 },
 "level23": {
  "number": 23,
  "icon": "🦆",
  "limit": 24,
  "goals": [
   [
    "rareDuck",
    2
   ],
   [
    "lotus",
    2
   ],
   [
    "water",
    5
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "lake",
   "lake",
   "lake",
   "flower",
   "lake",
   "lake",
   "flower",
   "flower",
   "flower",
   "flower",
   "lake",
   "lake",
   "flower",
   "lake",
   "lake",
   "lake"
  ],
  "focus": [
   "lake",
   "flower"
  ]
 },
 "level24": {
  "number": 24,
  "icon": "🌟",
  "limit": 24,
  "goals": [
   [
    "rareDeer",
    1
   ],
   [
    "rareDuck",
    1
   ],
   [
    "homes",
    2
   ]
  ],
  "seed": [
   "......",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "lake",
   "lake",
   "lake",
   "flower",
   "lake",
   "lake",
   "flower",
   "flower",
   "house",
   "flower",
   "flower",
   "tree",
   "house"
  ],
  "focus": [
   "tree",
   "lake",
   "flower",
   "house"
  ]
 }
};
// v0.10 geographical puzzle chapter. Land: P protected object; # ridge; ~ shallow coast.
Object.assign(MISSIONS,{
 "level25": {
  "number": 25,
  "icon": "⛰️",
  "limit": 7,
  "goals": [
   [
    "corridor",
    1
   ],
   [
    "forest",
    5
   ],
   [
    "deer",
    1
   ]
  ],
  "seed": [
   "......",
   "......",
   "T...T.",
   "......",
   "......",
   "......"
  ],
  "land": [
   "..#...",
   "..#...",
   "P...P.",
   "..#...",
   "..#...",
   "..#..."
  ],
  "corridors": [
   [
    "0,2",
    "4,2"
   ]
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "lake"
  ],
  "focus": [
   "tree",
   "lake"
  ]
 },
 "level26": {
  "number": 26,
  "icon": "💧",
  "limit": 8,
  "goals": [
   [
    "water",
    4
   ],
   [
    "shore",
    2
   ],
   [
    "lotus",
    1
   ]
  ],
  "seed": [
   "......",
   ".L.L..",
   "......",
   "......",
   "......",
   "......"
  ],
  "land": [
   "~~~~#.",
   ".P.P#.",
   "....#.",
   "....#.",
   "......",
   "......"
  ],
  "corridors": [],
  "removal": true,
  "deck": [
   "lake",
   "lake",
   "flower",
   "flower"
  ],
  "focus": [
   "lake",
   "flower"
  ]
 },
 "level27": {
  "number": 27,
  "icon": "🏘️",
  "limit": 9,
  "goals": [
   [
    "homes",
    2
   ],
   [
    "forest",
    3
   ],
   [
    "pressure",
    2,
    "max"
   ]
  ],
  "seed": [
   "H.....",
   "......",
   "H.....",
   "......",
   "....TT",
   "......"
  ],
  "land": [
   "P.....",
   "..#...",
   "P.#...",
   "..#...",
   "....PP",
   "......"
  ],
  "corridors": [],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "flower",
   "tree"
  ],
  "focus": [
   "tree",
   "flower"
  ]
 },
 "level28": {
  "number": 28,
  "icon": "🦌",
  "limit": 13,
  "goals": [
   [
    "migration",
    1
   ],
   [
    "corridor",
    1
   ],
   [
    "forest",
    9
   ]
  ],
  "seed": [
   "......",
   "T....T",
   "......",
   "......",
   "......",
   "......"
  ],
  "land": [
   "..~...",
   "P.~..P",
   "..~...",
   "......",
   "..#...",
   "..#..."
  ],
  "corridors": [
   [
    "0,1",
    "5,1"
   ]
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "lake"
  ],
  "focus": [
   "tree",
   "lake"
  ]
 },
 "level29": {
  "number": 29,
  "icon": "🦊",
  "limit": 9,
  "goals": [
   [
    "fox",
    3
   ],
   [
    "forest",
    4
   ],
   [
    "pollinator",
    2
   ]
  ],
  "seed": [
   "......",
   ".R.R..",
   "......",
   "....R.",
   "......",
   "......"
  ],
  "land": [
   "#.....",
   "#P.P.#",
   "#....#",
   "#...P.",
   "......",
   "......"
  ],
  "corridors": [],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "flower",
   "flower"
  ],
  "focus": [
   "tree",
   "flower"
  ]
 },
 "level30": {
  "number": 30,
  "icon": "🌉",
  "limit": 12,
  "goals": [
   [
    "corridor",
    2
   ],
   [
    "migration",
    2
   ],
   [
    "pressure",
    0,
    "max"
   ]
  ],
  "seed": [
   "......",
   "T...T.",
   "......",
   "......",
   "T...T.",
   "......"
  ],
  "land": [
   "......",
   "P...P.",
   "#####.",
   "..~...",
   "P...P.",
   "......"
  ],
  "corridors": [
   [
    "0,1",
    "4,1"
   ],
   [
    "0,4",
    "4,4"
   ]
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "lake",
   "lake"
  ],
  "focus": [
   "tree",
   "lake"
  ]
 },
 "level31": {
  "number": 31,
  "icon": "🛠️",
  "limit": 12,
  "goals": [
   [
    "migration",
    1
   ],
   [
    "homes",
    1
   ],
   [
    "pressure",
    1,
    "max"
   ]
  ],
  "seed": [
   "......",
   "...H..",
   "...T..",
   "T.H..T",
   "......",
   "......"
  ],
  "land": [
   "......",
   ".##P..",
   "......",
   "P....P",
   "......",
   "~....."
  ],
  "corridors": [
   [
    "0,3",
    "5,3"
   ]
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "lake",
   "flower"
  ],
  "focus": [
   "tree",
   "lake",
   "flower"
  ]
 },
 "level32": {
  "number": 32,
  "icon": "🪷",
  "limit": 12,
  "goals": [
   [
    "lotus",
    2
   ],
   [
    "water",
    4
   ],
   [
    "shore",
    4
   ]
  ],
  "seed": [
   "......",
   ".L.L..",
   "......",
   "......",
   ".L.L..",
   "......"
  ],
  "land": [
   "......",
   "~P.P..",
   "~.....",
   "~.#.#.",
   "~P.P..",
   "......"
  ],
  "corridors": [],
  "removal": true,
  "deck": [
   "lake",
   "lake",
   "lake",
   "lake",
   "flower",
   "flower",
   "flower",
   "flower"
  ],
  "focus": [
   "lake",
   "flower"
  ]
 },
 "level33": {
  "number": 33,
  "icon": "🌳",
  "limit": 14,
  "goals": [
   [
    "rareDeer",
    1
   ],
   [
    "migration",
    1
   ],
   [
    "ancient",
    1
   ]
  ],
  "seed": [
   "T....T",
   "......",
   "......",
   "......",
   "......",
   "......"
  ],
  "land": [
   "P.#..P",
   "..#...",
   "......",
   "..#...",
   "..~...",
   "..~..."
  ],
  "corridors": [
   [
    "0,0",
    "5,0"
   ]
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "lake",
   "lake"
  ],
  "focus": [
   "tree",
   "lake"
  ]
 },
 "level34": {
  "number": 34,
  "icon": "🌼",
  "limit": 13,
  "goals": [
   [
    "corridor",
    1
   ],
   [
    "migration",
    1
   ],
   [
    "lotus",
    1
   ]
  ],
  "seed": [
   ".L.L..",
   "......",
   "......",
   "......",
   "T...T.",
   "......"
  ],
  "land": [
   ".P.P..",
   "......",
   ".###..",
   "......",
   "P...P~",
   ".....~"
  ],
  "corridors": [
   [
    "0,4",
    "4,4"
   ]
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "lake",
   "lake",
   "flower",
   "flower",
   "lake"
  ],
  "focus": [
   "tree",
   "lake",
   "flower"
  ]
 },
 "level35": {
  "number": 35,
  "icon": "🗺️",
  "limit": 19,
  "goals": [
   [
    "migration",
    2
   ],
   [
    "forest",
    14
   ],
   [
    "pollinator",
    2
   ]
  ],
  "seed": [
   "T....T",
   "......",
   "......",
   "......",
   "......",
   "T....T"
  ],
  "land": [
   "P....P",
   "......",
   "..##..",
   "..~~..",
   "......",
   "P....P"
  ],
  "corridors": [
   [
    "0,0",
    "5,5"
   ],
   [
    "5,0",
    "0,5"
   ]
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "lake",
   "flower",
   "flower"
  ],
  "focus": [
   "tree",
   "lake",
   "flower"
  ]
 },
 "level36": {
  "number": 36,
  "icon": "🌟",
  "limit": 24,
  "goals": [
   [
    "migration",
    2
   ],
   [
    "rareDuck",
    1
   ],
   [
    "homes",
    2
   ]
  ],
  "seed": [
   "T...T.",
   "......",
   ".L.L..",
   "......",
   "......",
   "T...T."
  ],
  "land": [
   "P...P.",
   "......",
   "#P.P#.",
   "~.....",
   "......",
   "P...P."
  ],
  "corridors": [
   [
    "0,0",
    "4,0"
   ],
   [
    "0,5",
    "4,5"
   ]
  ],
  "removal": true,
  "deck": [
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "tree",
   "lake",
   "lake",
   "lake",
   "lake",
   "flower",
   "flower",
   "flower",
   "tree",
   "tree",
   "flower",
   "flower",
   "house",
   "house"
  ],
  "focus": [
   "tree",
   "lake",
   "flower",
   "house"
  ]
 }
});
Object.assign(MISSIONS,{
 "level37": {
  "number": 37,
  "icon": "☀️",
  "limit": 9,
  "goals": [
   [
    "droughtReady",
    3
   ],
   [
    "forest",
    3
   ],
   [
    "duck",
    2
   ]
  ],
  "seed": [
   "......",
   "......",
   ".TL...",
   "......",
   "....L.",
   "......"
  ],
  "removal": true,
  "deck": [
   "lake",
   "tree",
   "tree",
   "tree"
  ],
  "focus": [
   "lake",
   "tree"
  ],
  "weather": [
   [
    0,
    "clear"
   ],
   [
    2,
    "drought"
   ]
  ]
 },
 "level38": {
  "number": 38,
  "icon": "🌧️",
  "limit": 9,
  "goals": [
   [
    "rainShelter",
    2
   ],
   [
    "shore",
    2
   ],
   [
    "forest",
    3
   ]
  ],
  "seed": [
   "......",
   "..FL..",
   "..LF..",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "rock",
   "tree",
   "tree",
   "tree"
  ],
  "focus": [
   "rock",
   "tree"
  ],
  "weather": [
   [
    0,
    "clear"
   ],
   [
    2,
    "rain"
   ]
  ]
 },
 "level39": {
  "number": 39,
  "icon": "🐣",
  "limit": 10,
  "goals": [
   [
    "ducklings",
    2
   ],
   [
    "water",
    3
   ],
   [
    "shore",
    2
   ]
  ],
  "seed": [
   "......",
   "..TF..",
   "..LL..",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "flower",
   "tree",
   "lake"
  ],
  "focus": [
   "flower",
   "tree",
   "lake"
  ],
  "weather": [
   [
    0,
    "clear"
   ],
   [
    2,
    "breeding"
   ]
  ]
 },
 "level40": {
  "number": 40,
  "icon": "🦌",
  "limit": 10,
  "goals": [
   [
    "fawns",
    2
   ],
   [
    "forest",
    4
   ],
   [
    "pollinator",
    2
   ]
  ],
  "seed": [
   "......",
   ".TTT..",
   ".L....",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "lake",
   "tree",
   "flower",
   "flower"
  ],
  "focus": [
   "lake",
   "tree",
   "flower"
  ],
  "weather": [
   [
    0,
    "clear"
   ],
   [
    2,
    "breeding"
   ]
  ]
 },
 "level41": {
  "number": 41,
  "icon": "🌦️",
  "limit": 12,
  "goals": [
   [
    "rainShelter",
    2
   ],
   [
    "droughtRecord",
    3
   ],
   [
    "duck",
    3
   ]
  ],
  "seed": [
   "......",
   "..FL..",
   "..LF..",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "tree",
   "lake",
   "tree",
   "rock",
   "tree",
   "flower"
  ],
  "focus": [
   "tree",
   "lake",
   "rock",
   "flower"
  ],
  "weather": [
   [
    0,
    "clear"
   ],
   [
    2,
    "drought"
   ],
   [
    5,
    "rain"
   ]
  ]
 },
 "level42": {
  "number": 42,
  "icon": "🌱",
  "limit": 16,
  "goals": [
   [
    "ducklings",
    2
   ],
   [
    "fawns",
    2
   ],
   [
    "droughtRecord",
    2
   ]
  ],
  "seed": [
   "......",
   ".TTT..",
   ".LLF..",
   "......",
   "......",
   "......"
  ],
  "removal": true,
  "deck": [
   "flower",
   "flower",
   "tree",
   "tree",
   "flower",
   "tree",
   "flower",
   "rock",
   "flower"
  ],
  "focus": [
   "flower",
   "tree",
   "rock"
  ],
  "weather": [
   [
    0,
    "clear"
   ],
   [
    2,
    "drought"
   ],
   [
    5,
    "rain"
   ],
   [
    8,
    "breeding"
   ]
  ],
  "land": [
   "......",
   ".P.P..",
   "......",
   "......",
   "....#.",
   "....~~"
  ],
  "corridors": [
   [
    "1,1",
    "3,1"
   ]
  ]
 }
});
const LEVEL_IDS=Object.keys(MISSIONS);
