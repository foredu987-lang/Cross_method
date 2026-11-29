// 一元二次式因式分解題庫（共 200 題：基礎係數1且一次項為正共100題 + 進階係數不為1共50題 + 高階負號與公因式共50題）
const QUESTION_BANK = [
  {
    "id": 1,
    "category": "theme1",
    "html": "x<sup>2</sup> + 16x + 48",
    "options": [
      "x - 4",
      "x + 12",
      "x + 11",
      "x - 12",
      "x + 13",
      "x + 3",
      "x - 15",
      "x - 16",
      "x + 16",
      "x + 7",
      "x + 4",
      "x + 5"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 12"
      ]
    ]
  },
  {
    "id": 2,
    "category": "theme1",
    "html": "x<sup>2</sup> + x - 12",
    "options": [
      "x + 5",
      "x + 4",
      "x + 3",
      "x - 2",
      "x - 4",
      "x - 5",
      "x - 1",
      "x + 2",
      "x - 12",
      "x + 1",
      "x + 12",
      "x - 3"
    ],
    "validPairs": [
      [
        "x + 4",
        "x - 3"
      ]
    ]
  },
  {
    "id": 3,
    "category": "theme1",
    "html": "x<sup>2</sup> + 5x - 24",
    "options": [
      "x - 4",
      "x",
      "x + 3",
      "x - 2",
      "x - 8",
      "x - 5",
      "x + 9",
      "x + 11",
      "x + 8",
      "x + 7",
      "x + 5",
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
    "id": 4,
    "category": "theme1",
    "html": "x<sup>2</sup> + 11x + 10",
    "options": [
      "x + 11",
      "x + 1",
      "x - 1",
      "x + 2",
      "x + 10",
      "x - 2",
      "x + 3",
      "x - 10",
      "x - 11",
      "x - 3",
      "x + 9",
      "x + 4"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 10"
      ]
    ]
  },
  {
    "id": 5,
    "category": "theme1",
    "html": "x<sup>2</sup> + x - 30",
    "options": [
      "x + 2",
      "x + 5",
      "x + 3",
      "x - 4",
      "x + 9",
      "x - 5",
      "x - 2",
      "x - 6",
      "x + 6",
      "x - 1",
      "x + 7",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 6",
        "x - 5"
      ]
    ]
  },
  {
    "id": 6,
    "category": "theme1",
    "html": "x<sup>2</sup> + 15x + 50",
    "options": [
      "x - 13",
      "x - 10",
      "x - 15",
      "x + 4",
      "x + 5",
      "x + 15",
      "x + 11",
      "x + 10",
      "x + 6",
      "x + 9",
      "x + 8",
      "x - 5"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 10"
      ]
    ]
  },
  {
    "id": 7,
    "category": "theme1",
    "html": "x<sup>2</sup> + 3x + 2",
    "options": [
      "x + 5",
      "x - 4",
      "x + 4",
      "x + 6",
      "x - 3",
      "x + 3",
      "x - 5",
      "x + 2",
      "x + 1",
      "x - 1",
      "x - 6",
      "x - 2"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 2"
      ]
    ]
  },
  {
    "id": 8,
    "category": "theme1",
    "html": "x<sup>2</sup> + x - 20",
    "options": [
      "x + 2",
      "x + 3",
      "x - 4",
      "x + 6",
      "x - 3",
      "x + 1",
      "x - 1",
      "x - 2",
      "x + 8",
      "x + 5",
      "x + 4",
      "x - 5"
    ],
    "validPairs": [
      [
        "x + 5",
        "x - 4"
      ]
    ]
  },
  {
    "id": 9,
    "category": "theme1",
    "html": "x<sup>2</sup> + 7x + 10",
    "options": [
      "x - 5",
      "x + 7",
      "x + 1",
      "x - 2",
      "x + 2",
      "x - 10",
      "x + 6",
      "x + 3",
      "x + 4",
      "x - 7",
      "x + 10",
      "x + 5"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 5"
      ]
    ]
  },
  {
    "id": 10,
    "category": "theme1",
    "html": "x<sup>2</sup> + 3x - 18",
    "options": [
      "x + 6",
      "x + 5",
      "x + 3",
      "x + 7",
      "x - 2",
      "x - 6",
      "x - 1",
      "x + 9",
      "x - 3",
      "x - 4",
      "x + 1",
      "x"
    ],
    "validPairs": [
      [
        "x + 6",
        "x - 3"
      ]
    ]
  },
  {
    "id": 11,
    "category": "theme1",
    "html": "x<sup>2</sup> + 15x + 56",
    "options": [
      "x - 15",
      "x + 9",
      "x - 11",
      "x + 10",
      "x + 7",
      "x + 1",
      "x + 8",
      "x - 1",
      "x - 7",
      "x + 6",
      "x + 15",
      "x - 8"
    ],
    "validPairs": [
      [
        "x + 7",
        "x + 8"
      ]
    ]
  },
  {
    "id": 12,
    "category": "theme1",
    "html": "x<sup>2</sup> + 12x + 11",
    "options": [
      "x + 10",
      "x + 1",
      "x + 3",
      "x + 12",
      "x + 4",
      "x + 2",
      "x - 2",
      "x - 12",
      "x - 1",
      "x - 11",
      "x + 11",
      "x - 3"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 11"
      ]
    ]
  },
  {
    "id": 13,
    "category": "theme1",
    "html": "x<sup>2</sup> + 13x + 40",
    "options": [
      "x + 13",
      "x + 8",
      "x + 1",
      "x + 9",
      "x + 5",
      "x - 11",
      "x - 13",
      "x + 7",
      "x + 4",
      "x + 6",
      "x - 5",
      "x - 8"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 8"
      ]
    ]
  },
  {
    "id": 14,
    "category": "theme1",
    "html": "x<sup>2</sup> + 8x + 16",
    "options": [
      "x - 8",
      "x - 1",
      "x + 7",
      "x + 1",
      "x + 4",
      "x - 2",
      "x - 7",
      "x + 5",
      "x + 3",
      "x - 4",
      "x + 8",
      "x + 2"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 4"
      ]
    ]
  },
  {
    "id": 15,
    "category": "theme1",
    "html": "x<sup>2</sup> + 18x + 72",
    "options": [
      "x + 7",
      "x + 11",
      "x + 5",
      "x + 6",
      "x + 9",
      "x + 12",
      "x + 18",
      "x + 13",
      "x - 15",
      "x - 18",
      "x - 12",
      "x - 6"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 12"
      ]
    ]
  },
  {
    "id": 16,
    "category": "theme1",
    "html": "x<sup>2</sup> + 12x + 32",
    "options": [
      "x + 7",
      "x + 1",
      "x + 9",
      "x - 8",
      "x + 5",
      "x + 8",
      "x - 11",
      "x + 4",
      "x + 12",
      "x + 3",
      "x - 12",
      "x - 4"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 8"
      ]
    ]
  },
  {
    "id": 17,
    "category": "theme1",
    "html": "x<sup>2</sup> + 12x + 36",
    "options": [
      "x - 9",
      "x + 7",
      "x - 2",
      "x + 1",
      "x + 5",
      "x - 12",
      "x - 6",
      "x + 6",
      "x - 1",
      "x + 2",
      "x + 9",
      "x + 12"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 6"
      ]
    ]
  },
  {
    "id": 18,
    "category": "theme1",
    "html": "x<sup>2</sup> + 15x + 36",
    "options": [
      "x + 12",
      "x + 1",
      "x - 15",
      "x + 6",
      "x - 12",
      "x + 11",
      "x + 15",
      "x + 2",
      "x + 4",
      "x + 13",
      "x - 3",
      "x + 3"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 12"
      ]
    ]
  },
  {
    "id": 19,
    "category": "theme1",
    "html": "x<sup>2</sup> + 4x - 60",
    "options": [
      "x + 9",
      "x + 4",
      "x + 11",
      "x - 4",
      "x - 6",
      "x + 13",
      "x + 10",
      "x - 10",
      "x - 7",
      "x - 5",
      "x + 3",
      "x + 6"
    ],
    "validPairs": [
      [
        "x + 10",
        "x - 6"
      ]
    ]
  },
  {
    "id": 20,
    "category": "theme1",
    "html": "x<sup>2</sup> + 12x + 35",
    "options": [
      "x + 4",
      "x + 7",
      "x - 12",
      "x - 10",
      "x - 5",
      "x + 6",
      "x - 1",
      "x + 8",
      "x - 7",
      "x + 5",
      "x + 1",
      "x + 12"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 7"
      ]
    ]
  },
  {
    "id": 21,
    "category": "theme1",
    "html": "x<sup>2</sup> + 13x + 30",
    "options": [
      "x + 1",
      "x + 6",
      "x - 13",
      "x + 11",
      "x - 10",
      "x + 2",
      "x + 3",
      "x + 10",
      "x + 9",
      "x + 13",
      "x + 4",
      "x - 3"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 10"
      ]
    ]
  },
  {
    "id": 22,
    "category": "theme1",
    "html": "x<sup>2</sup> + 3x - 54",
    "options": [
      "x - 9",
      "x + 10",
      "x + 3",
      "x + 12",
      "x + 6",
      "x - 7",
      "x + 8",
      "x - 3",
      "x + 1",
      "x + 9",
      "x - 6",
      "x - 5"
    ],
    "validPairs": [
      [
        "x + 9",
        "x - 6"
      ]
    ]
  },
  {
    "id": 23,
    "category": "theme1",
    "html": "x<sup>2</sup> + 10x + 9",
    "options": [
      "x - 9",
      "x + 4",
      "x + 8",
      "x - 10",
      "x - 3",
      "x + 2",
      "x + 1",
      "x + 3",
      "x + 9",
      "x - 2",
      "x + 10",
      "x - 1"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 9"
      ]
    ]
  },
  {
    "id": 24,
    "category": "theme1",
    "html": "x<sup>2</sup> + 13x + 22",
    "options": [
      "x + 2",
      "x + 5",
      "x + 3",
      "x + 12",
      "x + 1",
      "x + 13",
      "x - 14",
      "x + 10",
      "x + 11",
      "x - 11",
      "x - 2",
      "x - 13"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 11"
      ]
    ]
  },
  {
    "id": 25,
    "category": "theme1",
    "html": "x<sup>2</sup> + 17x + 66",
    "options": [
      "x + 17",
      "x - 11",
      "x + 9",
      "x + 12",
      "x - 14",
      "x + 11",
      "x - 17",
      "x + 5",
      "x + 6",
      "x + 10",
      "x + 7",
      "x - 6"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 11"
      ]
    ]
  },
  {
    "id": 26,
    "category": "theme1",
    "html": "x<sup>2</sup> + 4x - 5",
    "options": [
      "x - 2",
      "x + 4",
      "x - 1",
      "x - 4",
      "x + 1",
      "x + 6",
      "x + 2",
      "x",
      "x - 5",
      "x + 5",
      "x + 3",
      "x - 3"
    ],
    "validPairs": [
      [
        "x + 5",
        "x - 1"
      ]
    ]
  },
  {
    "id": 27,
    "category": "theme1",
    "html": "x<sup>2</sup> + 5x - 14",
    "options": [
      "x + 6",
      "x - 7",
      "x - 2",
      "x - 3",
      "x + 5",
      "x - 14",
      "x - 5",
      "x - 1",
      "x + 2",
      "x + 8",
      "x + 14",
      "x + 7"
    ],
    "validPairs": [
      [
        "x + 7",
        "x - 2"
      ]
    ]
  },
  {
    "id": 28,
    "category": "theme1",
    "html": "x<sup>2</sup> + 10x + 25",
    "options": [
      "x + 8",
      "x + 2",
      "x - 2",
      "x + 4",
      "x - 10",
      "x + 1",
      "x + 6",
      "x - 5",
      "x - 8",
      "x - 1",
      "x + 10",
      "x + 5"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 5"
      ]
    ]
  },
  {
    "id": 29,
    "category": "theme1",
    "html": "x<sup>2</sup> + x - 42",
    "options": [
      "x - 7",
      "x + 2",
      "x + 1",
      "x - 5",
      "x + 7",
      "x + 6",
      "x + 8",
      "x - 1",
      "x - 6",
      "x - 2",
      "x + 3",
      "x + 10"
    ],
    "validPairs": [
      [
        "x + 7",
        "x - 6"
      ]
    ]
  },
  {
    "id": 30,
    "category": "theme1",
    "html": "x<sup>2</sup> + 9x + 18",
    "options": [
      "x + 9",
      "x + 5",
      "x - 3",
      "x + 6",
      "x + 3",
      "x + 2",
      "x - 1",
      "x + 7",
      "x + 4",
      "x - 9",
      "x - 6",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 6"
      ]
    ]
  },
  {
    "id": 31,
    "category": "theme1",
    "html": "x<sup>2</sup> + 2x - 15",
    "options": [
      "x - 5",
      "x + 6",
      "x - 3",
      "x - 4",
      "x - 2",
      "x + 1",
      "x + 5",
      "x + 4",
      "x + 3",
      "x + 15",
      "x + 2",
      "x - 15"
    ],
    "validPairs": [
      [
        "x + 5",
        "x - 3"
      ]
    ]
  },
  {
    "id": 32,
    "category": "theme1",
    "html": "x<sup>2</sup> + 14x + 48",
    "options": [
      "x - 6",
      "x - 8",
      "x - 11",
      "x - 1",
      "x + 9",
      "x - 14",
      "x + 1",
      "x + 6",
      "x + 14",
      "x + 7",
      "x + 5",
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
    "id": 33,
    "category": "theme1",
    "html": "x<sup>2</sup> + 6x - 7",
    "options": [
      "x",
      "x + 3",
      "x + 8",
      "x + 1",
      "x + 2",
      "x + 6",
      "x - 2",
      "x - 7",
      "x - 3",
      "x + 7",
      "x - 1",
      "x - 6"
    ],
    "validPairs": [
      [
        "x + 7",
        "x - 1"
      ]
    ]
  },
  {
    "id": 34,
    "category": "theme1",
    "html": "x<sup>2</sup> + 17x + 60",
    "options": [
      "x - 5",
      "x + 12",
      "x + 8",
      "x + 11",
      "x - 12",
      "x + 13",
      "x + 17",
      "x + 4",
      "x + 5",
      "x - 15",
      "x + 6",
      "x - 17"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 12"
      ]
    ]
  },
  {
    "id": 35,
    "category": "theme1",
    "html": "x<sup>2</sup> + 16x + 64",
    "options": [
      "x - 16",
      "x - 1",
      "x + 7",
      "x + 16",
      "x + 8",
      "x - 2",
      "x + 1",
      "x + 2",
      "x - 8",
      "x - 11",
      "x + 9",
      "x + 11"
    ],
    "validPairs": [
      [
        "x + 8",
        "x + 8"
      ]
    ]
  },
  {
    "id": 36,
    "category": "theme1",
    "html": "x<sup>2</sup> + 3x - 28",
    "options": [
      "x + 6",
      "x + 1",
      "x + 3",
      "x - 1",
      "x + 8",
      "x - 7",
      "x - 3",
      "x + 4",
      "x + 7",
      "x - 4",
      "x - 5",
      "x + 10"
    ],
    "validPairs": [
      [
        "x + 7",
        "x - 4"
      ]
    ]
  },
  {
    "id": 37,
    "category": "theme1",
    "html": "x<sup>2</sup> + 16x + 55",
    "options": [
      "x + 11",
      "x - 16",
      "x - 14",
      "x - 11",
      "x + 8",
      "x + 16",
      "x + 4",
      "x - 5",
      "x + 5",
      "x + 6",
      "x + 12",
      "x + 10"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 11"
      ]
    ]
  },
  {
    "id": 38,
    "category": "theme1",
    "html": "x<sup>2</sup> + 5x - 36",
    "options": [
      "x - 4",
      "x + 10",
      "x + 8",
      "x + 1",
      "x + 12",
      "x + 4",
      "x - 3",
      "x - 9",
      "x - 5",
      "x + 5",
      "x - 1",
      "x + 9"
    ],
    "validPairs": [
      [
        "x + 9",
        "x - 4"
      ]
    ]
  },
  {
    "id": 39,
    "category": "theme1",
    "html": "x<sup>2</sup> + 8x - 9",
    "options": [
      "x + 10",
      "x - 1",
      "x + 1",
      "x - 3",
      "x + 8",
      "x + 3",
      "x - 2",
      "x - 8",
      "x",
      "x + 9",
      "x + 2",
      "x - 9"
    ],
    "validPairs": [
      [
        "x + 9",
        "x - 1"
      ]
    ]
  },
  {
    "id": 40,
    "category": "theme1",
    "html": "x<sup>2</sup> + 16x + 63",
    "options": [
      "x + 1",
      "x - 1",
      "x - 7",
      "x - 9",
      "x + 16",
      "x + 6",
      "x - 16",
      "x - 12",
      "x + 7",
      "x + 10",
      "x + 9",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 7",
        "x + 9"
      ]
    ]
  },
  {
    "id": 41,
    "category": "theme1",
    "html": "x<sup>2</sup> + 3x - 10",
    "options": [
      "x + 3",
      "x + 10",
      "x - 3",
      "x - 10",
      "x - 1",
      "x + 5",
      "x - 2",
      "x - 5",
      "x + 2",
      "x + 1",
      "x + 6",
      "x + 4"
    ],
    "validPairs": [
      [
        "x + 5",
        "x - 2"
      ]
    ]
  },
  {
    "id": 42,
    "category": "theme1",
    "html": "x<sup>2</sup> + 4x + 4",
    "options": [
      "x - 3",
      "x - 2",
      "x + 1",
      "x + 6",
      "x - 4",
      "x + 5",
      "x - 5",
      "x - 6",
      "x + 3",
      "x - 1",
      "x + 4",
      "x + 2"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 2"
      ]
    ]
  },
  {
    "id": 43,
    "category": "theme1",
    "html": "x<sup>2</sup> + 11x + 28",
    "options": [
      "x - 10",
      "x + 1",
      "x + 7",
      "x + 3",
      "x + 8",
      "x + 11",
      "x - 7",
      "x - 4",
      "x + 6",
      "x + 4",
      "x - 11",
      "x + 5"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 7"
      ]
    ]
  },
  {
    "id": 44,
    "category": "theme1",
    "html": "x<sup>2</sup> + 6x + 9",
    "options": [
      "x + 9",
      "x - 1",
      "x - 4",
      "x - 3",
      "x + 6",
      "x + 3",
      "x + 4",
      "x + 1",
      "x - 9",
      "x + 2",
      "x - 2",
      "x - 6"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 3"
      ]
    ]
  },
  {
    "id": 45,
    "category": "theme1",
    "html": "x<sup>2</sup> + 14x + 40",
    "options": [
      "x + 4",
      "x - 13",
      "x + 10",
      "x - 14",
      "x + 5",
      "x - 10",
      "x - 4",
      "x + 11",
      "x + 3",
      "x + 7",
      "x + 14",
      "x + 9"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 10"
      ]
    ]
  },
  {
    "id": 46,
    "category": "theme1",
    "html": "x<sup>2</sup> + 15x + 44",
    "options": [
      "x - 14",
      "x + 15",
      "x - 15",
      "x - 4",
      "x + 3",
      "x + 12",
      "x + 7",
      "x + 10",
      "x + 4",
      "x + 11",
      "x - 11",
      "x + 5"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 11"
      ]
    ]
  },
  {
    "id": 47,
    "category": "theme1",
    "html": "x<sup>2</sup> + 10x + 16",
    "options": [
      "x + 3",
      "x - 2",
      "x + 2",
      "x + 9",
      "x + 1",
      "x + 5",
      "x - 10",
      "x - 11",
      "x + 10",
      "x + 7",
      "x + 8",
      "x - 8"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 8"
      ]
    ]
  },
  {
    "id": 48,
    "category": "theme1",
    "html": "x<sup>2</sup> + 2x - 35",
    "options": [
      "x + 10",
      "x - 2",
      "x + 6",
      "x - 7",
      "x - 6",
      "x - 5",
      "x + 1",
      "x + 8",
      "x - 4",
      "x + 5",
      "x + 7",
      "x + 2"
    ],
    "validPairs": [
      [
        "x + 7",
        "x - 5"
      ]
    ]
  },
  {
    "id": 49,
    "category": "theme1",
    "html": "x<sup>2</sup> + 7x + 6",
    "options": [
      "x + 5",
      "x + 1",
      "x + 2",
      "x + 3",
      "x + 6",
      "x - 3",
      "x - 6",
      "x - 7",
      "x - 2",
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
    "id": 50,
    "category": "theme1",
    "html": "x<sup>2</sup> + 17x + 72",
    "options": [
      "x - 12",
      "x - 8",
      "x - 9",
      "x + 11",
      "x + 8",
      "x + 1",
      "x + 9",
      "x + 17",
      "x - 17",
      "x + 7",
      "x - 1",
      "x + 10"
    ],
    "validPairs": [
      [
        "x + 8",
        "x + 9"
      ]
    ]
  },
  {
    "id": 51,
    "category": "theme1",
    "html": "x<sup>2</sup> + 9x + 8",
    "options": [
      "x + 9",
      "x - 3",
      "x - 9",
      "x - 8",
      "x - 2",
      "x + 2",
      "x + 1",
      "x + 7",
      "x + 3",
      "x + 8",
      "x + 4",
      "x - 1"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 8"
      ]
    ]
  },
  {
    "id": 52,
    "category": "theme1",
    "html": "x<sup>2</sup> + 9x + 20",
    "options": [
      "x - 8",
      "x - 4",
      "x - 1",
      "x + 7",
      "x + 5",
      "x + 4",
      "x + 9",
      "x + 6",
      "x + 1",
      "x + 3",
      "x - 9",
      "x - 5"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 5"
      ]
    ]
  },
  {
    "id": 53,
    "category": "theme1",
    "html": "x<sup>2</sup> + 6x - 27",
    "options": [
      "x + 3",
      "x - 9",
      "x + 12",
      "x + 6",
      "x + 10",
      "x - 4",
      "x - 6",
      "x + 9",
      "x - 2",
      "x",
      "x - 3",
      "x + 8"
    ],
    "validPairs": [
      [
        "x + 9",
        "x - 3"
      ]
    ]
  },
  {
    "id": 54,
    "category": "theme1",
    "html": "x<sup>2</sup> + 14x + 45",
    "options": [
      "x + 5",
      "x - 9",
      "x + 10",
      "x + 6",
      "x + 1",
      "x + 8",
      "x + 14",
      "x + 4",
      "x - 12",
      "x - 5",
      "x + 9",
      "x - 14"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 9"
      ]
    ]
  },
  {
    "id": 55,
    "category": "theme1",
    "html": "x<sup>2</sup> + 4x + 3",
    "options": [
      "x + 1",
      "x + 5",
      "x - 4",
      "x - 5",
      "x - 6",
      "x - 2",
      "x - 1",
      "x + 4",
      "x + 6",
      "x + 2",
      "x - 3",
      "x + 3"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 3"
      ]
    ]
  },
  {
    "id": 56,
    "category": "theme1",
    "html": "x<sup>2</sup> + 13x + 42",
    "options": [
      "x + 9",
      "x + 13",
      "x + 8",
      "x + 5",
      "x - 6",
      "x + 1",
      "x + 7",
      "x - 7",
      "x - 13",
      "x - 1",
      "x - 10",
      "x + 6"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 7"
      ]
    ]
  },
  {
    "id": 57,
    "category": "theme1",
    "html": "x<sup>2</sup> + 8x + 12",
    "options": [
      "x + 12",
      "x + 5",
      "x + 7",
      "x - 2",
      "x + 2",
      "x - 12",
      "x - 8",
      "x + 3",
      "x + 1",
      "x + 6",
      "x + 8",
      "x - 6"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 6"
      ]
    ]
  },
  {
    "id": 58,
    "category": "theme1",
    "html": "x<sup>2</sup> + 13x + 36",
    "options": [
      "x + 5",
      "x + 3",
      "x - 13",
      "x + 9",
      "x + 13",
      "x - 12",
      "x - 4",
      "x + 8",
      "x + 7",
      "x + 4",
      "x - 9",
      "x + 10"
    ],
    "validPairs": [
      [
        "x + 4",
        "x + 9"
      ]
    ]
  },
  {
    "id": 59,
    "category": "theme1",
    "html": "x<sup>2</sup> + 17x + 70",
    "options": [
      "x + 17",
      "x + 10",
      "x + 11",
      "x + 9",
      "x + 1",
      "x - 17",
      "x - 10",
      "x + 7",
      "x + 6",
      "x + 8",
      "x - 7",
      "x - 13"
    ],
    "validPairs": [
      [
        "x + 7",
        "x + 10"
      ]
    ]
  },
  {
    "id": 60,
    "category": "theme1",
    "html": "x<sup>2</sup> + 4x - 45",
    "options": [
      "x + 5",
      "x - 9",
      "x + 4",
      "x + 2",
      "x - 5",
      "x - 6",
      "x + 10",
      "x - 4",
      "x + 1",
      "x + 12",
      "x + 8",
      "x + 9"
    ],
    "validPairs": [
      [
        "x + 9",
        "x - 5"
      ]
    ]
  },
  {
    "id": 61,
    "category": "theme1",
    "html": "x<sup>2</sup> + 14x + 24",
    "options": [
      "x + 3",
      "x + 5",
      "x + 1",
      "x + 12",
      "x - 14",
      "x - 12",
      "x + 14",
      "x + 2",
      "x - 2",
      "x + 13",
      "x - 15",
      "x + 11"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 12"
      ]
    ]
  },
  {
    "id": 62,
    "category": "theme1",
    "html": "x<sup>2</sup> + 8x + 7",
    "options": [
      "x + 4",
      "x + 8",
      "x - 8",
      "x - 2",
      "x - 1",
      "x - 3",
      "x + 3",
      "x + 2",
      "x + 1",
      "x + 7",
      "x + 6",
      "x - 7"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 7"
      ]
    ]
  },
  {
    "id": 63,
    "category": "theme1",
    "html": "x<sup>2</sup> + 7x + 12",
    "options": [
      "x + 3",
      "x + 4",
      "x - 12",
      "x + 2",
      "x + 1",
      "x - 4",
      "x + 5",
      "x + 7",
      "x - 3",
      "x - 1",
      "x + 12",
      "x - 7"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 4"
      ]
    ]
  },
  {
    "id": 64,
    "category": "theme1",
    "html": "x<sup>2</sup> + x - 6",
    "options": [
      "x + 6",
      "x - 3",
      "x + 2",
      "x + 4",
      "x - 1",
      "x + 5",
      "x - 2",
      "x + 1",
      "x + 3",
      "x - 6",
      "x - 5",
      "x - 4"
    ],
    "validPairs": [
      [
        "x + 3",
        "x - 2"
      ]
    ]
  },
  {
    "id": 65,
    "category": "theme1",
    "html": "x<sup>2</sup> + x - 2",
    "options": [
      "x - 2",
      "x + 3",
      "x",
      "x - 4",
      "x - 3",
      "x - 1",
      "x + 4",
      "x + 2",
      "x + 1",
      "x - 5",
      "x + 6",
      "x + 5"
    ],
    "validPairs": [
      [
        "x + 2",
        "x - 1"
      ]
    ]
  },
  {
    "id": 66,
    "category": "theme1",
    "html": "x<sup>2</sup> + 9x - 10",
    "options": [
      "x - 10",
      "x - 2",
      "x - 3",
      "x + 10",
      "x",
      "x + 2",
      "x + 11",
      "x + 9",
      "x + 3",
      "x - 1",
      "x + 1",
      "x - 9"
    ],
    "validPairs": [
      [
        "x + 10",
        "x - 1"
      ]
    ]
  },
  {
    "id": 67,
    "category": "theme1",
    "html": "x<sup>2</sup> + 7x - 30",
    "options": [
      "x - 4",
      "x + 10",
      "x - 10",
      "x + 3",
      "x - 3",
      "x + 9",
      "x + 7",
      "x - 2",
      "x + 13",
      "x + 11",
      "x",
      "x - 7"
    ],
    "validPairs": [
      [
        "x + 10",
        "x - 3"
      ]
    ]
  },
  {
    "id": 68,
    "category": "theme1",
    "html": "x<sup>2</sup> + 11x + 18",
    "options": [
      "x + 11",
      "x + 8",
      "x - 2",
      "x + 9",
      "x + 3",
      "x - 12",
      "x + 10",
      "x + 2",
      "x - 9",
      "x + 5",
      "x + 1",
      "x - 11"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 9"
      ]
    ]
  },
  {
    "id": 69,
    "category": "theme1",
    "html": "x<sup>2</sup> + 2x - 24",
    "options": [
      "x - 6",
      "x - 3",
      "x + 1",
      "x + 9",
      "x + 5",
      "x + 6",
      "x + 4",
      "x - 5",
      "x + 7",
      "x - 4",
      "x - 2",
      "x + 2"
    ],
    "validPairs": [
      [
        "x + 6",
        "x - 4"
      ]
    ]
  },
  {
    "id": 70,
    "category": "theme1",
    "html": "x<sup>2</sup> + 11x + 30",
    "options": [
      "x + 1",
      "x - 6",
      "x - 9",
      "x + 7",
      "x - 5",
      "x - 1",
      "x + 5",
      "x + 6",
      "x + 4",
      "x + 8",
      "x + 11",
      "x - 11"
    ],
    "validPairs": [
      [
        "x + 5",
        "x + 6"
      ]
    ]
  },
  {
    "id": 71,
    "category": "theme1",
    "html": "x<sup>2</sup> + 4x - 12",
    "options": [
      "x + 12",
      "x - 4",
      "x - 1",
      "x + 7",
      "x + 5",
      "x - 6",
      "x - 3",
      "x + 2",
      "x + 6",
      "x - 2",
      "x - 12",
      "x + 4"
    ],
    "validPairs": [
      [
        "x + 6",
        "x - 2"
      ]
    ]
  },
  {
    "id": 72,
    "category": "theme1",
    "html": "x<sup>2</sup> + 12x + 20",
    "options": [
      "x + 9",
      "x + 2",
      "x + 12",
      "x + 1",
      "x - 13",
      "x - 12",
      "x + 3",
      "x - 2",
      "x - 10",
      "x + 11",
      "x + 10",
      "x + 5"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 10"
      ]
    ]
  },
  {
    "id": 73,
    "category": "theme1",
    "html": "x<sup>2</sup> + 2x + 1",
    "options": [
      "x + 3",
      "x - 1",
      "x - 6",
      "x - 3",
      "x - 5",
      "x - 2",
      "x + 2",
      "x + 4",
      "x + 1",
      "x + 5",
      "x - 4",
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
    "id": 74,
    "category": "theme1",
    "html": "x<sup>2</sup> + 5x - 6",
    "options": [
      "x + 1",
      "x - 5",
      "x + 6",
      "x",
      "x - 6",
      "x + 2",
      "x - 2",
      "x + 3",
      "x + 5",
      "x - 1",
      "x - 3",
      "x + 7"
    ],
    "validPairs": [
      [
        "x + 6",
        "x - 1"
      ]
    ]
  },
  {
    "id": 75,
    "category": "theme1",
    "html": "x<sup>2</sup> + 14x + 49",
    "options": [
      "x - 10",
      "x + 7",
      "x - 1",
      "x + 10",
      "x + 2",
      "x - 2",
      "x + 8",
      "x + 1",
      "x + 14",
      "x + 6",
      "x - 7",
      "x - 14"
    ],
    "validPairs": [
      [
        "x + 7",
        "x + 7"
      ]
    ]
  },
  {
    "id": 76,
    "category": "theme1",
    "html": "x<sup>2</sup> + 3x - 4",
    "options": [
      "x + 1",
      "x + 6",
      "x + 4",
      "x",
      "x - 3",
      "x + 2",
      "x - 2",
      "x - 4",
      "x + 5",
      "x - 1",
      "x + 3",
      "x - 5"
    ],
    "validPairs": [
      [
        "x + 4",
        "x - 1"
      ]
    ]
  },
  {
    "id": 77,
    "category": "theme1",
    "html": "x<sup>2</sup> + 15x + 54",
    "options": [
      "x - 9",
      "x + 15",
      "x + 5",
      "x - 15",
      "x + 7",
      "x - 6",
      "x + 9",
      "x - 12",
      "x + 6",
      "x + 8",
      "x + 10",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 9"
      ]
    ]
  },
  {
    "id": 78,
    "category": "theme1",
    "html": "x<sup>2</sup> + 7x - 18",
    "options": [
      "x + 8",
      "x + 2",
      "x + 9",
      "x - 9",
      "x - 7",
      "x - 2",
      "x + 10",
      "x + 7",
      "x - 1",
      "x + 1",
      "x - 3",
      "x + 12"
    ],
    "validPairs": [
      [
        "x + 9",
        "x - 2"
      ]
    ]
  },
  {
    "id": 79,
    "category": "theme1",
    "html": "x<sup>2</sup> + 8x + 15",
    "options": [
      "x - 3",
      "x + 4",
      "x + 6",
      "x + 5",
      "x + 2",
      "x - 5",
      "x + 8",
      "x + 15",
      "x + 3",
      "x - 8",
      "x + 1",
      "x - 15"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 5"
      ]
    ]
  },
  {
    "id": 80,
    "category": "theme1",
    "html": "x<sup>2</sup> + 5x - 50",
    "options": [
      "x + 10",
      "x + 9",
      "x - 6",
      "x + 11",
      "x - 5",
      "x + 13",
      "x - 4",
      "x - 10",
      "x - 1",
      "x + 1",
      "x + 5",
      "x + 2"
    ],
    "validPairs": [
      [
        "x + 10",
        "x - 5"
      ]
    ]
  },
  {
    "id": 81,
    "category": "theme1",
    "html": "x<sup>2</sup> + 8x - 20",
    "options": [
      "x - 10",
      "x + 11",
      "x + 13",
      "x - 2",
      "x - 1",
      "x - 8",
      "x - 3",
      "x + 1",
      "x + 10",
      "x + 2",
      "x + 8",
      "x + 9"
    ],
    "validPairs": [
      [
        "x + 10",
        "x - 2"
      ]
    ]
  },
  {
    "id": 82,
    "category": "theme1",
    "html": "x<sup>2</sup> + 6x - 40",
    "options": [
      "x + 13",
      "x - 4",
      "x + 11",
      "x + 10",
      "x + 1",
      "x - 3",
      "x + 9",
      "x - 5",
      "x + 4",
      "x - 10",
      "x + 6",
      "x - 6"
    ],
    "validPairs": [
      [
        "x + 10",
        "x - 4"
      ]
    ]
  },
  {
    "id": 83,
    "category": "theme1",
    "html": "x<sup>2</sup> + 2x - 48",
    "options": [
      "x + 3",
      "x - 7",
      "x - 5",
      "x + 7",
      "x - 8",
      "x + 6",
      "x + 9",
      "x + 2",
      "x - 2",
      "x - 6",
      "x + 8",
      "x + 11"
    ],
    "validPairs": [
      [
        "x + 8",
        "x - 6"
      ]
    ]
  },
  {
    "id": 84,
    "category": "theme1",
    "html": "x<sup>2</sup> + 12x + 27",
    "options": [
      "x + 4",
      "x - 9",
      "x + 1",
      "x + 6",
      "x - 12",
      "x + 2",
      "x + 12",
      "x + 10",
      "x + 3",
      "x - 3",
      "x + 8",
      "x + 9"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 9"
      ]
    ]
  },
  {
    "id": 85,
    "category": "theme1",
    "html": "x<sup>2</sup> + 10x + 21",
    "options": [
      "x + 6",
      "x - 3",
      "x - 1",
      "x + 2",
      "x + 1",
      "x - 7",
      "x + 3",
      "x + 4",
      "x + 10",
      "x + 8",
      "x - 10",
      "x + 7"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 7"
      ]
    ]
  },
  {
    "id": 86,
    "category": "theme1",
    "html": "x<sup>2</sup> + 6x - 16",
    "options": [
      "x + 2",
      "x - 2",
      "x - 6",
      "x + 8",
      "x - 3",
      "x + 9",
      "x - 1",
      "x + 7",
      "x - 8",
      "x + 6",
      "x + 11",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 8",
        "x - 2"
      ]
    ]
  },
  {
    "id": 87,
    "category": "theme1",
    "html": "x<sup>2</sup> + 7x - 8",
    "options": [
      "x - 8",
      "x + 7",
      "x - 7",
      "x + 2",
      "x - 3",
      "x - 2",
      "x - 1",
      "x + 1",
      "x + 8",
      "x",
      "x + 9",
      "x + 3"
    ],
    "validPairs": [
      [
        "x + 8",
        "x - 1"
      ]
    ]
  },
  {
    "id": 88,
    "category": "theme1",
    "html": "x<sup>2</sup> + 6x + 5",
    "options": [
      "x - 2",
      "x + 3",
      "x + 2",
      "x + 1",
      "x - 1",
      "x - 6",
      "x - 5",
      "x + 5",
      "x - 3",
      "x - 4",
      "x + 4",
      "x + 6"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 5"
      ]
    ]
  },
  {
    "id": 89,
    "category": "theme1",
    "html": "x<sup>2</sup> + 16x + 60",
    "options": [
      "x + 10",
      "x - 16",
      "x - 6",
      "x + 5",
      "x - 10",
      "x + 9",
      "x + 16",
      "x + 7",
      "x + 1",
      "x + 6",
      "x + 11",
      "x - 13"
    ],
    "validPairs": [
      [
        "x + 6",
        "x + 10"
      ]
    ]
  },
  {
    "id": 90,
    "category": "theme1",
    "html": "x<sup>2</sup> + 4x - 32",
    "options": [
      "x - 5",
      "x - 4",
      "x + 2",
      "x - 3",
      "x + 11",
      "x - 8",
      "x + 4",
      "x + 1",
      "x + 7",
      "x + 8",
      "x + 9",
      "x - 1"
    ],
    "validPairs": [
      [
        "x + 8",
        "x - 4"
      ]
    ]
  },
  {
    "id": 91,
    "category": "theme1",
    "html": "x<sup>2</sup> + 13x + 12",
    "options": [
      "x + 2",
      "x - 12",
      "x + 3",
      "x - 3",
      "x + 13",
      "x + 4",
      "x + 11",
      "x + 12",
      "x - 2",
      "x - 13",
      "x - 1",
      "x + 1"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 12"
      ]
    ]
  },
  {
    "id": 92,
    "category": "theme1",
    "html": "x<sup>2</sup> + 3x - 40",
    "options": [
      "x + 5",
      "x + 9",
      "x - 3",
      "x - 4",
      "x + 11",
      "x + 8",
      "x + 3",
      "x - 8",
      "x - 6",
      "x + 2",
      "x - 5",
      "x + 7"
    ],
    "validPairs": [
      [
        "x + 8",
        "x - 5"
      ]
    ]
  },
  {
    "id": 93,
    "category": "theme1",
    "html": "x<sup>2</sup> + 2x - 8",
    "options": [
      "x - 3",
      "x + 8",
      "x + 1",
      "x + 5",
      "x + 4",
      "x - 2",
      "x + 2",
      "x - 1",
      "x - 5",
      "x + 3",
      "x - 8",
      "x - 4"
    ],
    "validPairs": [
      [
        "x + 4",
        "x - 2"
      ]
    ]
  },
  {
    "id": 94,
    "category": "theme1",
    "html": "x<sup>2</sup> + 5x + 6",
    "options": [
      "x - 6",
      "x + 5",
      "x + 4",
      "x - 1",
      "x - 4",
      "x + 2",
      "x + 1",
      "x - 3",
      "x - 5",
      "x + 3",
      "x - 2",
      "x + 6"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 3"
      ]
    ]
  },
  {
    "id": 95,
    "category": "theme1",
    "html": "x<sup>2</sup> + 9x + 14",
    "options": [
      "x - 2",
      "x + 14",
      "x - 14",
      "x + 1",
      "x + 7",
      "x + 8",
      "x + 6",
      "x + 9",
      "x - 9",
      "x + 3",
      "x + 2",
      "x - 7"
    ],
    "validPairs": [
      [
        "x + 2",
        "x + 7"
      ]
    ]
  },
  {
    "id": 96,
    "category": "theme1",
    "html": "x<sup>2</sup> + 11x + 24",
    "options": [
      "x + 4",
      "x - 11",
      "x - 3",
      "x + 6",
      "x + 2",
      "x + 9",
      "x + 8",
      "x + 11",
      "x - 8",
      "x + 7",
      "x + 1",
      "x + 3"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 8"
      ]
    ]
  },
  {
    "id": 97,
    "category": "theme1",
    "html": "x<sup>2</sup> + 14x + 33",
    "options": [
      "x + 2",
      "x + 11",
      "x - 3",
      "x + 1",
      "x + 4",
      "x + 14",
      "x + 3",
      "x + 12",
      "x + 6",
      "x - 14",
      "x - 11",
      "x + 10"
    ],
    "validPairs": [
      [
        "x + 3",
        "x + 11"
      ]
    ]
  },
  {
    "id": 98,
    "category": "theme1",
    "html": "x<sup>2</sup> + 10x + 24",
    "options": [
      "x - 1",
      "x + 5",
      "x - 10",
      "x + 7",
      "x + 10",
      "x - 6",
      "x + 3",
      "x + 4",
      "x + 1",
      "x - 9",
      "x - 4",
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
    "id": 99,
    "category": "theme1",
    "html": "x<sup>2</sup> + 2x - 3",
    "options": [
      "x + 5",
      "x - 1",
      "x - 5",
      "x + 2",
      "x + 4",
      "x + 3",
      "x",
      "x - 4",
      "x - 3",
      "x + 1",
      "x + 6",
      "x - 2"
    ],
    "validPairs": [
      [
        "x + 3",
        "x - 1"
      ]
    ]
  },
  {
    "id": 100,
    "category": "theme1",
    "html": "x<sup>2</sup> + 5x + 4",
    "options": [
      "x - 6",
      "x + 1",
      "x - 3",
      "x + 5",
      "x - 5",
      "x - 2",
      "x - 4",
      "x + 3",
      "x + 2",
      "x + 4",
      "x + 6",
      "x - 1"
    ],
    "validPairs": [
      [
        "x + 1",
        "x + 4"
      ]
    ]
  },
  {
    "id": 101,
    "category": "theme2",
    "html": "6x<sup>2</sup> + 7x + 2",
    "options": [
      "2x + 3",
      "2x + 1",
      "2x + 2",
      "3x + 2",
      "x - 1",
      "3x + 1",
      "2x - 1",
      "3x + 3",
      "2x - 2",
      "3x - 2",
      "2x - 3",
      "x + 1"
    ],
    "validPairs": [
      [
        "3x + 2",
        "2x + 1"
      ]
    ]
  },
  {
    "id": 102,
    "category": "theme2",
    "html": "4x<sup>2</sup> + 8x - 5",
    "options": [
      "2x + 4",
      "2x + 5",
      "2x - 4",
      "x - 1",
      "x + 1",
      "2x - 1",
      "2x + 6",
      "2x - 5",
      "x + 2",
      "2x + 1",
      "2x - 2",
      "2x"
    ],
    "validPairs": [
      [
        "2x - 1",
        "2x + 5"
      ]
    ]
  },
  {
    "id": 103,
    "category": "theme2",
    "html": "6x<sup>2</sup> - 7x - 3",
    "options": [
      "3x - 2",
      "3x + 2",
      "3x + 1",
      "2x + 3",
      "2x - 4",
      "3x - 1",
      "2x - 3",
      "2x + 1",
      "2x - 2",
      "3x + 3",
      "2x + 2",
      "3x - 3"
    ],
    "validPairs": [
      [
        "3x + 1",
        "2x - 3"
      ]
    ]
  },
  {
    "id": 104,
    "category": "theme2",
    "html": "6x<sup>2</sup> - 11x - 10",
    "options": [
      "2x - 6",
      "2x - 5",
      "3x + 3",
      "3x + 2",
      "2x + 2",
      "2x + 3",
      "3x - 5",
      "3x - 2",
      "3x - 3",
      "3x + 1",
      "2x + 5",
      "2x - 4"
    ],
    "validPairs": [
      [
        "3x + 2",
        "2x - 5"
      ]
    ]
  },
  {
    "id": 105,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 5x - 3",
    "options": [
      "2x + 3",
      "2x - 2",
      "2x - 1",
      "x - 1",
      "x - 2",
      "2x + 2",
      "x + 3",
      "x + 2",
      "x + 4",
      "2x",
      "x - 3",
      "2x + 1"
    ],
    "validPairs": [
      [
        "2x - 1",
        "x + 3"
      ]
    ]
  },
  {
    "id": 106,
    "category": "theme2",
    "html": "9x<sup>2</sup> - 12x - 5",
    "options": [
      "3x + 2",
      "3x - 1",
      "x + 2",
      "3x + 1",
      "3x - 5",
      "3x + 3",
      "3x + 5",
      "3x - 4",
      "3x - 6",
      "x + 1",
      "x - 1",
      "3x + 4"
    ],
    "validPairs": [
      [
        "3x - 5",
        "3x + 1"
      ]
    ]
  },
  {
    "id": 107,
    "category": "theme2",
    "html": "9x<sup>2</sup> + 3x - 20",
    "options": [
      "3x + 6",
      "3x - 3",
      "3x - 4",
      "x + 1",
      "x - 1",
      "3x + 5",
      "3x - 8",
      "3x - 5",
      "3x + 4",
      "3x - 1",
      "3x + 1",
      "x + 2"
    ],
    "validPairs": [
      [
        "3x - 4",
        "3x + 5"
      ]
    ]
  },
  {
    "id": 108,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 4x - 4",
    "options": [
      "x + 1",
      "3x - 2",
      "x - 2",
      "3x + 2",
      "3x - 4",
      "x + 4",
      "3x - 3",
      "x + 3",
      "3x - 1",
      "3x",
      "x + 2",
      "x"
    ],
    "validPairs": [
      [
        "3x - 2",
        "x + 2"
      ]
    ]
  },
  {
    "id": 109,
    "category": "theme2",
    "html": "6x<sup>2</sup> - 17x + 5",
    "options": [
      "3x - 1",
      "3x + 1",
      "2x - 6",
      "3x",
      "3x - 2",
      "2x - 5",
      "2x + 5",
      "2x - 4",
      "3x - 6",
      "2x + 6",
      "2x - 1",
      "3x - 5"
    ],
    "validPairs": [
      [
        "3x - 1",
        "2x - 5"
      ]
    ]
  },
  {
    "id": 110,
    "category": "theme2",
    "html": "2x<sup>2</sup> - 13x + 20",
    "options": [
      "x + 9",
      "2x - 2",
      "x + 1",
      "x - 4",
      "2x - 6",
      "2x + 5",
      "2x - 5",
      "2x - 4",
      "x - 3",
      "x + 4",
      "x - 5",
      "2x - 9"
    ],
    "validPairs": [
      [
        "2x - 5",
        "x - 4"
      ]
    ]
  },
  {
    "id": 111,
    "category": "theme2",
    "html": "3x<sup>2</sup> + x - 4",
    "options": [
      "x - 2",
      "3x + 5",
      "3x + 3",
      "x + 4",
      "x + 2",
      "3x - 1",
      "x + 1",
      "3x - 4",
      "3x + 4",
      "x - 1",
      "x",
      "x - 3"
    ],
    "validPairs": [
      [
        "3x + 4",
        "x - 1"
      ]
    ]
  },
  {
    "id": 112,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 9x + 10",
    "options": [
      "x + 5",
      "2x - 5",
      "2x + 2",
      "2x + 7",
      "x - 2",
      "x + 3",
      "x + 2",
      "2x + 6",
      "x - 7",
      "2x + 5",
      "2x + 4",
      "x + 1"
    ],
    "validPairs": [
      [
        "2x + 5",
        "x + 2"
      ]
    ]
  },
  {
    "id": 113,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 11x - 20",
    "options": [
      "3x + 4",
      "x + 5",
      "x + 6",
      "x + 4",
      "x - 4",
      "3x + 5",
      "3x - 4",
      "x - 5",
      "x - 1",
      "3x - 3",
      "3x + 1",
      "3x - 5"
    ],
    "validPairs": [
      [
        "3x - 4",
        "x + 5"
      ]
    ]
  },
  {
    "id": 114,
    "category": "theme2",
    "html": "6x<sup>2</sup> + 5x - 25",
    "options": [
      "2x + 6",
      "3x + 2",
      "2x + 8",
      "2x + 5",
      "3x",
      "2x + 4",
      "3x - 4",
      "3x - 5",
      "2x - 5",
      "3x + 5",
      "3x - 6",
      "2x"
    ],
    "validPairs": [
      [
        "2x + 5",
        "3x - 5"
      ]
    ]
  },
  {
    "id": 115,
    "category": "theme2",
    "html": "9x<sup>2</sup> + 9x - 4",
    "options": [
      "3x",
      "3x - 2",
      "x + 2",
      "3x - 4",
      "3x - 3",
      "3x - 1",
      "x + 1",
      "3x + 1",
      "3x + 5",
      "3x + 3",
      "3x + 4",
      "x - 1"
    ],
    "validPairs": [
      [
        "3x + 4",
        "3x - 1"
      ]
    ]
  },
  {
    "id": 116,
    "category": "theme2",
    "html": "6x<sup>2</sup> + 17x + 5",
    "options": [
      "3x + 1",
      "2x + 4",
      "3x + 2",
      "3x + 3",
      "2x + 1",
      "2x - 5",
      "3x - 6",
      "2x + 5",
      "3x - 5",
      "3x + 5",
      "3x - 1",
      "2x + 6"
    ],
    "validPairs": [
      [
        "2x + 5",
        "3x + 1"
      ]
    ]
  },
  {
    "id": 117,
    "category": "theme2",
    "html": "3x<sup>2</sup> - 7x - 6",
    "options": [
      "3x + 1",
      "3x - 1",
      "x + 2",
      "x - 2",
      "x + 3",
      "3x + 3",
      "3x - 3",
      "3x + 2",
      "x - 4",
      "x - 3",
      "x + 1",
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
    "id": 118,
    "category": "theme2",
    "html": "9x<sup>2</sup> + 3x - 2",
    "options": [
      "3x - 2",
      "x - 1",
      "3x - 1",
      "3x + 1",
      "3x + 3",
      "x - 2",
      "x - 3",
      "x + 1",
      "3x",
      "x + 3",
      "x + 2",
      "3x + 2"
    ],
    "validPairs": [
      [
        "3x + 2",
        "3x - 1"
      ]
    ]
  },
  {
    "id": 119,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 7x - 20",
    "options": [
      "x - 4",
      "3x - 5",
      "3x + 4",
      "x + 4",
      "3x - 6",
      "x - 5",
      "x + 5",
      "3x - 4",
      "x + 3",
      "3x - 1",
      "x + 1",
      "3x + 5"
    ],
    "validPairs": [
      [
        "3x - 5",
        "x + 4"
      ]
    ]
  },
  {
    "id": 120,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 5x - 25",
    "options": [
      "2x + 5",
      "2x - 4",
      "2x",
      "x + 6",
      "2x - 6",
      "2x - 5",
      "x + 5",
      "x",
      "2x - 2",
      "x - 5",
      "x - 8",
      "x + 4"
    ],
    "validPairs": [
      [
        "2x - 5",
        "x + 5"
      ]
    ]
  },
  {
    "id": 121,
    "category": "theme2",
    "html": "2x<sup>2</sup> - 13x + 15",
    "options": [
      "x - 4",
      "2x + 3",
      "2x - 5",
      "x - 5",
      "x - 3",
      "2x - 8",
      "x - 6",
      "2x - 2",
      "2x - 3",
      "x + 5",
      "x + 8",
      "2x - 4"
    ],
    "validPairs": [
      [
        "2x - 3",
        "x - 5"
      ]
    ]
  },
  {
    "id": 122,
    "category": "theme2",
    "html": "2x<sup>2</sup> - 5x - 25",
    "options": [
      "2x + 4",
      "2x + 5",
      "2x + 6",
      "x - 6",
      "x + 5",
      "x - 4",
      "2x + 8",
      "x + 2",
      "x - 5",
      "2x - 5",
      "2x",
      "x"
    ],
    "validPairs": [
      [
        "2x + 5",
        "x - 5"
      ]
    ]
  },
  {
    "id": 123,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 10x + 8",
    "options": [
      "3x - 4",
      "x + 3",
      "x - 2",
      "x - 6",
      "3x + 2",
      "3x + 4",
      "3x + 3",
      "x + 1",
      "x + 2",
      "3x + 6",
      "x + 4",
      "3x + 5"
    ],
    "validPairs": [
      [
        "3x + 4",
        "x + 2"
      ]
    ]
  },
  {
    "id": 124,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 20x + 25",
    "options": [
      "x - 5",
      "x + 5",
      "3x + 10",
      "3x + 8",
      "x + 4",
      "3x + 5",
      "3x + 4",
      "3x - 5",
      "x - 10",
      "3x + 6",
      "x + 6",
      "x - 8"
    ],
    "validPairs": [
      [
        "3x + 5",
        "x + 5"
      ]
    ]
  },
  {
    "id": 125,
    "category": "theme2",
    "html": "9x<sup>2</sup> - 18x + 8",
    "options": [
      "3x - 1",
      "3x + 6",
      "3x - 3",
      "3x + 2",
      "3x - 2",
      "3x + 4",
      "3x - 4",
      "x + 1",
      "3x - 6",
      "3x - 5",
      "3x + 8",
      "3x - 8"
    ],
    "validPairs": [
      [
        "3x - 4",
        "3x - 2"
      ]
    ]
  },
  {
    "id": 126,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 5x + 2",
    "options": [
      "x + 2",
      "x - 4",
      "x - 2",
      "x + 3",
      "x - 3",
      "2x + 2",
      "2x + 1",
      "x - 1",
      "2x - 1",
      "2x + 3",
      "x + 4",
      "x + 1"
    ],
    "validPairs": [
      [
        "2x + 1",
        "x + 2"
      ]
    ]
  },
  {
    "id": 127,
    "category": "theme2",
    "html": "6x<sup>2</sup> + x - 1",
    "options": [
      "x + 1",
      "2x + 1",
      "3x - 2",
      "x + 2",
      "2x",
      "3x + 1",
      "2x + 2",
      "3x",
      "2x + 3",
      "x - 1",
      "2x - 1",
      "3x - 1"
    ],
    "validPairs": [
      [
        "2x + 1",
        "3x - 1"
      ]
    ]
  },
  {
    "id": 128,
    "category": "theme2",
    "html": "6x<sup>2</sup> - 11x + 4",
    "options": [
      "2x - 4",
      "2x - 1",
      "3x - 1",
      "2x - 2",
      "3x - 3",
      "3x - 4",
      "3x - 5",
      "2x + 1",
      "2x + 5",
      "x + 1",
      "2x",
      "3x + 4"
    ],
    "validPairs": [
      [
        "3x - 4",
        "2x - 1"
      ]
    ]
  },
  {
    "id": 129,
    "category": "theme2",
    "html": "6x<sup>2</sup> + 7x - 3",
    "options": [
      "3x + 3",
      "2x + 4",
      "3x + 1",
      "2x + 2",
      "3x - 1",
      "3x",
      "2x + 3",
      "3x - 2",
      "2x - 3",
      "x - 1",
      "x + 1",
      "2x - 1"
    ],
    "validPairs": [
      [
        "2x + 3",
        "3x - 1"
      ]
    ]
  },
  {
    "id": 130,
    "category": "theme2",
    "html": "3x<sup>2</sup> - 10x + 8",
    "options": [
      "3x - 6",
      "x - 2",
      "3x - 5",
      "3x + 4",
      "x + 6",
      "3x - 3",
      "x - 1",
      "x + 2",
      "x - 3",
      "x - 4",
      "3x - 2",
      "3x - 4"
    ],
    "validPairs": [
      [
        "3x - 4",
        "x - 2"
      ]
    ]
  },
  {
    "id": 131,
    "category": "theme2",
    "html": "4x<sup>2</sup> - 4x + 1",
    "options": [
      "x + 3",
      "x - 2",
      "x + 4",
      "2x",
      "x + 1",
      "2x - 1",
      "x - 1",
      "2x + 1",
      "2x - 2",
      "x + 2",
      "x - 3",
      "2x + 2"
    ],
    "validPairs": [
      [
        "2x - 1",
        "2x - 1"
      ]
    ]
  },
  {
    "id": 132,
    "category": "theme2",
    "html": "9x<sup>2</sup> + 9x - 10",
    "options": [
      "3x - 5",
      "3x - 3",
      "3x + 2",
      "x + 1",
      "3x - 2",
      "3x + 4",
      "3x - 1",
      "3x + 5",
      "3x - 10",
      "3x + 10",
      "3x + 6",
      "3x + 3"
    ],
    "validPairs": [
      [
        "3x - 2",
        "3x + 5"
      ]
    ]
  },
  {
    "id": 133,
    "category": "theme2",
    "html": "4x<sup>2</sup> + 4x - 15",
    "options": [
      "2x - 15",
      "2x + 4",
      "x + 1",
      "2x + 6",
      "2x - 2",
      "2x - 3",
      "2x - 5",
      "2x + 2",
      "2x - 4",
      "2x + 5",
      "2x + 15",
      "2x + 3"
    ],
    "validPairs": [
      [
        "2x - 3",
        "2x + 5"
      ]
    ]
  },
  {
    "id": 134,
    "category": "theme2",
    "html": "9x<sup>2</sup> - 9x + 2",
    "options": [
      "3x",
      "3x - 2",
      "3x + 2",
      "3x + 1",
      "x + 2",
      "3x - 1",
      "x - 1",
      "3x + 3",
      "x - 2",
      "x + 1",
      "3x - 3",
      "x + 3"
    ],
    "validPairs": [
      [
        "3x - 2",
        "3x - 1"
      ]
    ]
  },
  {
    "id": 135,
    "category": "theme2",
    "html": "6x<sup>2</sup> + 11x - 10",
    "options": [
      "2x - 5",
      "3x + 3",
      "3x + 5",
      "3x - 1",
      "3x - 3",
      "2x + 5",
      "2x - 2",
      "3x - 2",
      "2x + 4",
      "2x + 6",
      "3x + 2",
      "2x - 3"
    ],
    "validPairs": [
      [
        "3x - 2",
        "2x + 5"
      ]
    ]
  },
  {
    "id": 136,
    "category": "theme2",
    "html": "6x<sup>2</sup> - x - 2",
    "options": [
      "3x + 1",
      "2x + 1",
      "3x - 3",
      "3x + 2",
      "2x - 1",
      "2x + 3",
      "x + 1",
      "2x - 2",
      "2x + 2",
      "3x - 1",
      "3x - 2",
      "x - 1"
    ],
    "validPairs": [
      [
        "3x - 2",
        "2x + 1"
      ]
    ]
  },
  {
    "id": 137,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 14x - 5",
    "options": [
      "3x - 2",
      "x + 4",
      "x - 5",
      "x + 6",
      "3x + 4",
      "3x + 5",
      "x - 4",
      "3x + 1",
      "x - 1",
      "x + 5",
      "3x",
      "3x - 1"
    ],
    "validPairs": [
      [
        "3x - 1",
        "x + 5"
      ]
    ]
  },
  {
    "id": 138,
    "category": "theme2",
    "html": "4x<sup>2</sup> + 4x + 1",
    "options": [
      "x - 3",
      "x + 4",
      "2x - 1",
      "x + 2",
      "x - 2",
      "x - 1",
      "2x - 2",
      "2x + 2",
      "2x + 3",
      "x + 1",
      "2x + 1",
      "x + 3"
    ],
    "validPairs": [
      [
        "2x + 1",
        "2x + 1"
      ]
    ]
  },
  {
    "id": 139,
    "category": "theme2",
    "html": "2x<sup>2</sup> - 7x + 6",
    "options": [
      "2x + 3",
      "2x + 6",
      "x + 5",
      "x - 1",
      "x - 6",
      "x + 2",
      "x - 3",
      "2x - 2",
      "2x - 3",
      "2x - 4",
      "x - 2",
      "2x - 5"
    ],
    "validPairs": [
      [
        "2x - 3",
        "x - 2"
      ]
    ]
  },
  {
    "id": 140,
    "category": "theme2",
    "html": "6x<sup>2</sup> + x - 15",
    "options": [
      "3x + 4",
      "2x - 4",
      "2x + 5",
      "2x - 3",
      "2x - 2",
      "3x - 2",
      "2x + 3",
      "3x + 6",
      "3x - 5",
      "2x + 2",
      "3x - 3",
      "3x + 5"
    ],
    "validPairs": [
      [
        "2x - 3",
        "3x + 5"
      ]
    ]
  },
  {
    "id": 141,
    "category": "theme2",
    "html": "6x<sup>2</sup> + 11x + 3",
    "options": [
      "3x - 4",
      "2x + 3",
      "3x + 3",
      "3x - 1",
      "3x + 1",
      "x + 1",
      "2x - 3",
      "2x + 1",
      "3x - 3",
      "3x + 2",
      "2x + 2",
      "2x + 4"
    ],
    "validPairs": [
      [
        "2x + 3",
        "3x + 1"
      ]
    ]
  },
  {
    "id": 142,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 4x - 15",
    "options": [
      "x + 4",
      "3x - 2",
      "3x - 6",
      "x - 5",
      "3x - 15",
      "x + 3",
      "3x - 4",
      "3x + 3",
      "3x + 5",
      "3x - 5",
      "x - 3",
      "x + 2"
    ],
    "validPairs": [
      [
        "3x - 5",
        "x + 3"
      ]
    ]
  },
  {
    "id": 143,
    "category": "theme2",
    "html": "2x<sup>2</sup> - 11x + 15",
    "options": [
      "2x - 8",
      "x - 2",
      "x - 4",
      "2x + 5",
      "2x - 5",
      "x - 3",
      "2x - 3",
      "2x - 4",
      "x + 8",
      "x + 3",
      "x - 5",
      "2x - 6"
    ],
    "validPairs": [
      [
        "2x - 5",
        "x - 3"
      ]
    ]
  },
  {
    "id": 144,
    "category": "theme2",
    "html": "2x<sup>2</sup> + 9x + 9",
    "options": [
      "2x - 3",
      "2x + 4",
      "x + 2",
      "x - 3",
      "x + 3",
      "x - 6",
      "x + 4",
      "2x + 2",
      "2x + 9",
      "2x + 6",
      "x - 9",
      "2x + 3"
    ],
    "validPairs": [
      [
        "2x + 3",
        "x + 3"
      ]
    ]
  },
  {
    "id": 145,
    "category": "theme2",
    "html": "3x<sup>2</sup> + 13x - 10",
    "options": [
      "3x - 3",
      "3x + 3",
      "x - 2",
      "3x - 2",
      "x + 5",
      "x + 4",
      "x + 6",
      "x - 3",
      "3x + 5",
      "3x - 1",
      "3x + 2",
      "x - 5"
    ],
    "validPairs": [
      [
        "3x - 2",
        "x + 5"
      ]
    ]
  },
  {
    "id": 146,
    "category": "theme2",
    "html": "2x<sup>2</sup> - x - 6",
    "options": [
      "2x + 1",
      "2x + 4",
      "2x - 3",
      "2x + 2",
      "x - 1",
      "2x - 6",
      "x + 2",
      "x - 3",
      "2x - 2",
      "2x + 3",
      "x + 3",
      "x - 2"
    ],
    "validPairs": [
      [
        "2x + 3",
        "x - 2"
      ]
    ]
  },
  {
    "id": 147,
    "category": "theme2",
    "html": "2x<sup>2</sup> - 3x + 1",
    "options": [
      "2x - 1",
      "x - 2",
      "x - 3",
      "2x",
      "x + 2",
      "2x + 1",
      "2x - 2",
      "x",
      "x + 4",
      "x + 3",
      "x + 1",
      "x - 1"
    ],
    "validPairs": [
      [
        "2x - 1",
        "x - 1"
      ]
    ]
  },
  {
    "id": 148,
    "category": "theme2",
    "html": "4x<sup>2</sup> + 12x + 5",
    "options": [
      "2x - 6",
      "2x + 5",
      "2x + 3",
      "x + 1",
      "2x + 4",
      "2x - 1",
      "2x + 2",
      "2x + 6",
      "x - 1",
      "2x + 1",
      "2x - 5",
      "x + 2"
    ],
    "validPairs": [
      [
        "2x + 1",
        "2x + 5"
      ]
    ]
  },
  {
    "id": 149,
    "category": "theme2",
    "html": "9x<sup>2</sup> - 6x - 8",
    "options": [
      "3x + 1",
      "x - 1",
      "3x + 3",
      "3x - 5",
      "3x + 2",
      "x + 1",
      "3x - 4",
      "3x - 8",
      "3x - 3",
      "3x - 2",
      "3x + 4",
      "3x + 8"
    ],
    "validPairs": [
      [
        "3x + 2",
        "3x - 4"
      ]
    ]
  },
  {
    "id": 150,
    "category": "theme2",
    "html": "6x<sup>2</sup> - 7x - 20",
    "options": [
      "3x - 4",
      "3x + 4",
      "2x + 4",
      "2x + 1",
      "2x - 6",
      "2x + 5",
      "2x - 4",
      "3x + 3",
      "2x - 5",
      "3x - 1",
      "3x - 5",
      "3x + 5"
    ],
    "validPairs": [
      [
        "3x + 4",
        "2x - 5"
      ]
    ]
  },
  {
    "id": 151,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 16x - 48",
    "options": [
      "x + 4",
      "x + 12",
      "x + 1",
      "-x - 4",
      "-x - 12",
      "x - 4",
      "-x - 1",
      "-x - 2",
      "x + 2",
      "-x + 12",
      "-x + 4",
      "x - 12"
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
    "id": 152,
    "category": "theme3",
    "html": "-x<sup>2</sup> - x + 12",
    "options": [
      "x - 4",
      "-x + 3",
      "x + 2",
      "x + 3",
      "-x - 2",
      "-x - 3",
      "-x - 4",
      "-x + 4",
      "-x - 1",
      "x + 4",
      "x - 3",
      "x + 1"
    ],
    "validPairs": [
      [
        "-x - 4",
        "x - 3"
      ],
      [
        "x + 4",
        "-x + 3"
      ]
    ]
  },
  {
    "id": 153,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 5x + 24",
    "options": [
      "x + 8",
      "-x + 3",
      "x + 1",
      "-x - 8",
      "x - 3",
      "-x - 1",
      "x - 8",
      "x + 2",
      "x + 3",
      "-x - 3",
      "-x - 2",
      "-x + 8"
    ],
    "validPairs": [
      [
        "-x - 8",
        "x - 3"
      ],
      [
        "x + 8",
        "-x + 3"
      ]
    ]
  },
  {
    "id": 154,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 11x - 10",
    "options": [
      "-x - 10",
      "x - 10",
      "-x + 1",
      "x - 1",
      "-x - 3",
      "x + 3",
      "x + 10",
      "-x + 10",
      "x + 1",
      "x + 2",
      "-x - 1",
      "-x - 2"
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
    "id": 155,
    "category": "theme3",
    "html": "-x<sup>2</sup> - x + 30",
    "options": [
      "x + 1",
      "x + 5",
      "-x - 6",
      "x - 6",
      "-x + 5",
      "x + 2",
      "-x - 2",
      "-x + 6",
      "-x - 5",
      "x + 6",
      "x - 5",
      "-x - 1"
    ],
    "validPairs": [
      [
        "-x - 6",
        "x - 5"
      ],
      [
        "x + 6",
        "-x + 5"
      ]
    ]
  },
  {
    "id": 156,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 15x - 50",
    "options": [
      "-x - 1",
      "x + 2",
      "x + 10",
      "-x - 10",
      "x + 5",
      "-x + 10",
      "x - 10",
      "-x + 5",
      "-x - 2",
      "x - 5",
      "x + 1",
      "-x - 5"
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
    "id": 157,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 3x - 2",
    "options": [
      "x + 2",
      "x + 3",
      "-x - 3",
      "x + 4",
      "-x - 4",
      "-x + 2",
      "x - 2",
      "-x + 1",
      "x - 1",
      "-x - 2",
      "-x - 1",
      "x + 1"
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
    "id": 158,
    "category": "theme3",
    "html": "-x<sup>2</sup> - x + 20",
    "options": [
      "-x - 2",
      "-x + 5",
      "x - 5",
      "-x + 4",
      "x + 5",
      "x + 4",
      "x + 2",
      "-x - 4",
      "x - 4",
      "-x - 1",
      "x + 1",
      "-x - 5"
    ],
    "validPairs": [
      [
        "-x - 5",
        "x - 4"
      ],
      [
        "x + 5",
        "-x + 4"
      ]
    ]
  },
  {
    "id": 159,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 7x - 10",
    "options": [
      "-x - 3",
      "-x - 2",
      "-x + 5",
      "x + 2",
      "-x - 1",
      "x - 2",
      "x - 5",
      "x + 3",
      "-x + 2",
      "-x - 5",
      "x + 1",
      "x + 5"
    ],
    "validPairs": [
      [
        "-x - 2",
        "x + 5"
      ],
      [
        "x + 2",
        "-x - 5"
      ]
    ]
  },
  {
    "id": 160,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 3x + 18",
    "options": [
      "x + 3",
      "x + 6",
      "x + 2",
      "-x - 1",
      "x + 1",
      "-x - 6",
      "-x - 3",
      "-x - 2",
      "-x + 3",
      "-x + 6",
      "x - 6",
      "x - 3"
    ],
    "validPairs": [
      [
        "-x - 6",
        "x - 3"
      ],
      [
        "x + 6",
        "-x + 3"
      ]
    ]
  },
  {
    "id": 161,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 15x - 56",
    "options": [
      "x + 8",
      "-x + 8",
      "x - 7",
      "x + 2",
      "x + 1",
      "x + 7",
      "-x - 1",
      "x - 8",
      "-x - 2",
      "-x + 7",
      "-x - 8",
      "-x - 7"
    ],
    "validPairs": [
      [
        "-x - 7",
        "x + 8"
      ],
      [
        "x + 7",
        "-x - 8"
      ]
    ]
  },
  {
    "id": 162,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 12x - 11",
    "options": [
      "-x + 1",
      "-x - 2",
      "x + 2",
      "x + 1",
      "x + 3",
      "x - 11",
      "-x + 11",
      "-x - 11",
      "x + 11",
      "x - 1",
      "-x - 3",
      "-x - 1"
    ],
    "validPairs": [
      [
        "-x - 1",
        "x + 11"
      ],
      [
        "x + 1",
        "-x - 11"
      ]
    ]
  },
  {
    "id": 163,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 13x - 40",
    "options": [
      "x + 1",
      "-x - 8",
      "-x + 8",
      "x + 8",
      "-x - 2",
      "-x + 5",
      "-x - 1",
      "x + 2",
      "x - 8",
      "x + 5",
      "x - 5",
      "-x - 5"
    ],
    "validPairs": [
      [
        "-x - 5",
        "x + 8"
      ],
      [
        "x + 5",
        "-x - 8"
      ]
    ]
  },
  {
    "id": 164,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 18x - 72",
    "options": [
      "x - 6",
      "-x - 6",
      "x + 1",
      "-x + 12",
      "-x - 2",
      "x + 12",
      "-x - 1",
      "-x + 6",
      "x + 2",
      "-x - 12",
      "x - 12",
      "x + 6"
    ],
    "validPairs": [
      [
        "-x - 6",
        "x + 12"
      ],
      [
        "x + 6",
        "-x - 12"
      ]
    ]
  },
  {
    "id": 165,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 12x - 32",
    "options": [
      "-x - 8",
      "x + 1",
      "x - 8",
      "-x - 1",
      "x + 8",
      "-x - 2",
      "-x + 4",
      "x - 4",
      "x + 4",
      "-x + 8",
      "-x - 4",
      "x + 2"
    ],
    "validPairs": [
      [
        "-x - 4",
        "x + 8"
      ],
      [
        "x + 4",
        "-x - 8"
      ]
    ]
  },
  {
    "id": 166,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 15x - 36",
    "options": [
      "-x - 1",
      "x - 3",
      "-x - 12",
      "-x + 3",
      "x + 3",
      "x + 1",
      "-x - 3",
      "x + 2",
      "-x + 12",
      "x - 12",
      "-x - 2",
      "x + 12"
    ],
    "validPairs": [
      [
        "-x - 3",
        "x + 12"
      ],
      [
        "x + 3",
        "-x - 12"
      ]
    ]
  },
  {
    "id": 167,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 4x + 60",
    "options": [
      "-x + 6",
      "x + 6",
      "x - 10",
      "-x - 6",
      "-x + 10",
      "-x - 2",
      "x + 2",
      "-x - 10",
      "x + 10",
      "-x - 1",
      "x + 1",
      "x - 6"
    ],
    "validPairs": [
      [
        "-x - 10",
        "x - 6"
      ],
      [
        "x + 10",
        "-x + 6"
      ]
    ]
  },
  {
    "id": 168,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 12x - 35",
    "options": [
      "x + 7",
      "-x - 5",
      "-x - 2",
      "x + 2",
      "x - 5",
      "-x + 7",
      "x + 1",
      "-x - 7",
      "x - 7",
      "-x - 1",
      "-x + 5",
      "x + 5"
    ],
    "validPairs": [
      [
        "-x - 5",
        "x + 7"
      ],
      [
        "x + 5",
        "-x - 7"
      ]
    ]
  },
  {
    "id": 169,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 13x - 30",
    "options": [
      "-x - 10",
      "-x + 10",
      "-x - 3",
      "x + 2",
      "x + 3",
      "-x - 1",
      "-x - 2",
      "-x + 3",
      "x + 10",
      "x + 1",
      "x - 10",
      "x - 3"
    ],
    "validPairs": [
      [
        "-x - 3",
        "x + 10"
      ],
      [
        "x + 3",
        "-x - 10"
      ]
    ]
  },
  {
    "id": 170,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 3x + 54",
    "options": [
      "-x - 9",
      "-x + 6",
      "x + 6",
      "-x - 2",
      "x - 9",
      "x - 6",
      "x + 2",
      "-x - 6",
      "-x + 9",
      "-x - 1",
      "x + 9",
      "x + 1"
    ],
    "validPairs": [
      [
        "-x - 9",
        "x - 6"
      ],
      [
        "x + 9",
        "-x + 6"
      ]
    ]
  },
  {
    "id": 171,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 10x - 9",
    "options": [
      "x + 3",
      "x - 9",
      "-x + 1",
      "x + 2",
      "-x - 1",
      "-x - 3",
      "-x - 9",
      "-x + 9",
      "x + 9",
      "-x - 2",
      "x - 1",
      "x + 1"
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
    "id": 172,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 13x - 22",
    "options": [
      "x - 11",
      "x - 2",
      "-x - 11",
      "-x - 1",
      "x + 11",
      "-x + 2",
      "-x - 3",
      "-x - 2",
      "x + 3",
      "-x + 11",
      "x + 1",
      "x + 2"
    ],
    "validPairs": [
      [
        "-x - 2",
        "x + 11"
      ],
      [
        "x + 2",
        "-x - 11"
      ]
    ]
  },
  {
    "id": 173,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 17x - 66",
    "options": [
      "-x + 6",
      "-x - 1",
      "x + 2",
      "-x - 6",
      "-x - 11",
      "x - 6",
      "x - 11",
      "-x - 2",
      "x + 6",
      "x + 1",
      "-x + 11",
      "x + 11"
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
    "id": 174,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 4x + 5",
    "options": [
      "-x + 1",
      "-x - 3",
      "x - 1",
      "-x - 1",
      "x + 2",
      "x + 3",
      "x + 5",
      "x + 1",
      "-x - 2",
      "-x - 5",
      "x - 5",
      "-x + 5"
    ],
    "validPairs": [
      [
        "-x - 5",
        "x - 1"
      ],
      [
        "x + 5",
        "-x + 1"
      ]
    ]
  },
  {
    "id": 175,
    "category": "theme3",
    "html": "-x<sup>2</sup> - 5x + 14",
    "options": [
      "x + 7",
      "-x - 1",
      "x + 2",
      "x + 3",
      "-x - 2",
      "-x + 7",
      "x + 1",
      "-x + 2",
      "x - 7",
      "x - 2",
      "-x - 7",
      "-x - 3"
    ],
    "validPairs": [
      [
        "-x - 7",
        "x - 2"
      ],
      [
        "x + 7",
        "-x + 2"
      ]
    ]
  },
  {
    "id": 176,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 4x - 30",
    "options": [
      "x + 1",
      "x + 3",
      "2x + 10",
      "x - 5",
      "x + 2",
      "x - 3",
      "x + 5",
      "2x + 2",
      "2x + 6",
      "2x + 1",
      "2x - 6",
      "2x - 10"
    ],
    "validPairs": [
      [
        "2x + 10",
        "x - 3"
      ],
      [
        "x + 5",
        "2x - 6"
      ]
    ]
  },
  {
    "id": 177,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 28x + 96",
    "options": [
      "2x + 16",
      "x - 6",
      "x + 8",
      "2x + 1",
      "2x + 2",
      "2x - 12",
      "x - 8",
      "x + 1",
      "2x + 12",
      "x + 2",
      "2x - 16",
      "x + 6"
    ],
    "validPairs": [
      [
        "2x + 12",
        "x + 8"
      ],
      [
        "x + 6",
        "2x + 16"
      ]
    ]
  },
  {
    "id": 178,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 12x - 14",
    "options": [
      "2x + 2",
      "x + 7",
      "x + 2",
      "2x + 3",
      "2x + 1",
      "x + 1",
      "x - 7",
      "2x - 2",
      "x + 3",
      "2x - 14",
      "2x + 14",
      "x - 1"
    ],
    "validPairs": [
      [
        "2x + 14",
        "x - 1"
      ],
      [
        "x + 7",
        "2x - 2"
      ]
    ]
  },
  {
    "id": 179,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 34x + 120",
    "options": [
      "2x + 24",
      "2x - 10",
      "x + 5",
      "x + 2",
      "x + 12",
      "2x - 24",
      "2x + 1",
      "2x + 2",
      "x - 5",
      "x - 12",
      "2x + 10",
      "x + 1"
    ],
    "validPairs": [
      [
        "2x + 10",
        "x + 12"
      ],
      [
        "x + 5",
        "2x + 24"
      ]
    ]
  },
  {
    "id": 180,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 6x - 56",
    "options": [
      "x + 1",
      "x + 7",
      "2x + 1",
      "x + 2",
      "x + 4",
      "x - 4",
      "x - 7",
      "2x - 14",
      "2x + 2",
      "2x + 14",
      "2x + 8",
      "2x - 8"
    ],
    "validPairs": [
      [
        "2x + 14",
        "x - 4"
      ],
      [
        "x + 7",
        "2x - 8"
      ]
    ]
  },
  {
    "id": 181,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 32x + 110",
    "options": [
      "2x + 1",
      "2x + 22",
      "x + 2",
      "2x - 10",
      "x + 1",
      "x - 11",
      "2x + 10",
      "x + 5",
      "x + 11",
      "2x - 22",
      "x - 5",
      "2x + 2"
    ],
    "validPairs": [
      [
        "2x + 10",
        "x + 11"
      ],
      [
        "x + 5",
        "2x + 22"
      ]
    ]
  },
  {
    "id": 182,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 10x - 72",
    "options": [
      "x - 4",
      "2x - 18",
      "2x + 18",
      "2x + 2",
      "x + 9",
      "2x + 8",
      "2x - 8",
      "x + 4",
      "x + 2",
      "x + 1",
      "2x + 1",
      "x - 9"
    ],
    "validPairs": [
      [
        "2x + 18",
        "x - 4"
      ],
      [
        "x + 9",
        "2x - 8"
      ]
    ]
  },
  {
    "id": 183,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 16x - 18",
    "options": [
      "2x + 2",
      "2x - 18",
      "2x + 18",
      "x - 9",
      "x + 9",
      "x - 1",
      "x + 3",
      "x + 2",
      "2x + 1",
      "x + 1",
      "2x - 2",
      "2x + 3"
    ],
    "validPairs": [
      [
        "2x + 18",
        "x - 1"
      ],
      [
        "x + 9",
        "2x - 2"
      ]
    ]
  },
  {
    "id": 184,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 32x + 126",
    "options": [
      "x + 2",
      "x - 9",
      "x - 7",
      "x + 9",
      "x + 7",
      "2x - 14",
      "2x - 18",
      "2x + 2",
      "2x + 14",
      "x + 1",
      "2x + 1",
      "2x + 18"
    ],
    "validPairs": [
      [
        "2x + 14",
        "x + 9"
      ],
      [
        "x + 7",
        "2x + 18"
      ]
    ]
  },
  {
    "id": 185,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 6x - 20",
    "options": [
      "x - 2",
      "x + 3",
      "x + 2",
      "2x + 2",
      "x + 1",
      "2x - 4",
      "2x - 10",
      "2x + 1",
      "2x + 4",
      "2x + 10",
      "x + 5",
      "x - 5"
    ],
    "validPairs": [
      [
        "2x + 10",
        "x - 2"
      ],
      [
        "x + 5",
        "2x - 4"
      ]
    ]
  },
  {
    "id": 186,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 22x + 56",
    "options": [
      "x - 7",
      "x - 4",
      "x + 7",
      "2x - 8",
      "x + 1",
      "x + 2",
      "2x + 8",
      "2x + 14",
      "x + 4",
      "2x + 2",
      "2x + 1",
      "2x - 14"
    ],
    "validPairs": [
      [
        "2x + 8",
        "x + 7"
      ],
      [
        "x + 4",
        "2x + 14"
      ]
    ]
  },
  {
    "id": 187,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 28x + 80",
    "options": [
      "2x - 20",
      "x + 4",
      "x - 4",
      "2x + 1",
      "x + 1",
      "x - 10",
      "2x + 2",
      "x + 10",
      "x + 2",
      "2x + 20",
      "2x - 8",
      "2x + 8"
    ],
    "validPairs": [
      [
        "2x + 8",
        "x + 10"
      ],
      [
        "x + 4",
        "2x + 20"
      ]
    ]
  },
  {
    "id": 188,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 30x + 88",
    "options": [
      "2x - 22",
      "2x + 22",
      "x + 2",
      "x - 11",
      "2x + 8",
      "x + 4",
      "2x + 1",
      "x + 1",
      "x - 4",
      "2x + 2",
      "x + 11",
      "2x - 8"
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
    "id": 189,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 20x + 32",
    "options": [
      "x + 1",
      "x + 2",
      "2x + 4",
      "x + 8",
      "2x + 1",
      "2x - 16",
      "2x - 4",
      "2x + 2",
      "x - 2",
      "x - 8",
      "x + 3",
      "2x + 16"
    ],
    "validPairs": [
      [
        "2x + 4",
        "x + 8"
      ],
      [
        "x + 2",
        "2x + 16"
      ]
    ]
  },
  {
    "id": 190,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 4x - 70",
    "options": [
      "2x - 10",
      "x + 7",
      "2x + 1",
      "x - 5",
      "2x + 10",
      "2x + 2",
      "x + 5",
      "x + 1",
      "2x - 14",
      "x + 2",
      "x - 7",
      "2x + 14"
    ],
    "validPairs": [
      [
        "2x + 14",
        "x - 5"
      ],
      [
        "x + 7",
        "2x - 10"
      ]
    ]
  },
  {
    "id": 191,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 14x + 12",
    "options": [
      "2x + 3",
      "2x + 12",
      "x - 6",
      "x + 6",
      "x - 1",
      "2x - 12",
      "x + 2",
      "2x - 2",
      "x + 1",
      "2x + 1",
      "x + 3",
      "2x + 2"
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
    "id": 192,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 34x + 144",
    "options": [
      "2x + 1",
      "x + 8",
      "2x + 18",
      "x - 8",
      "2x + 16",
      "x - 9",
      "x + 2",
      "x + 9",
      "x + 1",
      "2x - 16",
      "2x + 2",
      "2x - 18"
    ],
    "validPairs": [
      [
        "2x + 16",
        "x + 9"
      ],
      [
        "x + 8",
        "2x + 18"
      ]
    ]
  },
  {
    "id": 193,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 18x + 16",
    "options": [
      "x + 3",
      "2x - 16",
      "2x + 3",
      "x - 8",
      "x + 8",
      "2x + 16",
      "2x - 2",
      "2x + 2",
      "x + 1",
      "2x + 1",
      "x + 2",
      "x - 1"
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
    "id": 194,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 18x + 40",
    "options": [
      "x + 5",
      "x - 4",
      "x + 4",
      "2x + 2",
      "2x - 8",
      "x + 2",
      "2x - 10",
      "2x + 10",
      "2x + 1",
      "x + 1",
      "x - 5",
      "2x + 8"
    ],
    "validPairs": [
      [
        "2x + 8",
        "x + 5"
      ],
      [
        "x + 4",
        "2x + 10"
      ]
    ]
  },
  {
    "id": 195,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 12x - 54",
    "options": [
      "2x - 6",
      "2x + 2",
      "x - 9",
      "x + 1",
      "x + 3",
      "x - 3",
      "2x + 1",
      "x + 9",
      "x + 2",
      "2x + 18",
      "2x + 6",
      "2x - 18"
    ],
    "validPairs": [
      [
        "2x + 18",
        "x - 3"
      ],
      [
        "x + 9",
        "2x - 6"
      ]
    ]
  },
  {
    "id": 196,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 28x + 90",
    "options": [
      "2x - 18",
      "2x + 1",
      "x - 9",
      "x + 5",
      "x + 1",
      "x + 9",
      "2x + 10",
      "2x + 2",
      "2x - 10",
      "x + 2",
      "2x + 18",
      "x - 5"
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
    "id": 197,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 8x + 6",
    "options": [
      "2x + 6",
      "x + 2",
      "x + 3",
      "2x - 6",
      "2x + 3",
      "2x + 2",
      "x - 3",
      "x + 1",
      "2x - 2",
      "x - 1",
      "x + 4",
      "2x + 1"
    ],
    "validPairs": [
      [
        "2x + 2",
        "x + 3"
      ],
      [
        "x + 1",
        "2x + 6"
      ]
    ]
  },
  {
    "id": 198,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 26x + 84",
    "options": [
      "2x - 14",
      "2x + 12",
      "2x + 14",
      "2x - 12",
      "x + 2",
      "x + 6",
      "x - 6",
      "x - 7",
      "x + 1",
      "2x + 1",
      "2x + 2",
      "x + 7"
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
    "id": 199,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 16x + 24",
    "options": [
      "x - 6",
      "2x - 12",
      "x + 1",
      "2x + 2",
      "x + 3",
      "2x + 12",
      "2x + 1",
      "x + 2",
      "x + 6",
      "x - 2",
      "2x - 4",
      "2x + 4"
    ],
    "validPairs": [
      [
        "2x + 4",
        "x + 6"
      ],
      [
        "x + 2",
        "2x + 12"
      ]
    ]
  },
  {
    "id": 200,
    "category": "theme3",
    "html": "2x<sup>2</sup> + 26x + 72",
    "options": [
      "x + 9",
      "x - 4",
      "x + 4",
      "2x + 18",
      "2x + 2",
      "x + 2",
      "2x - 8",
      "x - 9",
      "2x + 8",
      "2x + 1",
      "2x - 18",
      "x + 1"
    ],
    "validPairs": [
      [
        "2x + 8",
        "x + 9"
      ],
      [
        "x + 4",
        "2x + 18"
      ]
    ]
  }
];
