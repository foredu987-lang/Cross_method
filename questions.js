// 一元二次式因式分解題庫（共 250 題：全正係數基礎100題 + 含負號係數1共50題 + 進階係數不為1共50題 + 高階負號與公因式共50題）
const QUESTION_BANK = [
  {
    "id": 1,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 15x + 50",
    "options": [
      "x - 5",
      "x + 5",
      "x + 6",
      "x + 10",
      "x + 4",
      "x + 8",
      "x + 15",
      "x + 9",
      "x + 13",
      "x + 11",
      "x - 15",
      "x - 10"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 10"
      ]
    ]
  },
  {
    "id": 2,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 11x + 10",
    "options": [
      "x + 9",
      "x + 11",
      "x + 1",
      "x + 10",
      "x - 1",
      "x - 3",
      "x + 4",
      "x + 3",
      "x + 2",
      "x + 13",
      "x - 11",
      "x - 10"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 10"
      ]
    ]
  },
  {
    "id": 3,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 3x + 2",
    "options": [
      "x + 3",
      "x + 5",
      "x - 5",
      "x + 6",
      "x - 2",
      "x - 3",
      "x + 4",
      "x - 4",
      "x - 1",
      "x - 6",
      "x + 1",
      "x + 2"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 2"
      ]
    ]
  },
  {
    "id": 4,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 12x + 36",
    "options": [
      "x + 2",
      "x + 6",
      "x + 7",
      "x - 6",
      "x - 1",
      "x - 12",
      "x + 12",
      "x + 6",
      "x + 5",
      "x - 8",
      "x + 9",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 6"
      ]
    ]
  },
  {
    "id": 5,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 23x + 130",
    "options": [
      "x - 13",
      "x - 23",
      "x + 16",
      "x - 12",
      "x + 23",
      "x + 14",
      "x + 10",
      "x + 12",
      "x - 10",
      "x + 9",
      "x + 11",
      "x + 13"
    ],
    "validPairs": [
      [
        "x + 10",
        "x + 13"
      ]
    ]
  },
  {
    "id": 6,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 4x + 4",
    "options": [
      "x - 3",
      "x + 4",
      "x - 4",
      "x + 2",
      "x + 6",
      "x + 2",
      "x + 5",
      "x - 2",
      "x + 3",
      "x - 1",
      "x + 1",
      "x - 5"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 2"
      ]
    ]
  },
  {
    "id": 7,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 18x + 65",
    "options": [
      "x - 5",
      "x + 16",
      "x - 13",
      "x + 18",
      "x + 4",
      "x + 8",
      "x - 18",
      "x + 6",
      "x + 14",
      "x + 13",
      "x + 5",
      "x + 12"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 13"
      ]
    ]
  },
  {
    "id": 8,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 14x + 48",
    "options": [
      "x + 9",
      "x + 5",
      "x + 6",
      "x - 8",
      "x - 10",
      "x + 1",
      "x + 7",
      "x + 14",
      "x + 11",
      "x - 6",
      "x - 14",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 8"
      ]
    ]
  },
  {
    "id": 9,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 17x + 72",
    "options": [
      "x + 11",
      "x - 8",
      "x + 12",
      "x + 9",
      "x + 8",
      "x - 9",
      "x - 10",
      "x - 17",
      "x + 7",
      "x + 17",
      "x + 10",
      "x - 11"
    ],
    "validPairs": [
      [
        "x + 8",
        "x + 9"
      ]
    ]
  },
  {
    "id": 10,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 15x + 26",
    "options": [
      "x + 16",
      "x + 12",
      "x - 2",
      "x + 1",
      "x + 5",
      "x + 13",
      "x + 3",
      "x - 13",
      "x + 15",
      "x - 15",
      "x + 2",
      "x + 14"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 13"
      ]
    ]
  },
  {
    "id": 11,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 16x + 64",
    "options": [
      "x - 10",
      "x - 16",
      "x + 1",
      "x + 2",
      "x - 8",
      "x + 11",
      "x + 7",
      "x - 1",
      "x + 16",
      "x + 8",
      "x + 8",
      "x + 9"
    ],
    "validPairs": [
      [
        "x + 8",
        "x + 8"
      ]
    ]
  },
  {
    "id": 12,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 24x + 144",
    "options": [
      "x + 11",
      "x - 12",
      "x + 12",
      "x + 12",
      "x + 24",
      "x - 14",
      "x - 24",
      "x + 13",
      "x + 15",
      "x - 1",
      "x + 1",
      "x + 2"
    ],
    "validPairs": [
      [
        "x + 12",
        "x + 12"
      ]
    ]
  },
  {
    "id": 13,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 7x + 12",
    "options": [
      "x - 3",
      "x + 4",
      "x - 7",
      "x + 5",
      "x + 3",
      "x - 5",
      "x - 4",
      "x + 6",
      "x + 1",
      "x + 2",
      "x + 7",
      "x - 6"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 4"
      ]
    ]
  },
  {
    "id": 14,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 9x + 18",
    "options": [
      "x - 3",
      "x + 3",
      "x - 5",
      "x + 2",
      "x + 5",
      "x + 4",
      "x - 9",
      "x + 9",
      "x - 6",
      "x + 6",
      "x + 7",
      "x - 8"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 6"
      ]
    ]
  },
  {
    "id": 15,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 15x + 54",
    "options": [
      "x + 15",
      "x - 15",
      "x - 6",
      "x + 10",
      "x + 6",
      "x - 8",
      "x + 5",
      "x + 12",
      "x + 9",
      "x - 9",
      "x + 8",
      "x + 7"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 9"
      ]
    ]
  },
  {
    "id": 16,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 10x + 24",
    "options": [
      "x + 9",
      "x + 7",
      "x + 5",
      "x + 4",
      "x - 10",
      "x + 1",
      "x - 8",
      "x + 10",
      "x + 3",
      "x - 4",
      "x - 6",
      "x + 6"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 6"
      ]
    ]
  },
  {
    "id": 17,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 16x + 55",
    "options": [
      "x + 11",
      "x - 5",
      "x + 14",
      "x + 8",
      "x + 16",
      "x + 12",
      "x - 11",
      "x - 16",
      "x + 10",
      "x + 6",
      "x + 4",
      "x + 5"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 11"
      ]
    ]
  },
  {
    "id": 18,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 21x + 98",
    "options": [
      "x + 10",
      "x + 14",
      "x + 6",
      "x + 17",
      "x + 13",
      "x - 7",
      "x + 15",
      "x - 21",
      "x + 21",
      "x + 7",
      "x - 14",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 7",
        "x + 14"
      ]
    ]
  },
  {
    "id": 19,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 19x + 84",
    "options": [
      "x + 13",
      "x - 12",
      "x - 19",
      "x + 8",
      "x + 10",
      "x + 11",
      "x + 6",
      "x + 12",
      "x + 7",
      "x - 7",
      "x + 15",
      "x + 19"
    ],
    "validPairs": [
      [
        "x + 7",
        "x + 12"
      ]
    ]
  },
  {
    "id": 20,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 16x + 48",
    "options": [
      "x + 15",
      "x + 13",
      "x + 7",
      "x - 4",
      "x + 16",
      "x + 11",
      "x + 5",
      "x + 4",
      "x - 12",
      "x - 16",
      "x + 12",
      "x + 3"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 12"
      ]
    ]
  },
  {
    "id": 21,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 13x + 36",
    "options": [
      "x + 13",
      "x + 4",
      "x + 8",
      "x - 13",
      "x - 4",
      "x + 12",
      "x + 9",
      "x + 3",
      "x + 5",
      "x - 9",
      "x + 10",
      "x + 7"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 9"
      ]
    ]
  },
  {
    "id": 22,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 19x + 70",
    "options": [
      "x - 14",
      "x + 15",
      "x + 17",
      "x - 5",
      "x + 4",
      "x + 8",
      "x + 6",
      "x + 19",
      "x + 14",
      "x - 19",
      "x + 13",
      "x + 5"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 14"
      ]
    ]
  },
  {
    "id": 23,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 17x + 66",
    "options": [
      "x + 5",
      "x + 14",
      "x - 17",
      "x + 6",
      "x + 10",
      "x + 17",
      "x + 9",
      "x - 6",
      "x + 7",
      "x + 12",
      "x - 11",
      "x + 11"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 11"
      ]
    ]
  },
  {
    "id": 24,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 8x + 16",
    "options": [
      "x - 8",
      "x + 1",
      "x + 5",
      "x + 7",
      "x - 6",
      "x + 8",
      "x + 4",
      "x + 2",
      "x + 3",
      "x - 4",
      "x + 4",
      "x - 1"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 4"
      ]
    ]
  },
  {
    "id": 25,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 21x + 90",
    "options": [
      "x + 5",
      "x + 15",
      "x + 18",
      "x + 6",
      "x - 6",
      "x + 21",
      "x + 14",
      "x + 7",
      "x + 9",
      "x + 16",
      "x - 15",
      "x - 21"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 15"
      ]
    ]
  },
  {
    "id": 26,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 18x + 77",
    "options": [
      "x - 18",
      "x - 9",
      "x + 6",
      "x - 11",
      "x + 11",
      "x + 10",
      "x + 18",
      "x - 7",
      "x + 12",
      "x + 14",
      "x + 7",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 7",
        "x + 11"
      ]
    ]
  },
  {
    "id": 27,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 17x + 60",
    "options": [
      "x + 4",
      "x + 13",
      "x - 12",
      "x + 15",
      "x + 11",
      "x + 8",
      "x + 6",
      "x - 5",
      "x - 17",
      "x + 12",
      "x + 5",
      "x + 17"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 12"
      ]
    ]
  },
  {
    "id": 28,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 10x + 9",
    "options": [
      "x - 9",
      "x - 1",
      "x + 12",
      "x - 10",
      "x + 3",
      "x + 8",
      "x + 9",
      "x + 4",
      "x - 3",
      "x + 10",
      "x + 2",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 9"
      ]
    ]
  },
  {
    "id": 29,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 10x + 16",
    "options": [
      "x + 1",
      "x + 9",
      "x + 3",
      "x + 7",
      "x + 8",
      "x + 2",
      "x + 11",
      "x + 10",
      "x + 5",
      "x - 8",
      "x - 2",
      "x - 10"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 8"
      ]
    ]
  },
  {
    "id": 30,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 14x + 33",
    "options": [
      "x + 10",
      "x + 6",
      "x + 12",
      "x - 5",
      "x - 14",
      "x - 11",
      "x + 14",
      "x + 3",
      "x + 2",
      "x + 11",
      "x - 3",
      "x + 4"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 11"
      ]
    ]
  },
  {
    "id": 31,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 13x + 42",
    "options": [
      "x + 13",
      "x - 9",
      "x + 7",
      "x + 9",
      "x + 5",
      "x - 6",
      "x - 13",
      "x + 10",
      "x + 6",
      "x - 8",
      "x - 7",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 7"
      ]
    ]
  },
  {
    "id": 32,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 10x + 21",
    "options": [
      "x + 6",
      "x - 7",
      "x + 4",
      "x + 7",
      "x - 3",
      "x - 10",
      "x + 3",
      "x + 8",
      "x - 9",
      "x + 2",
      "x + 10",
      "x - 5"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 7"
      ]
    ]
  },
  {
    "id": 33,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 12x + 11",
    "options": [
      "x - 12",
      "x + 2",
      "x + 14",
      "x - 3",
      "x - 11",
      "x - 1",
      "x + 10",
      "x + 12",
      "x + 3",
      "x + 4",
      "x + 11",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 11"
      ]
    ]
  },
  {
    "id": 34,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 12x + 35",
    "options": [
      "x + 1",
      "x + 7",
      "x + 8",
      "x + 10",
      "x - 12",
      "x + 12",
      "x - 5",
      "x - 7",
      "x - 9",
      "x + 4",
      "x + 5",
      "x + 6"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 7"
      ]
    ]
  },
  {
    "id": 35,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 11x + 30",
    "options": [
      "x + 5",
      "x - 8",
      "x - 11",
      "x + 11",
      "x - 5",
      "x - 6",
      "x + 4",
      "x + 9",
      "x + 8",
      "x + 7",
      "x + 6",
      "x - 7"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 6"
      ]
    ]
  },
  {
    "id": 36,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 21x + 110",
    "options": [
      "x + 14",
      "x + 10",
      "x + 12",
      "x - 12",
      "x + 11",
      "x - 21",
      "x + 9",
      "x - 13",
      "x + 21",
      "x - 11",
      "x - 10",
      "x + 13"
    ],
    "validPairs": [
      [
        "x + 10",
        "x + 11"
      ]
    ]
  },
  {
    "id": 37,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 18x + 56",
    "options": [
      "x + 4",
      "x + 7",
      "x - 4",
      "x + 14",
      "x + 13",
      "x + 18",
      "x - 18",
      "x + 15",
      "x + 3",
      "x - 14",
      "x + 17",
      "x + 5"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 14"
      ]
    ]
  },
  {
    "id": 38,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 8x + 7",
    "options": [
      "x - 7",
      "x - 8",
      "x + 3",
      "x + 6",
      "x + 10",
      "x + 4",
      "x + 1",
      "x + 8",
      "x + 2",
      "x + 7",
      "x - 1",
      "x - 3"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 7"
      ]
    ]
  },
  {
    "id": 39,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 18x + 45",
    "options": [
      "x + 6",
      "x + 16",
      "x - 3",
      "x + 18",
      "x + 4",
      "x + 2",
      "x - 18",
      "x + 15",
      "x + 14",
      "x - 15",
      "x - 5",
      "x + 3"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 15"
      ]
    ]
  },
  {
    "id": 40,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 14x + 45",
    "options": [
      "x + 14",
      "x + 6",
      "x + 10",
      "x + 9",
      "x - 14",
      "x - 7",
      "x + 12",
      "x + 5",
      "x - 5",
      "x - 9",
      "x + 4",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 9"
      ]
    ]
  },
  {
    "id": 41,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 15x + 44",
    "options": [
      "x + 14",
      "x + 12",
      "x + 3",
      "x - 4",
      "x + 5",
      "x - 15",
      "x + 7",
      "x + 10",
      "x + 11",
      "x - 11",
      "x + 15",
      "x + 4"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 11"
      ]
    ]
  },
  {
    "id": 42,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 24x + 143",
    "options": [
      "x + 14",
      "x + 11",
      "x + 12",
      "x - 13",
      "x + 10",
      "x + 13",
      "x + 16",
      "x + 1",
      "x - 15",
      "x - 11",
      "x + 24",
      "x - 24"
    ],
    "validPairs": [
      [
        "x + 11",
        "x + 13"
      ]
    ]
  },
  {
    "id": 43,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 17x + 70",
    "options": [
      "x - 17",
      "x + 17",
      "x + 13",
      "x + 7",
      "x + 11",
      "x + 6",
      "x - 7",
      "x - 10",
      "x - 9",
      "x + 10",
      "x + 9",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 7",
        "x + 10"
      ]
    ]
  },
  {
    "id": 44,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 23x + 120",
    "options": [
      "x + 9",
      "x + 8",
      "x + 14",
      "x + 16",
      "x - 23",
      "x + 11",
      "x + 23",
      "x + 15",
      "x + 18",
      "x - 8",
      "x + 7",
      "x - 15"
    ],
    "validPairs": [
      [
        "x + 8",
        "x + 15"
      ]
    ]
  },
  {
    "id": 45,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 23x + 126",
    "options": [
      "x + 15",
      "x + 13",
      "x + 14",
      "x + 10",
      "x - 9",
      "x + 23",
      "x + 17",
      "x - 23",
      "x + 9",
      "x + 12",
      "x + 8",
      "x - 14"
    ],
    "validPairs": [
      [
        "x + 9",
        "x + 14"
      ]
    ]
  },
  {
    "id": 46,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 13x + 30",
    "options": [
      "x + 11",
      "x + 2",
      "x + 3",
      "x + 4",
      "x + 6",
      "x - 3",
      "x + 10",
      "x + 9",
      "x - 10",
      "x - 13",
      "x - 5",
      "x + 13"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 10"
      ]
    ]
  },
  {
    "id": 47,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 12x + 20",
    "options": [
      "x + 12",
      "x - 10",
      "x - 12",
      "x + 2",
      "x + 13",
      "x + 3",
      "x + 10",
      "x + 9",
      "x - 2",
      "x + 1",
      "x + 5",
      "x + 11"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 10"
      ]
    ]
  },
  {
    "id": 48,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 16x + 39",
    "options": [
      "x + 4",
      "x + 14",
      "x - 16",
      "x - 13",
      "x + 16",
      "x + 3",
      "x - 5",
      "x + 12",
      "x - 3",
      "x + 2",
      "x + 6",
      "x + 13"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 13"
      ]
    ]
  },
  {
    "id": 49,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 17x + 42",
    "options": [
      "x - 5",
      "x - 17",
      "x + 14",
      "x + 3",
      "x - 3",
      "x - 14",
      "x + 17",
      "x + 4",
      "x + 2",
      "x + 6",
      "x + 15",
      "x + 13"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 14"
      ]
    ]
  },
  {
    "id": 50,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 7x + 10",
    "options": [
      "x + 5",
      "x - 2",
      "x + 4",
      "x + 3",
      "x + 1",
      "x - 7",
      "x + 8",
      "x - 5",
      "x + 6",
      "x + 2",
      "x + 7",
      "x - 4"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 5"
      ]
    ]
  },
  {
    "id": 51,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 22x + 105",
    "options": [
      "x + 8",
      "x + 14",
      "x + 6",
      "x + 15",
      "x + 18",
      "x + 16",
      "x + 22",
      "x + 10",
      "x - 15",
      "x - 7",
      "x - 22",
      "x + 7"
    ],
    "validPairs": [
      [
        "x + 7",
        "x + 15"
      ]
    ]
  },
  {
    "id": 52,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 7x + 6",
    "options": [
      "x - 6",
      "x + 3",
      "x - 7",
      "x - 3",
      "x + 2",
      "x + 1",
      "x + 5",
      "x + 9",
      "x + 6",
      "x + 4",
      "x - 1",
      "x + 7"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 6"
      ]
    ]
  },
  {
    "id": 53,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 13x + 22",
    "options": [
      "x + 10",
      "x + 13",
      "x + 14",
      "x + 2",
      "x + 3",
      "x - 2",
      "x + 12",
      "x - 13",
      "x + 5",
      "x + 11",
      "x - 11",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 11"
      ]
    ]
  },
  {
    "id": 54,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 9x + 8",
    "options": [
      "x - 8",
      "x + 4",
      "x + 7",
      "x + 1",
      "x - 1",
      "x + 11",
      "x + 2",
      "x + 8",
      "x - 3",
      "x + 3",
      "x - 9",
      "x + 9"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 8"
      ]
    ]
  },
  {
    "id": 55,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 11x + 24",
    "options": [
      "x + 3",
      "x - 11",
      "x + 6",
      "x + 11",
      "x + 4",
      "x - 5",
      "x - 8",
      "x - 3",
      "x + 7",
      "x + 9",
      "x + 2",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 8"
      ]
    ]
  },
  {
    "id": 56,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 19x + 88",
    "options": [
      "x - 11",
      "x + 19",
      "x - 10",
      "x - 8",
      "x + 8",
      "x + 11",
      "x + 14",
      "x + 12",
      "x + 9",
      "x - 19",
      "x + 7",
      "x + 10"
    ],
    "validPairs": [
      [
        "x + 8",
        "x + 11"
      ]
    ]
  },
  {
    "id": 57,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 12x + 32",
    "options": [
      "x + 5",
      "x + 12",
      "x - 6",
      "x + 8",
      "x - 4",
      "x - 8",
      "x + 4",
      "x + 9",
      "x + 3",
      "x + 11",
      "x - 12",
      "x + 7"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 8"
      ]
    ]
  },
  {
    "id": 58,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 4x + 3",
    "options": [
      "x - 3",
      "x - 1",
      "x - 2",
      "x + 3",
      "x - 4",
      "x + 1",
      "x + 6",
      "x - 5",
      "x + 5",
      "x - 6",
      "x + 2",
      "x + 4"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 3"
      ]
    ]
  },
  {
    "id": 59,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 17x + 52",
    "options": [
      "x + 13",
      "x - 4",
      "x + 4",
      "x + 5",
      "x + 7",
      "x - 17",
      "x + 14",
      "x - 13",
      "x + 17",
      "x + 12",
      "x + 3",
      "x + 16"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 13"
      ]
    ]
  },
  {
    "id": 60,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 5x + 6",
    "options": [
      "x + 2",
      "x + 3",
      "x - 4",
      "x + 6",
      "x - 2",
      "x - 5",
      "x + 1",
      "x - 6",
      "x - 1",
      "x + 5",
      "x - 3",
      "x + 4"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 3"
      ]
    ]
  },
  {
    "id": 61,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 15x + 36",
    "options": [
      "x - 12",
      "x + 4",
      "x + 3",
      "x + 12",
      "x + 6",
      "x - 5",
      "x - 3",
      "x + 11",
      "x - 15",
      "x + 13",
      "x + 15",
      "x + 2"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 12"
      ]
    ]
  },
  {
    "id": 62,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 11x + 18",
    "options": [
      "x + 2",
      "x + 1",
      "x + 3",
      "x - 11",
      "x + 8",
      "x + 12",
      "x + 5",
      "x - 9",
      "x - 2",
      "x + 11",
      "x + 9",
      "x + 10"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 9"
      ]
    ]
  },
  {
    "id": 63,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 20x + 84",
    "options": [
      "x + 13",
      "x - 20",
      "x + 20",
      "x + 5",
      "x + 6",
      "x - 6",
      "x + 17",
      "x + 15",
      "x + 9",
      "x + 7",
      "x - 14",
      "x + 14"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 14"
      ]
    ]
  },
  {
    "id": 64,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 11x + 28",
    "options": [
      "x + 8",
      "x - 7",
      "x + 7",
      "x + 10",
      "x - 11",
      "x + 3",
      "x - 6",
      "x + 6",
      "x - 4",
      "x + 5",
      "x + 11",
      "x + 4"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 7"
      ]
    ]
  },
  {
    "id": 65,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 14x + 13",
    "options": [
      "x + 16",
      "x + 4",
      "x + 13",
      "x - 3",
      "x - 14",
      "x - 13",
      "x + 3",
      "x + 2",
      "x + 1",
      "x - 1",
      "x + 14",
      "x + 12"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 13"
      ]
    ]
  },
  {
    "id": 66,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 14x + 40",
    "options": [
      "x + 13",
      "x + 11",
      "x - 10",
      "x + 7",
      "x + 9",
      "x + 5",
      "x + 3",
      "x + 14",
      "x - 4",
      "x + 4",
      "x - 14",
      "x + 10"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 10"
      ]
    ]
  },
  {
    "id": 67,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 21x + 104",
    "options": [
      "x + 9",
      "x + 8",
      "x + 13",
      "x + 14",
      "x - 8",
      "x + 12",
      "x + 16",
      "x + 11",
      "x - 13",
      "x - 21",
      "x + 7",
      "x + 21"
    ],
    "validPairs": [
      [
        "x + 8",
        "x + 13"
      ]
    ]
  },
  {
    "id": 68,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 24x + 135",
    "options": [
      "x + 24",
      "x - 9",
      "x + 8",
      "x + 14",
      "x + 12",
      "x + 9",
      "x + 16",
      "x + 10",
      "x + 18",
      "x - 15",
      "x + 15",
      "x - 24"
    ],
    "validPairs": [
      [
        "x + 9",
        "x + 15"
      ]
    ]
  },
  {
    "id": 69,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 19x + 78",
    "options": [
      "x + 14",
      "x + 7",
      "x - 13",
      "x - 19",
      "x + 13",
      "x + 9",
      "x + 16",
      "x + 19",
      "x + 12",
      "x + 5",
      "x + 6",
      "x - 6"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 13"
      ]
    ]
  },
  {
    "id": 70,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 20x + 96",
    "options": [
      "x - 8",
      "x + 8",
      "x + 20",
      "x - 20",
      "x + 15",
      "x + 13",
      "x + 7",
      "x + 9",
      "x - 12",
      "x + 12",
      "x + 11",
      "x - 10"
    ],
    "validPairs": [
      [
        "x + 8",
        "x + 12"
      ]
    ]
  },
  {
    "id": 71,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 8x + 12",
    "options": [
      "x + 7",
      "x - 4",
      "x + 9",
      "x + 5",
      "x + 6",
      "x + 1",
      "x + 2",
      "x - 8",
      "x + 3",
      "x - 2",
      "x - 6",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 6"
      ]
    ]
  },
  {
    "id": 72,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 15x + 56",
    "options": [
      "x + 11",
      "x + 7",
      "x - 9",
      "x - 8",
      "x + 6",
      "x + 10",
      "x - 7",
      "x + 15",
      "x + 9",
      "x - 10",
      "x + 8",
      "x - 15"
    ],
    "validPairs": [
      [
        "x + 7",
        "x + 8"
      ]
    ]
  },
  {
    "id": 73,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 9x + 20",
    "options": [
      "x - 5",
      "x - 9",
      "x - 4",
      "x + 7",
      "x + 5",
      "x - 7",
      "x - 6",
      "x + 6",
      "x + 3",
      "x + 9",
      "x + 4",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 5"
      ]
    ]
  },
  {
    "id": 74,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 18x + 81",
    "options": [
      "x - 1",
      "x + 18",
      "x - 18",
      "x + 10",
      "x + 8",
      "x + 9",
      "x + 2",
      "x - 11",
      "x + 12",
      "x - 9",
      "x + 9",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 9",
        "x + 9"
      ]
    ]
  },
  {
    "id": 75,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 9x + 14",
    "options": [
      "x + 3",
      "x + 9",
      "x - 7",
      "x + 10",
      "x + 2",
      "x + 5",
      "x - 2",
      "x - 9",
      "x + 1",
      "x + 8",
      "x + 6",
      "x + 7"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 7"
      ]
    ]
  },
  {
    "id": 76,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 2x + 1",
    "options": [
      "x - 4",
      "x - 2",
      "x + 1",
      "x + 5",
      "x - 1",
      "x - 5",
      "x + 2",
      "x + 1",
      "x + 4",
      "x + 3",
      "x - 3",
      "x + 6"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 1"
      ]
    ]
  },
  {
    "id": 77,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 24x + 140",
    "options": [
      "x + 15",
      "x + 11",
      "x - 12",
      "x - 10",
      "x + 14",
      "x - 24",
      "x - 14",
      "x + 13",
      "x + 17",
      "x + 10",
      "x + 24",
      "x + 9"
    ],
    "validPairs": [
      [
        "x + 10",
        "x + 14"
      ]
    ]
  },
  {
    "id": 78,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 19x + 90",
    "options": [
      "x + 13",
      "x + 8",
      "x + 19",
      "x + 12",
      "x - 9",
      "x + 10",
      "x - 12",
      "x + 11",
      "x - 10",
      "x + 9",
      "x - 19",
      "x - 11"
    ],
    "validPairs": [
      [
        "x + 9",
        "x + 10"
      ]
    ]
  },
  {
    "id": 79,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 13x + 40",
    "options": [
      "x - 7",
      "x + 4",
      "x + 9",
      "x + 13",
      "x + 11",
      "x + 6",
      "x + 7",
      "x - 5",
      "x - 8",
      "x - 13",
      "x + 5",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 8"
      ]
    ]
  },
  {
    "id": 80,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 22x + 120",
    "options": [
      "x + 10",
      "x - 12",
      "x + 15",
      "x + 9",
      "x + 11",
      "x - 22",
      "x + 13",
      "x - 14",
      "x - 10",
      "x + 1",
      "x + 22",
      "x + 12"
    ],
    "validPairs": [
      [
        "x + 10",
        "x + 12"
      ]
    ]
  },
  {
    "id": 81,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 19x + 60",
    "options": [
      "x - 19",
      "x + 3",
      "x + 4",
      "x + 16",
      "x + 5",
      "x + 15",
      "x + 7",
      "x - 4",
      "x + 19",
      "x + 18",
      "x - 15",
      "x + 14"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 15"
      ]
    ]
  },
  {
    "id": 82,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 21x + 108",
    "options": [
      "x - 21",
      "x + 12",
      "x + 11",
      "x - 12",
      "x - 11",
      "x + 15",
      "x - 9",
      "x + 9",
      "x + 10",
      "x + 21",
      "x + 13",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 9",
        "x + 12"
      ]
    ]
  },
  {
    "id": 83,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 14x + 24",
    "options": [
      "x + 2",
      "x + 5",
      "x + 15",
      "x + 3",
      "x + 12",
      "x - 2",
      "x - 12",
      "x + 1",
      "x - 14",
      "x + 13",
      "x + 11",
      "x + 14"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 12"
      ]
    ]
  },
  {
    "id": 84,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 18x + 72",
    "options": [
      "x - 6",
      "x - 18",
      "x + 7",
      "x + 12",
      "x + 9",
      "x + 15",
      "x + 18",
      "x + 11",
      "x + 13",
      "x + 6",
      "x + 5",
      "x - 12"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 12"
      ]
    ]
  },
  {
    "id": 85,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 22x + 112",
    "options": [
      "x + 13",
      "x + 17",
      "x + 9",
      "x + 11",
      "x + 8",
      "x - 14",
      "x + 7",
      "x + 14",
      "x + 15",
      "x - 22",
      "x + 22",
      "x - 8"
    ],
    "validPairs": [
      [
        "x + 8",
        "x + 14"
      ]
    ]
  },
  {
    "id": 86,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 16x + 63",
    "options": [
      "x - 16",
      "x + 7",
      "x + 8",
      "x - 9",
      "x + 10",
      "x + 12",
      "x + 1",
      "x + 16",
      "x + 9",
      "x - 7",
      "x - 11",
      "x + 6"
    ],
    "validPairs": [
      [
        "x + 7",
        "x + 9"
      ]
    ]
  },
  {
    "id": 87,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 20x + 75",
    "options": [
      "x + 15",
      "x + 6",
      "x - 5",
      "x + 5",
      "x - 15",
      "x - 20",
      "x + 14",
      "x + 18",
      "x + 4",
      "x + 20",
      "x + 8",
      "x + 16"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 15"
      ]
    ]
  },
  {
    "id": 88,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 6x + 9",
    "options": [
      "x - 3",
      "x - 5",
      "x - 1",
      "x - 6",
      "x + 6",
      "x + 3",
      "x + 1",
      "x + 3",
      "x - 4",
      "x + 2",
      "x - 2",
      "x + 4"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 3"
      ]
    ]
  },
  {
    "id": 89,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 16x + 28",
    "options": [
      "x - 16",
      "x + 13",
      "x + 16",
      "x + 14",
      "x - 14",
      "x + 1",
      "x - 2",
      "x + 3",
      "x + 5",
      "x + 15",
      "x + 17",
      "x + 2"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 14"
      ]
    ]
  },
  {
    "id": 90,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 22x + 117",
    "options": [
      "x + 12",
      "x + 8",
      "x + 14",
      "x + 13",
      "x - 13",
      "x + 10",
      "x + 9",
      "x + 22",
      "x - 11",
      "x - 9",
      "x + 16",
      "x - 22"
    ],
    "validPairs": [
      [
        "x + 9",
        "x + 13"
      ]
    ]
  },
  {
    "id": 91,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 23x + 132",
    "options": [
      "x + 12",
      "x + 23",
      "x + 14",
      "x - 11",
      "x - 14",
      "x + 11",
      "x + 10",
      "x + 15",
      "x - 13",
      "x + 13",
      "x - 23",
      "x - 12"
    ],
    "validPairs": [
      [
        "x + 11",
        "x + 12"
      ]
    ]
  },
  {
    "id": 92,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 6x + 5",
    "options": [
      "x - 6",
      "x - 7",
      "x + 1",
      "x - 3",
      "x - 5",
      "x - 1",
      "x + 8",
      "x + 3",
      "x + 2",
      "x + 6",
      "x + 4",
      "x + 5"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 5"
      ]
    ]
  },
  {
    "id": 93,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 10x + 25",
    "options": [
      "x + 1",
      "x - 1",
      "x - 7",
      "x + 5",
      "x + 2",
      "x - 5",
      "x + 4",
      "x + 10",
      "x - 10",
      "x + 6",
      "x + 5",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 5"
      ]
    ]
  },
  {
    "id": 94,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 14x + 49",
    "options": [
      "x + 2",
      "x + 8",
      "x - 9",
      "x + 14",
      "x + 7",
      "x - 7",
      "x - 14",
      "x + 10",
      "x - 1",
      "x + 1",
      "x + 7",
      "x + 6"
    ],
    "validPairs": [
      [
        "x + 7",
        "x + 7"
      ]
    ]
  },
  {
    "id": 95,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 13x + 12",
    "options": [
      "x - 13",
      "x + 15",
      "x + 13",
      "x + 3",
      "x + 11",
      "x - 12",
      "x - 3",
      "x + 1",
      "x + 12",
      "x - 1",
      "x + 2",
      "x + 4"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 12"
      ]
    ]
  },
  {
    "id": 96,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 16x + 60",
    "options": [
      "x + 6",
      "x - 16",
      "x - 10",
      "x + 9",
      "x + 13",
      "x + 16",
      "x - 8",
      "x - 6",
      "x + 5",
      "x + 11",
      "x + 7",
      "x + 10"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 10"
      ]
    ]
  },
  {
    "id": 97,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 20x + 100",
    "options": [
      "x + 10",
      "x + 2",
      "x - 12",
      "x + 1",
      "x + 11",
      "x + 10",
      "x - 20",
      "x + 20",
      "x - 1",
      "x + 13",
      "x + 9",
      "x - 10"
    ],
    "validPairs": [
      [
        "x + 10",
        "x + 10"
      ]
    ]
  },
  {
    "id": 98,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 18x + 80",
    "options": [
      "x + 10",
      "x + 9",
      "x + 18",
      "x - 8",
      "x + 13",
      "x - 10",
      "x + 8",
      "x + 11",
      "x - 18",
      "x + 7",
      "x + 1",
      "x - 12"
    ],
    "validPairs": [
      [
        "x + 8",
        "x + 10"
      ]
    ]
  },
  {
    "id": 99,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 15x + 14",
    "options": [
      "x - 1",
      "x + 4",
      "x - 15",
      "x - 14",
      "x + 14",
      "x - 3",
      "x + 1",
      "x + 17",
      "x + 3",
      "x + 2",
      "x + 15",
      "x + 13"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 14"
      ]
    ]
  },
  {
    "id": 100,
    "category": "theme1_pos",
    "html": "x<sup>2</sup> + 22x + 121",
    "options": [
      "x - 22",
      "x - 11",
      "x - 13",
      "x + 2",
      "x + 11",
      "x - 1",
      "x + 22",
      "x + 10",
      "x + 14",
      "x + 11",
      "x + 12",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 11",
        "x + 11"
      ]
    ]
  },
  {
    "id": 101,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 12x + 36",
    "options": [
      "x - 6",
      "x + 12",
      "x - 6",
      "x + 6",
      "x - 3",
      "x + 2",
      "x - 5",
      "x - 12",
      "x - 9",
      "x - 1",
      "x + 1",
      "x - 7"
    ],
    "validPairs": [
      [
        "x - 6",
        "x - 6"
      ]
    ]
  },
  {
    "id": 102,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 4x - 5",
    "options": [
      "x + 5",
      "x + 6",
      "x + 4",
      "x - 5",
      "x - 4",
      "x + 3",
      "x + 2",
      "x - 2",
      "x + 1",
      "x + 8",
      "x - 3",
      "x - 1"
    ],
    "validPairs": [
      [
        "x + 5",
        "x - 1"
      ]
    ]
  },
  {
    "id": 103,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 11x + 10",
    "options": [
      "x - 10",
      "x + 1",
      "x - 9",
      "x + 2",
      "x - 7",
      "x + 10",
      "x + 11",
      "x - 4",
      "x + 3",
      "x - 11",
      "x - 1",
      "x - 2"
    ],
    "validPairs": [
      [
        "x - 10",
        "x - 1"
      ]
    ]
  },
  {
    "id": 104,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 6x - 27",
    "options": [
      "x + 3",
      "x - 4",
      "x + 10",
      "x + 6",
      "x - 9",
      "x - 2",
      "x + 9",
      "x + 8",
      "x - 6",
      "x + 12",
      "x + 1",
      "x - 3"
    ],
    "validPairs": [
      [
        "x + 9",
        "x - 3"
      ]
    ]
  },
  {
    "id": 105,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 3x - 54",
    "options": [
      "x + 10",
      "x + 1",
      "x - 7",
      "x + 9",
      "x + 8",
      "x - 9",
      "x + 6",
      "x - 6",
      "x - 5",
      "x + 12",
      "x + 3",
      "x - 3"
    ],
    "validPairs": [
      [
        "x + 9",
        "x - 6"
      ]
    ]
  },
  {
    "id": 106,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 8x - 9",
    "options": [
      "x - 9",
      "x + 10",
      "x + 9",
      "x - 2",
      "x - 8",
      "x + 3",
      "x + 2",
      "x + 1",
      "x + 12",
      "x - 4",
      "x - 1",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 9",
        "x - 1"
      ]
    ]
  },
  {
    "id": 107,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 10x + 21",
    "options": [
      "x + 1",
      "x + 10",
      "x + 7",
      "x - 7",
      "x - 1",
      "x - 4",
      "x - 8",
      "x + 3",
      "x - 6",
      "x - 3",
      "x - 2",
      "x - 10"
    ],
    "validPairs": [
      [
        "x - 7",
        "x - 3"
      ]
    ]
  },
  {
    "id": 108,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 2x - 24",
    "options": [
      "x - 5",
      "x + 4",
      "x + 5",
      "x + 2",
      "x - 4",
      "x - 7",
      "x + 9",
      "x - 3",
      "x - 2",
      "x + 7",
      "x - 6",
      "x + 6"
    ],
    "validPairs": [
      [
        "x + 6",
        "x - 4"
      ]
    ]
  },
  {
    "id": 109,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 16x + 64",
    "options": [
      "x - 9",
      "x - 11",
      "x + 1",
      "x - 1",
      "x - 16",
      "x + 16",
      "x - 5",
      "x - 7",
      "x + 2",
      "x - 8",
      "x + 8",
      "x - 8"
    ],
    "validPairs": [
      [
        "x - 8",
        "x - 8"
      ]
    ]
  },
  {
    "id": 110,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 8x + 16",
    "options": [
      "x + 2",
      "x - 3",
      "x + 4",
      "x - 1",
      "x - 2",
      "x + 8",
      "x - 7",
      "x - 4",
      "x - 4",
      "x + 1",
      "x - 8",
      "x - 5"
    ],
    "validPairs": [
      [
        "x - 4",
        "x - 4"
      ]
    ]
  },
  {
    "id": 111,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 12x + 27",
    "options": [
      "x + 12",
      "x - 2",
      "x + 1",
      "x - 9",
      "x - 3",
      "x + 9",
      "x + 3",
      "x - 12",
      "x - 6",
      "x - 10",
      "x - 4",
      "x - 8"
    ],
    "validPairs": [
      [
        "x - 9",
        "x - 3"
      ]
    ]
  },
  {
    "id": 112,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 5x - 24",
    "options": [
      "x - 2",
      "x - 8",
      "x + 5",
      "x + 7",
      "x + 3",
      "x - 6",
      "x + 8",
      "x + 11",
      "x - 4",
      "x - 5",
      "x + 9",
      "x - 3"
    ],
    "validPairs": [
      [
        "x + 8",
        "x - 3"
      ]
    ]
  },
  {
    "id": 113,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 2x - 48",
    "options": [
      "x - 7",
      "x - 6",
      "x + 7",
      "x + 11",
      "x - 5",
      "x + 8",
      "x - 2",
      "x + 2",
      "x - 9",
      "x - 8",
      "x + 6",
      "x + 9"
    ],
    "validPairs": [
      [
        "x + 8",
        "x - 6"
      ]
    ]
  },
  {
    "id": 114,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 3x - 28",
    "options": [
      "x - 6",
      "x - 8",
      "x - 7",
      "x + 4",
      "x + 1",
      "x - 10",
      "x + 5",
      "x + 7",
      "x - 3",
      "x + 3",
      "x - 1",
      "x - 4"
    ],
    "validPairs": [
      [
        "x + 4",
        "x - 7"
      ]
    ]
  },
  {
    "id": 115,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 7x - 18",
    "options": [
      "x + 12",
      "x + 7",
      "x - 9",
      "x - 7",
      "x - 5",
      "x + 2",
      "x + 10",
      "x - 1",
      "x - 2",
      "x - 3",
      "x + 9",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 9",
        "x - 2"
      ]
    ]
  },
  {
    "id": 116,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 6x + 9",
    "options": [
      "x",
      "x - 1",
      "x + 1",
      "x + 3",
      "x - 2",
      "x + 4",
      "x + 2",
      "x - 6",
      "x - 3",
      "x + 6",
      "x - 3",
      "x - 4"
    ],
    "validPairs": [
      [
        "x - 3",
        "x - 3"
      ]
    ]
  },
  {
    "id": 117,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 12x + 35",
    "options": [
      "x - 6",
      "x - 7",
      "x + 12",
      "x - 12",
      "x - 4",
      "x + 7",
      "x - 1",
      "x + 2",
      "x + 1",
      "x - 8",
      "x + 5",
      "x - 5"
    ],
    "validPairs": [
      [
        "x - 7",
        "x - 5"
      ]
    ]
  },
  {
    "id": 118,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + x - 6",
    "options": [
      "x + 6",
      "x + 4",
      "x + 3",
      "x - 4",
      "x - 1",
      "x - 3",
      "x + 1",
      "x + 2",
      "x + 5",
      "x - 6",
      "x - 5",
      "x - 2"
    ],
    "validPairs": [
      [
        "x + 3",
        "x - 2"
      ]
    ]
  },
  {
    "id": 119,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - x - 12",
    "options": [
      "x - 2",
      "x - 7",
      "x + 1",
      "x - 4",
      "x + 3",
      "x - 5",
      "x - 1",
      "x + 6",
      "x + 5",
      "x + 4",
      "x + 2",
      "x - 3"
    ],
    "validPairs": [
      [
        "x + 3",
        "x - 4"
      ]
    ]
  },
  {
    "id": 120,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - x - 42",
    "options": [
      "x + 5",
      "x + 6",
      "x + 7",
      "x - 7",
      "x - 6",
      "x + 9",
      "x - 1",
      "x - 8",
      "x - 2",
      "x + 2",
      "x - 10",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 6",
        "x - 7"
      ]
    ]
  },
  {
    "id": 121,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 7x - 30",
    "options": [
      "x - 2",
      "x + 3",
      "x - 3",
      "x + 9",
      "x + 13",
      "x + 7",
      "x - 10",
      "x + 10",
      "x - 7",
      "x + 11",
      "x - 6",
      "x - 4"
    ],
    "validPairs": [
      [
        "x + 10",
        "x - 3"
      ]
    ]
  },
  {
    "id": 122,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 8x + 12",
    "options": [
      "x + 6",
      "x - 7",
      "x - 3",
      "x + 2",
      "x - 8",
      "x + 1",
      "x + 8",
      "x - 2",
      "x - 5",
      "x - 1",
      "x + 3",
      "x - 6"
    ],
    "validPairs": [
      [
        "x - 6",
        "x - 2"
      ]
    ]
  },
  {
    "id": 123,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 7x + 6",
    "options": [
      "x + 6",
      "x - 3",
      "x - 2",
      "x + 2",
      "x - 6",
      "x - 1",
      "x - 5",
      "x + 3",
      "x - 7",
      "x + 1",
      "x - 4",
      "x + 7"
    ],
    "validPairs": [
      [
        "x - 6",
        "x - 1"
      ]
    ]
  },
  {
    "id": 124,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 11x + 30",
    "options": [
      "x - 11",
      "x + 11",
      "x - 8",
      "x - 4",
      "x + 5",
      "x - 7",
      "x + 1",
      "x - 6",
      "x + 6",
      "x - 3",
      "x - 5",
      "x - 1"
    ],
    "validPairs": [
      [
        "x - 6",
        "x - 5"
      ]
    ]
  },
  {
    "id": 125,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + x - 30",
    "options": [
      "x + 5",
      "x - 5",
      "x + 2",
      "x + 6",
      "x - 8",
      "x - 6",
      "x - 1",
      "x + 9",
      "x + 1",
      "x + 7",
      "x - 2",
      "x - 4"
    ],
    "validPairs": [
      [
        "x + 6",
        "x - 5"
      ]
    ]
  },
  {
    "id": 126,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 11x + 24",
    "options": [
      "x - 5",
      "x - 8",
      "x + 3",
      "x + 11",
      "x - 7",
      "x - 4",
      "x + 8",
      "x - 9",
      "x - 11",
      "x - 6",
      "x - 2",
      "x - 3"
    ],
    "validPairs": [
      [
        "x - 8",
        "x - 3"
      ]
    ]
  },
  {
    "id": 127,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 8x + 15",
    "options": [
      "x - 8",
      "x - 5",
      "x + 2",
      "x - 3",
      "x + 3",
      "x - 6",
      "x + 8",
      "x - 4",
      "x - 2",
      "x + 5",
      "x - 1",
      "x + 1"
    ],
    "validPairs": [
      [
        "x - 5",
        "x - 3"
      ]
    ]
  },
  {
    "id": 128,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 7x + 12",
    "options": [
      "x + 3",
      "x - 3",
      "x + 7",
      "x - 4",
      "x + 2",
      "x - 6",
      "x + 1",
      "x + 4",
      "x - 5",
      "x - 7",
      "x - 1",
      "x - 2"
    ],
    "validPairs": [
      [
        "x - 4",
        "x - 3"
      ]
    ]
  },
  {
    "id": 129,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - x - 20",
    "options": [
      "x - 2",
      "x + 1",
      "x - 8",
      "x + 5",
      "x - 4",
      "x - 1",
      "x - 5",
      "x + 3",
      "x + 2",
      "x + 4",
      "x - 6",
      "x + 7"
    ],
    "validPairs": [
      [
        "x + 4",
        "x - 5"
      ]
    ]
  },
  {
    "id": 130,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 2x - 35",
    "options": [
      "x + 7",
      "x - 8",
      "x + 8",
      "x + 5",
      "x - 6",
      "x + 4",
      "x - 2",
      "x + 2",
      "x + 6",
      "x - 7",
      "x - 10",
      "x - 5"
    ],
    "validPairs": [
      [
        "x + 5",
        "x - 7"
      ]
    ]
  },
  {
    "id": 131,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 6x + 8",
    "options": [
      "x - 4",
      "x + 2",
      "x - 6",
      "x - 1",
      "x - 3",
      "x + 6",
      "x - 2",
      "x + 3",
      "x - 5",
      "x + 5",
      "x + 4",
      "x + 1"
    ],
    "validPairs": [
      [
        "x - 4",
        "x - 2"
      ]
    ]
  },
  {
    "id": 132,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 2x - 3",
    "options": [
      "x - 5",
      "x + 6",
      "x + 5",
      "x - 3",
      "x - 6",
      "x - 1",
      "x + 2",
      "x + 4",
      "x + 3",
      "x - 2",
      "x - 4",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 1",
        "x - 3"
      ]
    ]
  },
  {
    "id": 133,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 3x - 4",
    "options": [
      "x - 4",
      "x - 7",
      "x + 1",
      "x + 6",
      "x - 5",
      "x - 1",
      "x - 2",
      "x + 5",
      "x - 3",
      "x + 4",
      "x + 3",
      "x + 2"
    ],
    "validPairs": [
      [
        "x + 1",
        "x - 4"
      ]
    ]
  },
  {
    "id": 134,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 5x - 6",
    "options": [
      "x - 6",
      "x + 6",
      "x - 5",
      "x + 4",
      "x + 3",
      "x - 2",
      "x - 7",
      "x + 5",
      "x + 1",
      "x + 2",
      "x - 1",
      "x - 9"
    ],
    "validPairs": [
      [
        "x + 1",
        "x - 6"
      ]
    ]
  },
  {
    "id": 135,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 5x + 6",
    "options": [
      "x + 1",
      "x - 4",
      "x - 5",
      "x - 3",
      "x + 2",
      "x + 4",
      "x",
      "x + 5",
      "x + 6",
      "x + 3",
      "x - 2",
      "x - 1"
    ],
    "validPairs": [
      [
        "x - 3",
        "x - 2"
      ]
    ]
  },
  {
    "id": 136,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 13x + 30",
    "options": [
      "x - 6",
      "x - 4",
      "x - 13",
      "x + 3",
      "x - 3",
      "x + 10",
      "x - 9",
      "x + 13",
      "x - 7",
      "x - 11",
      "x - 10",
      "x - 2"
    ],
    "validPairs": [
      [
        "x - 10",
        "x - 3"
      ]
    ]
  },
  {
    "id": 137,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 3x - 10",
    "options": [
      "x + 4",
      "x - 2",
      "x + 3",
      "x - 1",
      "x - 6",
      "x - 3",
      "x + 1",
      "x - 8",
      "x - 5",
      "x - 4",
      "x + 2",
      "x + 5"
    ],
    "validPairs": [
      [
        "x + 2",
        "x - 5"
      ]
    ]
  },
  {
    "id": 138,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 2x + 1",
    "options": [
      "x + 2",
      "x - 2",
      "x - 4",
      "x - 1",
      "x - 5",
      "x + 3",
      "x + 4",
      "x - 1",
      "x + 5",
      "x - 3",
      "x + 1",
      "x + 6"
    ],
    "validPairs": [
      [
        "x - 1",
        "x - 1"
      ]
    ]
  },
  {
    "id": 139,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 4x - 45",
    "options": [
      "x - 4",
      "x - 9",
      "x + 8",
      "x + 4",
      "x + 12",
      "x - 6",
      "x + 9",
      "x + 1",
      "x - 8",
      "x + 5",
      "x + 10",
      "x - 5"
    ],
    "validPairs": [
      [
        "x + 9",
        "x - 5"
      ]
    ]
  },
  {
    "id": 140,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 9x + 8",
    "options": [
      "x - 7",
      "x - 2",
      "x + 2",
      "x + 3",
      "x + 8",
      "x - 1",
      "x - 9",
      "x + 1",
      "x - 8",
      "x - 5",
      "x - 4",
      "x + 9"
    ],
    "validPairs": [
      [
        "x - 8",
        "x - 1"
      ]
    ]
  },
  {
    "id": 141,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 7x + 10",
    "options": [
      "x + 3",
      "x - 1",
      "x - 3",
      "x + 1",
      "x - 5",
      "x - 7",
      "x - 4",
      "x - 2",
      "x + 5",
      "x - 6",
      "x + 7",
      "x + 2"
    ],
    "validPairs": [
      [
        "x - 5",
        "x - 2"
      ]
    ]
  },
  {
    "id": 142,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 2x - 8",
    "options": [
      "x - 3",
      "x + 2",
      "x - 2",
      "x - 5",
      "x - 4",
      "x + 6",
      "x + 7",
      "x + 5",
      "x - 1",
      "x + 3",
      "x + 1",
      "x + 4"
    ],
    "validPairs": [
      [
        "x + 4",
        "x - 2"
      ]
    ]
  },
  {
    "id": 143,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 13x + 42",
    "options": [
      "x - 9",
      "x - 13",
      "x + 6",
      "x - 4",
      "x - 5",
      "x + 13",
      "x - 7",
      "x + 7",
      "x - 8",
      "x - 6",
      "x + 1",
      "x - 1"
    ],
    "validPairs": [
      [
        "x - 7",
        "x - 6"
      ]
    ]
  },
  {
    "id": 144,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 2x - 48",
    "options": [
      "x + 2",
      "x + 7",
      "x - 8",
      "x + 5",
      "x + 8",
      "x - 7",
      "x + 6",
      "x - 2",
      "x - 6",
      "x - 11",
      "x - 9",
      "x + 9"
    ],
    "validPairs": [
      [
        "x + 6",
        "x - 8"
      ]
    ]
  },
  {
    "id": 145,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 5x - 24",
    "options": [
      "x - 3",
      "x + 5",
      "x - 8",
      "x - 5",
      "x + 2",
      "x + 6",
      "x - 9",
      "x + 4",
      "x - 7",
      "x - 11",
      "x + 8",
      "x + 3"
    ],
    "validPairs": [
      [
        "x + 3",
        "x - 8"
      ]
    ]
  },
  {
    "id": 146,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 15x + 50",
    "options": [
      "x - 8",
      "x - 5",
      "x - 6",
      "x + 15",
      "x + 10",
      "x - 15",
      "x - 11",
      "x - 10",
      "x - 4",
      "x - 9",
      "x + 5",
      "x - 7"
    ],
    "validPairs": [
      [
        "x - 10",
        "x - 5"
      ]
    ]
  },
  {
    "id": 147,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 5x - 50",
    "options": [
      "x + 10",
      "x + 13",
      "x + 11",
      "x - 10",
      "x - 8",
      "x + 5",
      "x - 5",
      "x - 4",
      "x + 1",
      "x - 6",
      "x - 1",
      "x + 9"
    ],
    "validPairs": [
      [
        "x + 10",
        "x - 5"
      ]
    ]
  },
  {
    "id": 148,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> + 3x - 40",
    "options": [
      "x + 3",
      "x - 3",
      "x + 5",
      "x + 8",
      "x - 4",
      "x - 6",
      "x + 9",
      "x - 8",
      "x + 11",
      "x + 1",
      "x + 7",
      "x - 5"
    ],
    "validPairs": [
      [
        "x + 8",
        "x - 5"
      ]
    ]
  },
  {
    "id": 149,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 4x - 5",
    "options": [
      "x - 2",
      "x + 1",
      "x - 8",
      "x - 1",
      "x + 5",
      "x - 4",
      "x - 5",
      "x - 6",
      "x + 4",
      "x - 3",
      "x + 2",
      "x + 3"
    ],
    "validPairs": [
      [
        "x + 1",
        "x - 5"
      ]
    ]
  },
  {
    "id": 150,
    "category": "theme1_mix",
    "html": "x<sup>2</sup> - 2x - 24",
    "options": [
      "x - 4",
      "x - 7",
      "x - 6",
      "x + 6",
      "x - 2",
      "x + 4",
      "x + 7",
      "x + 5",
      "x + 3",
      "x + 2",
      "x - 5",
      "x - 9"
    ],
    "validPairs": [
      [
        "x + 4",
        "x - 6"
      ]
    ]
  },
  {
    "id": 151,
    "category": "theme2",
    "html": "4x<sup>2</sup> - 12x + 9",
    "options": [
      "2x + 3",
      "x + 1",
      "x + 2",
      "2x - 2",
      "2x - 3",
      "x + 3",
      "x - 1",
      "2x - 4",
      "2x + 6",
      "2x - 3",
      "x - 2",
      "2x - 6"
    ],
    "validPairs": [
      [
        "2x - 3",
        "2x - 3"
      ]
    ]
  },
  {
    "id": 152,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 13x + 12",
    "options": [
      "x + 3",
      "3x + 7",
      "x + 1",
      "x - 3",
      "3x + 5",
      "x + 4",
      "3x + 3",
      "3x - 4",
      "x + 2",
      "x - 7",
      "3x + 4",
      "x - 1"
    ],
    "validPairs": [
      [
        "3x + 4",
        "x + 3"
      ]
    ]
  },
  {
    "id": 153,
    "category": "theme2",
    "html": "2x<sup>2</sup> - 15x + 25",
    "options": [
      "x - 4",
      "x - 6",
      "2x - 4",
      "x + 1",
      "2x - 6",
      "2x + 5",
      "2x - 10",
      "x - 1",
      "x + 5",
      "x - 5",
      "x + 10",
      "2x - 5"
    ],
    "validPairs": [
      [
        "2x - 5",
        "x - 5"
      ]
    ]
  },
  {
    "id": 154,
    "category": "theme2",
    "html": "4x<sup>2</sup> + 12x + 5",
    "options": [
      "x - 1",
      "2x - 1",
      "2x - 5",
      "x + 2",
      "2x + 6",
      "2x + 1",
      "2x + 2",
      "2x + 5",
      "2x + 3",
      "x + 1",
      "2x - 6",
      "2x + 4"
    ],
    "validPairs": [
      [
        "2x + 5",
        "2x + 1"
      ]
    ]
  },
  {
    "id": 155,
    "category": "theme2",
    "html": "6x<sup>2</sup> + 7x + 2",
    "options": [
      "2x + 1",
      "x + 1",
      "x + 2",
      "2x - 1",
      "2x + 2",
      "3x - 2",
      "3x + 2",
      "3x + 1",
      "3x + 3",
      "3x - 3",
      "2x + 3",
      "x - 1"
    ],
    "validPairs": [
      [
        "2x + 1",
        "3x + 2"
      ]
    ]
  },
  {
    "id": 156,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 2x - 5",
    "options": [
      "3x + 4",
      "3x + 6",
      "3x + 5",
      "x + 5",
      "x - 2",
      "3x - 5",
      "x - 1",
      "x + 1",
      "x",
      "3x - 1",
      "x + 2",
      "x - 4"
    ],
    "validPairs": [
      [
        "3x + 5",
        "x - 1"
      ]
    ]
  },
  {
    "id": 157,
    "category": "theme2",
    "html": "9x<sup>2</sup> - 3x - 2",
    "options": [
      "x + 3",
      "3x - 2",
      "3x + 1",
      "x + 2",
      "x + 1",
      "x - 3",
      "3x - 1",
      "x - 2",
      "3x - 3",
      "x - 1",
      "3x + 2",
      "3x + 3"
    ],
    "validPairs": [
      [
        "3x + 1",
        "3x - 2"
      ]
    ]
  },
  {
    "id": 158,
    "category": "theme2",
    "html": "6x<sup>2</sup> + x - 12",
    "options": [
      "2x + 2",
      "3x + 4",
      "3x - 4",
      "3x + 1",
      "3x - 3",
      "2x - 1",
      "3x - 5",
      "2x + 3",
      "2x - 4",
      "2x - 3",
      "3x + 3",
      "2x + 4"
    ],
    "validPairs": [
      [
        "2x + 3",
        "3x - 4"
      ]
    ]
  },
  {
    "id": 159,
    "category": "theme2",
    "html": "2x<sup>2</sup> - 3x - 5",
    "options": [
      "2x - 6",
      "2x - 4",
      "2x - 5",
      "x + 1",
      "2x + 5",
      "x - 5",
      "x + 4",
      "2x + 1",
      "x + 3",
      "x - 1",
      "x + 2",
      "x - 2"
    ],
    "validPairs": [
      [
        "2x - 5",
        "x + 1"
      ]
    ]
  },
  {
    "id": 160,
    "category": "theme2",
    "html": "6x<sup>2</sup> - x - 12",
    "options": [
      "2x + 4",
      "2x - 3",
      "3x - 3",
      "3x - 4",
      "2x - 2",
      "3x + 5",
      "3x + 1",
      "2x - 4",
      "2x - 1",
      "3x + 3",
      "3x + 4",
      "2x + 3"
    ],
    "validPairs": [
      [
        "3x + 4",
        "2x - 3"
      ]
    ]
  },
  {
    "id": 161,
    "category": "theme2",
    "html": "6x<sup>2</sup> + 19x + 15",
    "options": [
      "2x - 8",
      "3x + 4",
      "2x + 4",
      "3x + 3",
      "3x + 6",
      "2x + 5",
      "2x - 3",
      "2x + 2",
      "3x + 5",
      "3x - 5",
      "3x + 8",
      "2x + 3"
    ],
    "validPairs": [
      [
        "3x + 5",
        "2x + 3"
      ]
    ]
  },
  {
    "id": 162,
    "category": "theme2",
    "html": "6x<sup>2</sup> + 19x + 10",
    "options": [
      "3x - 2",
      "3x + 3",
      "2x - 5",
      "3x + 1",
      "2x + 6",
      "2x + 4",
      "3x + 7",
      "2x + 5",
      "3x + 2",
      "2x - 7",
      "2x + 2",
      "3x + 5"
    ],
    "validPairs": [
      [
        "3x + 2",
        "2x + 5"
      ]
    ]
  },
  {
    "id": 163,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 2x - 1",
    "options": [
      "x - 4",
      "x - 1",
      "x + 1",
      "3x",
      "x - 2",
      "3x + 2",
      "x + 2",
      "x - 3",
      "x + 3",
      "3x - 2",
      "3x - 1",
      "3x + 1"
    ],
    "validPairs": [
      [
        "3x - 1",
        "x + 1"
      ]
    ]
  },
  {
    "id": 164,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 9x + 4",
    "options": [
      "2x + 2",
      "x - 5",
      "2x + 1",
      "2x - 1",
      "x - 4",
      "2x + 5",
      "x + 4",
      "x + 3",
      "2x + 3",
      "x + 5",
      "2x + 4",
      "x + 1"
    ],
    "validPairs": [
      [
        "2x + 1",
        "x + 4"
      ]
    ]
  },
  {
    "id": 165,
    "category": "theme2",
    "html": "3x<sup>2</sup> - 4x - 15",
    "options": [
      "x - 3",
      "3x + 6",
      "x + 3",
      "3x + 4",
      "x - 4",
      "x + 1",
      "3x + 5",
      "3x + 2",
      "3x - 3",
      "x - 2",
      "3x - 5",
      "x + 5"
    ],
    "validPairs": [
      [
        "3x + 5",
        "x - 3"
      ]
    ]
  },
  {
    "id": 166,
    "category": "theme2",
    "html": "6x<sup>2</sup> - 13x + 6",
    "options": [
      "x - 1",
      "2x - 4",
      "2x - 2",
      "3x - 2",
      "2x - 5",
      "3x + 2",
      "2x - 3",
      "3x - 3",
      "x + 1",
      "3x - 1",
      "3x + 5",
      "2x + 3"
    ],
    "validPairs": [
      [
        "2x - 3",
        "3x - 2"
      ]
    ]
  },
  {
    "id": 167,
    "category": "theme2",
    "html": "6x<sup>2</sup> - 5x - 4",
    "options": [
      "3x + 3",
      "3x - 5",
      "3x - 3",
      "2x + 3",
      "2x - 1",
      "2x - 3",
      "3x - 4",
      "2x + 2",
      "2x - 4",
      "2x + 1",
      "3x + 4",
      "3x + 1"
    ],
    "validPairs": [
      [
        "2x + 1",
        "3x - 4"
      ]
    ]
  },
  {
    "id": 168,
    "category": "theme2",
    "html": "4x<sup>2</sup> + 20x + 25",
    "options": [
      "x + 3",
      "2x + 5",
      "2x - 10",
      "2x - 5",
      "x - 1",
      "x + 1",
      "x + 2",
      "2x + 5",
      "2x + 6",
      "2x + 10",
      "x - 2",
      "2x + 4"
    ],
    "validPairs": [
      [
        "2x + 5",
        "2x + 5"
      ]
    ]
  },
  {
    "id": 169,
    "category": "theme2",
    "html": "9x<sup>2</sup> - 15x + 4",
    "options": [
      "3x - 2",
      "3x + 4",
      "3x - 1",
      "3x - 3",
      "x + 2",
      "3x - 5",
      "3x + 1",
      "x + 1",
      "3x - 4",
      "3x",
      "3x + 5",
      "x - 1"
    ],
    "validPairs": [
      [
        "3x - 1",
        "3x - 4"
      ]
    ]
  },
  {
    "id": 170,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 7x - 15",
    "options": [
      "2x + 2",
      "x - 2",
      "2x - 3",
      "x + 5",
      "x - 5",
      "2x + 5",
      "2x - 4",
      "2x - 2",
      "x - 3",
      "x + 4",
      "x + 6",
      "2x + 3"
    ],
    "validPairs": [
      [
        "2x - 3",
        "x + 5"
      ]
    ]
  },
  {
    "id": 171,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 3x - 2",
    "options": [
      "x - 2",
      "2x",
      "2x + 1",
      "x - 3",
      "x + 1",
      "2x - 1",
      "2x + 2",
      "x + 2",
      "x - 1",
      "x + 4",
      "x + 3",
      "2x - 2"
    ],
    "validPairs": [
      [
        "2x - 1",
        "x + 2"
      ]
    ]
  },
  {
    "id": 172,
    "category": "theme2",
    "html": "3x<sup>2</sup> - 7x - 6",
    "options": [
      "x + 1",
      "3x + 3",
      "3x + 2",
      "x + 3",
      "3x - 3",
      "x - 4",
      "3x - 1",
      "x - 3",
      "x - 2",
      "3x + 1",
      "x + 2",
      "3x - 2"
    ],
    "validPairs": [
      [
        "3x + 2",
        "x - 3"
      ]
    ]
  },
  {
    "id": 173,
    "category": "theme2",
    "html": "6x<sup>2</sup> + 13x + 6",
    "options": [
      "3x + 3",
      "3x + 2",
      "3x - 5",
      "x + 1",
      "x - 1",
      "2x + 2",
      "3x - 2",
      "2x + 4",
      "2x + 5",
      "2x - 3",
      "3x + 1",
      "2x + 3"
    ],
    "validPairs": [
      [
        "2x + 3",
        "3x + 2"
      ]
    ]
  },
  {
    "id": 174,
    "category": "theme2",
    "html": "6x<sup>2</sup> + 13x - 5",
    "options": [
      "3x + 1",
      "2x + 4",
      "2x - 5",
      "2x + 6",
      "3x - 2",
      "2x + 5",
      "2x - 1",
      "3x + 4",
      "3x + 5",
      "3x",
      "3x - 1",
      "2x - 4"
    ],
    "validPairs": [
      [
        "3x - 1",
        "2x + 5"
      ]
    ]
  },
  {
    "id": 175,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 11x - 20",
    "options": [
      "x + 6",
      "3x + 5",
      "x - 1",
      "3x - 3",
      "3x + 4",
      "x + 4",
      "x - 5",
      "3x + 1",
      "3x - 4",
      "3x - 5",
      "x + 5",
      "x - 4"
    ],
    "validPairs": [
      [
        "3x - 4",
        "x + 5"
      ]
    ]
  },
  {
    "id": 176,
    "category": "theme2",
    "html": "6x<sup>2</sup> - 7x - 5",
    "options": [
      "2x + 1",
      "3x + 1",
      "3x + 5",
      "3x - 5",
      "3x - 6",
      "2x + 2",
      "2x - 1",
      "2x + 3",
      "2x - 5",
      "3x - 4",
      "x + 1",
      "2x + 4"
    ],
    "validPairs": [
      [
        "3x - 5",
        "2x + 1"
      ]
    ]
  },
  {
    "id": 177,
    "category": "theme2",
    "html": "9x<sup>2</sup> - 3x - 20",
    "options": [
      "x + 1",
      "3x + 1",
      "3x - 4",
      "3x - 5",
      "x - 2",
      "x - 1",
      "3x - 6",
      "3x - 1",
      "3x + 5",
      "3x + 4",
      "3x + 3",
      "x + 2"
    ],
    "validPairs": [
      [
        "3x - 5",
        "3x + 4"
      ]
    ]
  },
  {
    "id": 178,
    "category": "theme2",
    "html": "4x<sup>2</sup> - 8x - 5",
    "options": [
      "2x - 1",
      "2x + 1",
      "2x + 2",
      "2x + 5",
      "2x - 4",
      "2x - 5",
      "x + 2",
      "x + 1",
      "2x + 3",
      "2x + 4",
      "x - 1",
      "2x - 6"
    ],
    "validPairs": [
      [
        "2x + 1",
        "2x - 5"
      ]
    ]
  },
  {
    "id": 179,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 9x - 5",
    "options": [
      "2x + 4",
      "2x + 1",
      "x - 1",
      "x + 6",
      "x + 4",
      "2x - 2",
      "x - 4",
      "2x",
      "2x - 1",
      "x + 5",
      "x - 5",
      "2x + 5"
    ],
    "validPairs": [
      [
        "2x - 1",
        "x + 5"
      ]
    ]
  },
  {
    "id": 180,
    "category": "theme2",
    "html": "3x<sup>2</sup> + x - 2",
    "options": [
      "x + 1",
      "3x + 2",
      "3x - 1",
      "3x + 1",
      "x + 4",
      "3x - 3",
      "x - 2",
      "x - 1",
      "x - 3",
      "x + 2",
      "3x - 2",
      "x + 3"
    ],
    "validPairs": [
      [
        "3x - 2",
        "x + 1"
      ]
    ]
  },
  {
    "id": 181,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 7x + 4",
    "options": [
      "x - 2",
      "x + 1",
      "x + 2",
      "x - 5",
      "x + 3",
      "x + 4",
      "3x + 5",
      "x - 1",
      "3x + 1",
      "3x + 3",
      "3x - 4",
      "3x + 4"
    ],
    "validPairs": [
      [
        "3x + 4",
        "x + 1"
      ]
    ]
  },
  {
    "id": 182,
    "category": "theme2",
    "html": "6x<sup>2</sup> - 11x + 3",
    "options": [
      "3x - 1",
      "2x - 2",
      "3x + 4",
      "2x - 3",
      "3x - 3",
      "3x - 2",
      "3x",
      "x + 1",
      "2x - 4",
      "2x + 3",
      "2x - 1",
      "3x + 1"
    ],
    "validPairs": [
      [
        "2x - 3",
        "3x - 1"
      ]
    ]
  },
  {
    "id": 183,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 10x - 25",
    "options": [
      "x - 8",
      "x + 5",
      "3x - 4",
      "x + 6",
      "x - 5",
      "3x + 5",
      "3x - 5",
      "x + 4",
      "3x - 2",
      "3x - 6",
      "x - 1",
      "x + 1"
    ],
    "validPairs": [
      [
        "3x - 5",
        "x + 5"
      ]
    ]
  },
  {
    "id": 184,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 5x - 25",
    "options": [
      "x + 4",
      "x + 6",
      "2x - 5",
      "x + 5",
      "x - 5",
      "x - 8",
      "2x - 2",
      "x + 1",
      "x - 1",
      "2x - 4",
      "2x + 5",
      "2x - 6"
    ],
    "validPairs": [
      [
        "2x - 5",
        "x + 5"
      ]
    ]
  },
  {
    "id": 185,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 3x - 5",
    "options": [
      "x - 4",
      "2x + 4",
      "x - 2",
      "x - 1",
      "x + 5",
      "2x - 1",
      "x + 1",
      "2x + 6",
      "2x + 5",
      "x",
      "2x - 5",
      "x + 2"
    ],
    "validPairs": [
      [
        "2x + 5",
        "x - 1"
      ]
    ]
  },
  {
    "id": 186,
    "category": "theme2",
    "html": "2x<sup>2</sup> - 9x + 4",
    "options": [
      "x - 5",
      "2x - 5",
      "x + 5",
      "2x - 2",
      "2x - 1",
      "2x + 1",
      "2x",
      "x - 3",
      "x - 4",
      "x - 1",
      "x + 4",
      "2x - 4"
    ],
    "validPairs": [
      [
        "2x - 1",
        "x - 4"
      ]
    ]
  },
  {
    "id": 187,
    "category": "theme2",
    "html": "3x<sup>2</sup> - 17x + 20",
    "options": [
      "3x + 5",
      "3x - 9",
      "x + 4",
      "x - 1",
      "x - 5",
      "3x - 4",
      "3x - 6",
      "x - 4",
      "3x - 5",
      "x + 9",
      "x + 1",
      "x - 3"
    ],
    "validPairs": [
      [
        "3x - 5",
        "x - 4"
      ]
    ]
  },
  {
    "id": 188,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 9x + 10",
    "options": [
      "2x + 7",
      "2x + 6",
      "2x - 5",
      "x + 2",
      "x + 3",
      "x + 1",
      "x - 7",
      "2x + 4",
      "x - 2",
      "2x + 5",
      "2x + 2",
      "x + 5"
    ],
    "validPairs": [
      [
        "2x + 5",
        "x + 2"
      ]
    ]
  },
  {
    "id": 189,
    "category": "theme2",
    "html": "3x<sup>2</sup> - 11x - 4",
    "options": [
      "3x + 1",
      "x - 5",
      "x - 4",
      "3x - 1",
      "x - 3",
      "x + 3",
      "3x - 3",
      "3x - 4",
      "x + 1",
      "3x + 3",
      "x + 4",
      "3x + 2"
    ],
    "validPairs": [
      [
        "3x + 1",
        "x - 4"
      ]
    ]
  },
  {
    "id": 190,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 3x - 20",
    "options": [
      "2x + 4",
      "2x - 1",
      "2x - 5",
      "2x + 5",
      "x - 4",
      "x + 1",
      "2x - 4",
      "x + 4",
      "x + 3",
      "x + 5",
      "2x - 6",
      "x - 5"
    ],
    "validPairs": [
      [
        "2x - 5",
        "x + 4"
      ]
    ]
  },
  {
    "id": 191,
    "category": "theme2",
    "html": "6x<sup>2</sup> - 11x - 10",
    "options": [
      "2x + 3",
      "3x - 3",
      "2x - 5",
      "3x + 1",
      "3x - 5",
      "2x - 4",
      "2x - 6",
      "3x - 2",
      "2x + 5",
      "3x + 2",
      "3x + 3",
      "2x + 2"
    ],
    "validPairs": [
      [
        "3x + 2",
        "2x - 5"
      ]
    ]
  },
  {
    "id": 192,
    "category": "theme2",
    "html": "4x<sup>2</sup> + 16x + 15",
    "options": [
      "2x + 3",
      "2x - 8",
      "2x + 5",
      "x - 1",
      "2x - 3",
      "2x + 4",
      "2x + 8",
      "x + 1",
      "2x + 2",
      "x + 2",
      "2x + 6",
      "2x - 5"
    ],
    "validPairs": [
      [
        "2x + 3",
        "2x + 5"
      ]
    ]
  },
  {
    "id": 193,
    "category": "theme2",
    "html": "6x<sup>2</sup> - 19x + 15",
    "options": [
      "3x - 4",
      "3x - 5",
      "2x + 8",
      "2x - 3",
      "2x + 3",
      "3x - 3",
      "2x - 4",
      "3x - 6",
      "3x - 8",
      "2x - 5",
      "3x + 5",
      "2x - 2"
    ],
    "validPairs": [
      [
        "3x - 5",
        "2x - 3"
      ]
    ]
  },
  {
    "id": 194,
    "category": "theme2",
    "html": "4x<sup>2</sup> - 4x - 15",
    "options": [
      "2x + 4",
      "2x + 2",
      "2x - 3",
      "2x - 6",
      "2x - 4",
      "x + 1",
      "2x + 5",
      "x + 2",
      "x - 1",
      "2x - 5",
      "2x + 3",
      "2x - 2"
    ],
    "validPairs": [
      [
        "2x + 3",
        "2x - 5"
      ]
    ]
  },
  {
    "id": 195,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 7x - 4",
    "options": [
      "2x",
      "x + 4",
      "2x + 1",
      "2x + 3",
      "x + 3",
      "2x + 4",
      "x - 3",
      "x - 1",
      "x + 5",
      "2x - 2",
      "x - 4",
      "2x - 1"
    ],
    "validPairs": [
      [
        "2x - 1",
        "x + 4"
      ]
    ]
  },
  {
    "id": 196,
    "category": "theme2",
    "html": "3x<sup>2</sup> - 4x + 1",
    "options": [
      "x",
      "x - 1",
      "x + 1",
      "3x + 1",
      "3x",
      "x - 2",
      "x - 3",
      "3x - 2",
      "x + 3",
      "x + 2",
      "x + 4",
      "3x - 1"
    ],
    "validPairs": [
      [
        "3x - 1",
        "x - 1"
      ]
    ]
  },
  {
    "id": 197,
    "category": "theme2",
    "html": "6x<sup>2</sup> - 19x + 10",
    "options": [
      "2x - 7",
      "3x + 2",
      "3x - 3",
      "3x - 5",
      "3x - 1",
      "2x - 2",
      "3x + 7",
      "3x - 2",
      "2x + 5",
      "2x - 4",
      "2x - 6",
      "2x - 5"
    ],
    "validPairs": [
      [
        "2x - 5",
        "3x - 2"
      ]
    ]
  },
  {
    "id": 198,
    "category": "theme2",
    "html": "2x<sup>2</sup> - 7x + 5",
    "options": [
      "x",
      "2x - 5",
      "2x + 5",
      "2x - 6",
      "x + 6",
      "x - 2",
      "x + 1",
      "x + 2",
      "x - 1",
      "2x - 4",
      "2x - 1",
      "x - 5"
    ],
    "validPairs": [
      [
        "2x - 5",
        "x - 1"
      ]
    ]
  },
  {
    "id": 199,
    "category": "theme2",
    "html": "6x<sup>2</sup> - x - 2",
    "options": [
      "3x - 1",
      "2x - 1",
      "2x + 3",
      "x - 1",
      "3x + 1",
      "2x + 2",
      "3x + 2",
      "3x - 3",
      "2x + 1",
      "3x - 2",
      "x + 1",
      "2x - 2"
    ],
    "validPairs": [
      [
        "2x + 1",
        "3x - 2"
      ]
    ]
  },
  {
    "id": 200,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 20x + 25",
    "options": [
      "x - 10",
      "x - 5",
      "3x + 10",
      "3x + 5",
      "3x + 6",
      "x + 1",
      "x + 6",
      "3x + 4",
      "x + 4",
      "x + 5",
      "3x - 5",
      "x - 1"
    ],
    "validPairs": [
      [
        "3x + 5",
        "x + 5"
      ]
    ]
  },
  {
    "id": 201,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 15x - 50",
    "options": [
      "x + 6",
      "x + 10",
      "x + 1",
      "x - 10",
      "x + 5",
      "-x + 5",
      "-x - 5",
      "x - 5",
      "-x + 10",
      "-x - 11",
      "x - 1",
      "-x - 10"
    ],
    "validPairs": [
      [
        "-x - 5",
        "x + 10"
      ],
      [
        "x + 5",
        "-x - 10"
      ]
    ]
  },
  {
    "id": 202,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 11x - 10",
    "options": [
      "-x + 10",
      "x - 2",
      "x - 10",
      "x - 1",
      "x + 10",
      "x + 2",
      "x + 3",
      "-x + 1",
      "x + 1",
      "-x - 11",
      "-x - 10",
      "-x - 1"
    ],
    "validPairs": [
      [
        "-x - 1",
        "x + 10"
      ],
      [
        "x + 1",
        "-x - 10"
      ]
    ]
  },
  {
    "id": 203,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 3x - 2",
    "options": [
      "x + 2",
      "-x - 2",
      "x - 1",
      "-x + 2",
      "-x - 1",
      "x + 3",
      "x + 4",
      "x + 1",
      "-x + 1",
      "x - 2",
      "-x - 3",
      "x - 3"
    ],
    "validPairs": [
      [
        "-x - 1",
        "x + 2"
      ],
      [
        "x + 1",
        "-x - 2"
      ]
    ]
  },
  {
    "id": 204,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 23x - 130",
    "options": [
      "x - 10",
      "x + 1",
      "-x - 14",
      "x + 11",
      "-x - 10",
      "x + 10",
      "-x + 13",
      "x - 1",
      "x - 13",
      "x + 13",
      "-x - 13",
      "-x + 10"
    ],
    "validPairs": [
      [
        "-x - 10",
        "x + 13"
      ],
      [
        "x + 10",
        "-x - 13"
      ]
    ]
  },
  {
    "id": 205,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 18x - 65",
    "options": [
      "x + 5",
      "-x + 13",
      "-x - 5",
      "x - 1",
      "x - 5",
      "x + 1",
      "x + 13",
      "-x - 14",
      "-x + 5",
      "x + 6",
      "x - 13",
      "-x - 13"
    ],
    "validPairs": [
      [
        "-x - 5",
        "x + 13"
      ],
      [
        "x + 5",
        "-x - 13"
      ]
    ]
  },
  {
    "id": 206,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 14x - 48",
    "options": [
      "-x - 6",
      "-x + 8",
      "x + 7",
      "-x + 6",
      "-x - 9",
      "x - 8",
      "x - 1",
      "x + 6",
      "x - 6",
      "x + 1",
      "x + 8",
      "-x - 8"
    ],
    "validPairs": [
      [
        "-x - 6",
        "x + 8"
      ],
      [
        "x + 6",
        "-x - 8"
      ]
    ]
  },
  {
    "id": 207,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 17x - 72",
    "options": [
      "-x - 9",
      "x - 9",
      "-x - 10",
      "x - 1",
      "x + 1",
      "-x + 8",
      "x + 8",
      "-x + 9",
      "x - 8",
      "-x - 8",
      "x + 2",
      "x + 9"
    ],
    "validPairs": [
      [
        "-x - 8",
        "x + 9"
      ],
      [
        "x + 8",
        "-x - 9"
      ]
    ]
  },
  {
    "id": 208,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 15x - 26",
    "options": [
      "x + 13",
      "x - 2",
      "-x - 13",
      "x + 2",
      "x - 13",
      "x + 1",
      "-x - 2",
      "x - 1",
      "-x - 14",
      "x + 3",
      "-x + 13",
      "-x + 2"
    ],
    "validPairs": [
      [
        "-x - 2",
        "x + 13"
      ],
      [
        "x + 2",
        "-x - 13"
      ]
    ]
  },
  {
    "id": 209,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 7x - 12",
    "options": [
      "x + 4",
      "x - 3",
      "-x - 5",
      "-x + 4",
      "x - 1",
      "-x - 4",
      "x + 3",
      "-x - 3",
      "-x + 3",
      "x - 4",
      "x + 2",
      "x + 1"
    ],
    "validPairs": [
      [
        "-x - 3",
        "x + 4"
      ],
      [
        "x + 3",
        "-x - 4"
      ]
    ]
  },
  {
    "id": 210,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 9x - 18",
    "options": [
      "-x - 6",
      "-x - 3",
      "x + 1",
      "x - 3",
      "x - 6",
      "-x + 6",
      "x + 6",
      "x - 1",
      "-x + 3",
      "x + 3",
      "x + 4",
      "-x - 7"
    ],
    "validPairs": [
      [
        "-x - 3",
        "x + 6"
      ],
      [
        "x + 3",
        "-x - 6"
      ]
    ]
  },
  {
    "id": 211,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 15x - 54",
    "options": [
      "x - 9",
      "x + 7",
      "x - 1",
      "-x + 9",
      "-x - 6",
      "-x - 9",
      "x + 1",
      "-x - 10",
      "x - 6",
      "-x + 6",
      "x + 6",
      "x + 9"
    ],
    "validPairs": [
      [
        "-x - 6",
        "x + 9"
      ],
      [
        "x + 6",
        "-x - 9"
      ]
    ]
  },
  {
    "id": 212,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 10x - 24",
    "options": [
      "x + 5",
      "x - 4",
      "x - 6",
      "-x + 4",
      "x + 4",
      "x + 6",
      "-x - 4",
      "-x - 7",
      "-x - 6",
      "-x + 6",
      "x + 1",
      "x - 1"
    ],
    "validPairs": [
      [
        "-x - 4",
        "x + 6"
      ],
      [
        "x + 4",
        "-x - 6"
      ]
    ]
  },
  {
    "id": 213,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 16x - 55",
    "options": [
      "-x - 5",
      "x + 5",
      "x + 1",
      "x + 11",
      "x - 5",
      "x + 6",
      "-x - 11",
      "x - 1",
      "-x + 11",
      "x - 11",
      "-x + 5",
      "-x - 12"
    ],
    "validPairs": [
      [
        "-x - 5",
        "x + 11"
      ],
      [
        "x + 5",
        "-x - 11"
      ]
    ]
  },
  {
    "id": 214,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 21x - 98",
    "options": [
      "x + 14",
      "-x - 7",
      "x - 7",
      "-x + 7",
      "x + 8",
      "x - 1",
      "x + 1",
      "x + 7",
      "x - 14",
      "-x + 14",
      "-x - 14",
      "-x - 15"
    ],
    "validPairs": [
      [
        "-x - 7",
        "x + 14"
      ],
      [
        "x + 7",
        "-x - 14"
      ]
    ]
  },
  {
    "id": 215,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 19x - 84",
    "options": [
      "-x - 12",
      "x + 8",
      "x + 7",
      "-x + 12",
      "x + 12",
      "-x - 13",
      "-x - 7",
      "x - 1",
      "x + 1",
      "x - 7",
      "-x + 7",
      "x - 12"
    ],
    "validPairs": [
      [
        "-x - 7",
        "x + 12"
      ],
      [
        "x + 7",
        "-x - 12"
      ]
    ]
  },
  {
    "id": 216,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 16x - 48",
    "options": [
      "x + 5",
      "x + 12",
      "x + 4",
      "-x - 13",
      "-x - 4",
      "x - 12",
      "-x + 4",
      "x - 4",
      "x + 1",
      "-x - 12",
      "-x + 12",
      "x - 1"
    ],
    "validPairs": [
      [
        "-x - 4",
        "x + 12"
      ],
      [
        "x + 4",
        "-x - 12"
      ]
    ]
  },
  {
    "id": 217,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 13x - 36",
    "options": [
      "x - 1",
      "-x + 4",
      "-x - 4",
      "-x + 9",
      "x + 5",
      "x + 9",
      "x - 9",
      "-x - 10",
      "-x - 9",
      "x - 4",
      "x + 1",
      "x + 4"
    ],
    "validPairs": [
      [
        "-x - 4",
        "x + 9"
      ],
      [
        "x + 4",
        "-x - 9"
      ]
    ]
  },
  {
    "id": 218,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 19x - 70",
    "options": [
      "x + 14",
      "x + 1",
      "-x - 14",
      "x - 14",
      "x + 5",
      "-x - 5",
      "x - 5",
      "x + 6",
      "-x + 5",
      "x - 1",
      "-x + 14",
      "-x - 15"
    ],
    "validPairs": [
      [
        "-x - 5",
        "x + 14"
      ],
      [
        "x + 5",
        "-x - 14"
      ]
    ]
  },
  {
    "id": 219,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 17x - 66",
    "options": [
      "-x + 6",
      "-x + 11",
      "x + 11",
      "x + 7",
      "-x - 11",
      "-x - 12",
      "x - 6",
      "-x - 6",
      "x + 6",
      "x - 11",
      "x - 1",
      "x + 1"
    ],
    "validPairs": [
      [
        "-x - 6",
        "x + 11"
      ],
      [
        "x + 6",
        "-x - 11"
      ]
    ]
  },
  {
    "id": 220,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 21x - 90",
    "options": [
      "x + 1",
      "x - 1",
      "x - 15",
      "-x - 16",
      "-x + 6",
      "x + 6",
      "-x + 15",
      "x + 7",
      "-x - 15",
      "x - 6",
      "x + 15",
      "-x - 6"
    ],
    "validPairs": [
      [
        "-x - 6",
        "x + 15"
      ],
      [
        "x + 6",
        "-x - 15"
      ]
    ]
  },
  {
    "id": 221,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 18x - 77",
    "options": [
      "-x - 12",
      "x + 7",
      "-x + 7",
      "x + 8",
      "x - 1",
      "x + 1",
      "-x - 11",
      "x - 7",
      "x + 11",
      "-x + 11",
      "-x - 7",
      "x - 11"
    ],
    "validPairs": [
      [
        "-x - 7",
        "x + 11"
      ],
      [
        "x + 7",
        "-x - 11"
      ]
    ]
  },
  {
    "id": 222,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 17x - 60",
    "options": [
      "x - 5",
      "x + 12",
      "-x + 5",
      "x - 1",
      "-x - 5",
      "-x - 13",
      "x + 5",
      "x + 1",
      "x + 6",
      "-x - 12",
      "-x + 12",
      "x - 12"
    ],
    "validPairs": [
      [
        "-x - 5",
        "x + 12"
      ],
      [
        "x + 5",
        "-x - 12"
      ]
    ]
  },
  {
    "id": 223,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 10x - 9",
    "options": [
      "-x - 9",
      "-x - 10",
      "x + 3",
      "-x + 9",
      "-x + 1",
      "x + 1",
      "x + 2",
      "x - 2",
      "-x - 1",
      "x - 1",
      "x + 9",
      "x - 9"
    ],
    "validPairs": [
      [
        "-x - 1",
        "x + 9"
      ],
      [
        "x + 1",
        "-x - 9"
      ]
    ]
  },
  {
    "id": 224,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 10x - 16",
    "options": [
      "-x - 9",
      "-x - 2",
      "-x + 2",
      "x + 8",
      "-x + 8",
      "-x - 8",
      "x - 2",
      "x - 8",
      "x + 1",
      "x - 1",
      "x + 2",
      "x + 3"
    ],
    "validPairs": [
      [
        "-x - 2",
        "x + 8"
      ],
      [
        "x + 2",
        "-x - 8"
      ]
    ]
  },
  {
    "id": 225,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 14x - 33",
    "options": [
      "-x + 11",
      "x + 4",
      "x - 1",
      "-x - 11",
      "x + 11",
      "x - 3",
      "x - 11",
      "-x - 3",
      "-x - 12",
      "-x + 3",
      "x + 1",
      "x + 3"
    ],
    "validPairs": [
      [
        "-x - 3",
        "x + 11"
      ],
      [
        "x + 3",
        "-x - 11"
      ]
    ]
  },
  {
    "id": 226,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 26x + 84",
    "options": [
      "x + 7",
      "2x + 13",
      "x + 6",
      "x - 7",
      "x + 1",
      "2x - 14",
      "x - 1",
      "2x - 12",
      "x + 8",
      "2x + 14",
      "2x + 12",
      "x - 6"
    ],
    "validPairs": [
      [
        "2x + 12",
        "x + 7"
      ],
      [
        "x + 6",
        "2x + 14"
      ]
    ]
  },
  {
    "id": 227,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 20x + 42",
    "options": [
      "2x + 6",
      "2x + 7",
      "2x - 6",
      "x - 3",
      "x + 8",
      "x + 1",
      "x + 3",
      "x + 7",
      "x - 7",
      "2x + 14",
      "x - 1",
      "2x - 14"
    ],
    "validPairs": [
      [
        "2x + 6",
        "x + 7"
      ],
      [
        "x + 3",
        "2x + 14"
      ]
    ]
  },
  {
    "id": 228,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 24x + 22",
    "options": [
      "2x + 2",
      "x - 11",
      "x + 2",
      "2x + 3",
      "2x - 2",
      "2x + 22",
      "x + 1",
      "2x - 22",
      "x + 11",
      "x - 2",
      "x - 1",
      "x + 12"
    ],
    "validPairs": [
      [
        "2x + 2",
        "x + 11"
      ],
      [
        "x + 1",
        "2x + 22"
      ]
    ]
  },
  {
    "id": 229,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 24x + 70",
    "options": [
      "2x - 10",
      "x - 7",
      "2x + 14",
      "x - 5",
      "2x + 11",
      "x + 1",
      "2x + 10",
      "2x - 14",
      "x + 5",
      "x + 7",
      "x - 1",
      "x + 8"
    ],
    "validPairs": [
      [
        "2x + 10",
        "x + 7"
      ],
      [
        "x + 5",
        "2x + 14"
      ]
    ]
  },
  {
    "id": 230,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 22x + 60",
    "options": [
      "x + 1",
      "2x + 10",
      "2x - 12",
      "2x + 12",
      "x - 6",
      "x + 6",
      "2x - 10",
      "x + 7",
      "x - 5",
      "2x + 11",
      "x + 5",
      "x - 1"
    ],
    "validPairs": [
      [
        "2x + 10",
        "x + 6"
      ],
      [
        "x + 5",
        "2x + 12"
      ]
    ]
  },
  {
    "id": 231,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 42x + 220",
    "options": [
      "2x + 20",
      "2x - 22",
      "x - 10",
      "2x - 20",
      "x + 11",
      "x - 1",
      "2x + 22",
      "x + 12",
      "x + 10",
      "2x + 21",
      "x + 1",
      "x - 11"
    ],
    "validPairs": [
      [
        "2x + 20",
        "x + 11"
      ],
      [
        "x + 10",
        "2x + 22"
      ]
    ]
  },
  {
    "id": 232,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 36x + 112",
    "options": [
      "2x + 9",
      "x + 4",
      "x - 1",
      "2x - 8",
      "2x + 28",
      "x - 4",
      "x + 14",
      "x - 14",
      "x + 1",
      "2x - 28",
      "2x + 8",
      "x + 15"
    ],
    "validPairs": [
      [
        "2x + 8",
        "x + 14"
      ],
      [
        "x + 4",
        "2x + 28"
      ]
    ]
  },
  {
    "id": 233,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 16x + 14",
    "options": [
      "2x + 14",
      "x - 2",
      "2x - 14",
      "2x + 3",
      "x + 8",
      "2x + 2",
      "2x - 2",
      "x + 7",
      "x + 1",
      "x + 2",
      "x - 7",
      "x - 1"
    ],
    "validPairs": [
      [
        "2x + 2",
        "x + 7"
      ],
      [
        "x + 1",
        "2x + 14"
      ]
    ]
  },
  {
    "id": 234,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 36x + 90",
    "options": [
      "x + 15",
      "x - 3",
      "x + 1",
      "2x + 6",
      "x - 1",
      "2x - 30",
      "x + 16",
      "x - 15",
      "x + 3",
      "2x - 6",
      "2x + 7",
      "2x + 30"
    ],
    "validPairs": [
      [
        "2x + 6",
        "x + 15"
      ],
      [
        "x + 3",
        "2x + 30"
      ]
    ]
  },
  {
    "id": 235,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 28x + 90",
    "options": [
      "x + 5",
      "x - 9",
      "x - 1",
      "x + 9",
      "2x + 18",
      "x + 10",
      "x - 5",
      "2x + 10",
      "x + 1",
      "2x - 18",
      "2x + 11",
      "2x - 10"
    ],
    "validPairs": [
      [
        "2x + 10",
        "x + 9"
      ],
      [
        "x + 5",
        "2x + 18"
      ]
    ]
  },
  {
    "id": 236,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 30x + 88",
    "options": [
      "2x + 9",
      "x - 4",
      "x + 11",
      "x - 11",
      "2x - 22",
      "x + 4",
      "x + 12",
      "2x + 8",
      "2x - 8",
      "2x + 22",
      "x + 1",
      "x - 1"
    ],
    "validPairs": [
      [
        "2x + 8",
        "x + 11"
      ],
      [
        "x + 4",
        "2x + 22"
      ]
    ]
  },
  {
    "id": 237,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 48x + 286",
    "options": [
      "x + 1",
      "x + 11",
      "2x + 22",
      "2x + 23",
      "x - 13",
      "2x - 22",
      "x + 13",
      "x - 11",
      "2x - 26",
      "x + 14",
      "x - 1",
      "2x + 26"
    ],
    "validPairs": [
      [
        "2x + 22",
        "x + 13"
      ],
      [
        "x + 11",
        "2x + 26"
      ]
    ]
  },
  {
    "id": 238,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 34x + 140",
    "options": [
      "2x + 14",
      "x + 10",
      "2x + 20",
      "x - 1",
      "x - 7",
      "x + 1",
      "x - 10",
      "x + 7",
      "2x - 14",
      "2x + 15",
      "2x - 20",
      "x + 11"
    ],
    "validPairs": [
      [
        "2x + 14",
        "x + 10"
      ],
      [
        "x + 7",
        "2x + 20"
      ]
    ]
  },
  {
    "id": 239,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 46x + 240",
    "options": [
      "2x + 30",
      "2x - 30",
      "x - 15",
      "2x - 16",
      "x + 16",
      "x - 1",
      "2x + 16",
      "x - 8",
      "x + 8",
      "x + 15",
      "x + 1",
      "2x + 17"
    ],
    "validPairs": [
      [
        "2x + 16",
        "x + 15"
      ],
      [
        "x + 8",
        "2x + 30"
      ]
    ]
  },
  {
    "id": 240,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 46x + 252",
    "options": [
      "2x + 18",
      "x + 1",
      "2x + 19",
      "x + 15",
      "x + 9",
      "2x - 18",
      "x + 14",
      "x - 14",
      "x - 9",
      "2x + 28",
      "2x - 28",
      "x - 1"
    ],
    "validPairs": [
      [
        "2x + 18",
        "x + 14"
      ],
      [
        "x + 9",
        "2x + 28"
      ]
    ]
  },
  {
    "id": 241,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 26x + 60",
    "options": [
      "2x + 7",
      "2x + 6",
      "x + 11",
      "x - 10",
      "2x + 20",
      "x + 3",
      "2x - 20",
      "2x - 6",
      "x - 3",
      "x - 1",
      "x + 1",
      "x + 10"
    ],
    "validPairs": [
      [
        "2x + 6",
        "x + 10"
      ],
      [
        "x + 3",
        "2x + 20"
      ]
    ]
  },
  {
    "id": 242,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 24x + 40",
    "options": [
      "x + 2",
      "2x + 4",
      "2x + 5",
      "x + 11",
      "2x + 20",
      "2x - 4",
      "x - 2",
      "x + 1",
      "2x - 20",
      "x - 10",
      "x + 10",
      "x - 1"
    ],
    "validPairs": [
      [
        "2x + 4",
        "x + 10"
      ],
      [
        "x + 2",
        "2x + 20"
      ]
    ]
  },
  {
    "id": 243,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 32x + 78",
    "options": [
      "x + 3",
      "2x + 6",
      "x - 1",
      "2x + 26",
      "x + 13",
      "x - 3",
      "2x + 7",
      "x + 14",
      "x + 1",
      "2x - 26",
      "2x - 6",
      "x - 13"
    ],
    "validPairs": [
      [
        "2x + 6",
        "x + 13"
      ],
      [
        "x + 3",
        "2x + 26"
      ]
    ]
  },
  {
    "id": 244,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 34x + 84",
    "options": [
      "x + 3",
      "2x - 28",
      "2x + 7",
      "2x - 6",
      "2x + 28",
      "x + 15",
      "x - 3",
      "x + 1",
      "x - 1",
      "x - 14",
      "x + 14",
      "2x + 6"
    ],
    "validPairs": [
      [
        "2x + 6",
        "x + 14"
      ],
      [
        "x + 3",
        "2x + 28"
      ]
    ]
  },
  {
    "id": 245,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 14x + 20",
    "options": [
      "x - 1",
      "x + 5",
      "x - 2",
      "x - 5",
      "2x + 5",
      "2x - 10",
      "2x + 4",
      "x + 6",
      "x + 1",
      "2x - 4",
      "x + 2",
      "2x + 10"
    ],
    "validPairs": [
      [
        "2x + 4",
        "x + 5"
      ],
      [
        "x + 2",
        "2x + 10"
      ]
    ]
  },
  {
    "id": 246,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 44x + 210",
    "options": [
      "2x - 14",
      "2x + 15",
      "x - 15",
      "2x + 30",
      "x + 15",
      "x + 16",
      "2x - 30",
      "x - 7",
      "2x + 14",
      "x + 7",
      "x - 1",
      "x + 1"
    ],
    "validPairs": [
      [
        "2x + 14",
        "x + 15"
      ],
      [
        "x + 7",
        "2x + 30"
      ]
    ]
  },
  {
    "id": 247,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 14x + 12",
    "options": [
      "x - 1",
      "2x + 3",
      "x + 1",
      "2x - 12",
      "2x - 2",
      "x + 2",
      "x + 7",
      "x - 6",
      "2x + 12",
      "2x + 2",
      "x + 6",
      "x - 2"
    ],
    "validPairs": [
      [
        "2x + 2",
        "x + 6"
      ],
      [
        "x + 1",
        "2x + 12"
      ]
    ]
  },
  {
    "id": 248,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 26x + 44",
    "options": [
      "x + 2",
      "x - 11",
      "2x - 4",
      "x + 1",
      "2x + 22",
      "2x + 5",
      "x + 12",
      "x - 2",
      "x + 11",
      "2x - 22",
      "x - 1",
      "2x + 4"
    ],
    "validPairs": [
      [
        "2x + 4",
        "x + 11"
      ],
      [
        "x + 2",
        "2x + 22"
      ]
    ]
  },
  {
    "id": 249,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 18x + 16",
    "options": [
      "2x - 2",
      "2x + 2",
      "x - 1",
      "x - 8",
      "2x + 16",
      "x + 9",
      "x + 1",
      "2x + 3",
      "2x - 16",
      "x + 2",
      "x - 2",
      "x + 8"
    ],
    "validPairs": [
      [
        "2x + 2",
        "x + 8"
      ],
      [
        "x + 1",
        "2x + 16"
      ]
    ]
  },
  {
    "id": 250,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 22x + 48",
    "options": [
      "x + 1",
      "2x - 16",
      "x - 3",
      "2x - 6",
      "x - 1",
      "x - 8",
      "2x + 16",
      "x + 3",
      "2x + 6",
      "x + 9",
      "2x + 7",
      "x + 8"
    ],
    "validPairs": [
      [
        "2x + 6",
        "x + 8"
      ],
      [
        "x + 3",
        "2x + 16"
      ]
    ]
  }
];
