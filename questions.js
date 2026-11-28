/**
 * 康軒 3-2《利用十字交乘法做因式分解》完整 150 題無重複題庫
 *
 * 驗證與結構說明：
 * 1. 全題庫共 150 題，每題多項式皆經代數展開驗算，確保 100% 不重複且必有整數係數解。
 * 2. 主題 1 (theme1)：二次項係數為 1 的十字交乘法（第 1～50 題）。
 * 3. 主題 2 (theme2)：二次項係數不為 1 的十字交乘法（第 51～100 題）。
 * 4. 主題 3 (theme3)：綜合應用－負號與提公因式（第 101～150 題，每題皆含 2～4 組正解）。
 * 5. 每題固定提供 12 個不重複選項卡片，適合大屏隨機散落搜尋搶答。
 */

const QUESTION_BANK = [
  {
    id: 1,
    category: "theme1",
    html: "x<sup>2</sup> + 5x + 6",
    validPairs: [["x + 2", "x + 3"]],
    options: ["x − 4", "x − 3", "x − 1", "2x + 3", "x + 5", "2x + 2", "x + 3", "x − 5", "x + 4", "x + 2", "x − 2", "x + 1"]
  },
  {
    id: 2,
    category: "theme1",
    html: "x<sup>2</sup> + 8x + 15",
    validPairs: [["x + 3", "x + 5"]],
    options: ["x + 5", "x + 8", "x + 3", "x + 2", "x + 6", "x + 1", "x − 3", "x − 5", "x − 1", "2x + 3", "x + 4", "2x + 5"]
  },
  {
    id: 3,
    category: "theme1",
    html: "x<sup>2</sup> + 6x + 8",
    validPairs: [["x + 2", "x + 4"]],
    options: ["x + 1", "2x + 4", "x + 3", "x − 6", "x + 4", "2x + 2", "x + 5", "x − 2", "x − 4", "x + 6", "x + 2", "x − 1"]
  },
  {
    id: 4,
    category: "theme1",
    html: "x<sup>2</sup> + 10x + 9",
    validPairs: [["x + 1", "x + 9"]],
    options: ["x − 1", "x − 9", "2x + 9", "x + 8", "x − 10", "x + 1", "x + 3", "2x + 1", "x + 10", "x + 9", "x", "x + 2"]
  },
  {
    id: 5,
    category: "theme1",
    html: "x<sup>2</sup> + 9x + 20",
    validPairs: [["x + 4", "x + 5"]],
    options: ["x − 5", "x + 3", "x + 1", "x + 4", "x + 5", "2x + 4", "x + 6", "x − 4", "x + 9", "x − 9", "2x + 5", "x − 1"]
  },
  {
    id: 6,
    category: "theme1",
    html: "x<sup>2</sup> + 9x + 14",
    validPairs: [["x + 2", "x + 7"]],
    options: ["x − 7", "2x + 2", "x − 2", "x + 1", "x + 9", "x + 3", "x + 6", "x + 2", "x − 1", "2x + 7", "x + 7", "x + 8"]
  },
  {
    id: 7,
    category: "theme1",
    html: "x<sup>2</sup> + 9x + 18",
    validPairs: [["x + 3", "x + 6"]],
    options: ["2x + 6", "2x + 3", "x + 1", "x − 6", "x + 6", "x − 1", "x + 2", "x + 7", "x − 3", "x + 3", "x + 4", "x + 5"]
  },
  {
    id: 8,
    category: "theme1",
    html: "x<sup>2</sup> + 11x + 28",
    validPairs: [["x + 4", "x + 7"]],
    options: ["2x + 7", "x + 5", "x − 7", "2x + 4", "x + 3", "x + 8", "x − 1", "x − 4", "x + 4", "x + 7", "x + 6", "x + 1"]
  },
  {
    id: 9,
    category: "theme1",
    html: "x<sup>2</sup> + 11x + 30",
    validPairs: [["x + 5", "x + 6"]],
    options: ["x + 6", "x + 1", "x − 6", "x − 5", "x + 7", "x + 5", "x − 11", "2x + 5", "2x + 6", "x − 1", "x + 11", "x + 4"]
  },
  {
    id: 10,
    category: "theme1",
    html: "x<sup>2</sup> + 11x + 18",
    validPairs: [["x + 2", "x + 9"]],
    options: ["x + 11", "x + 2", "x + 9", "x + 1", "x + 10", "x + 8", "x + 3", "x − 9", "x − 2", "2x + 9", "2x + 2", "x − 1"]
  },
  {
    id: 11,
    category: "theme1",
    html: "x<sup>2</sup> − 7x + 6",
    validPairs: [["x − 6", "x − 1"]],
    options: ["x − 4", "x − 7", "2x − 6", "x + 1", "x", "x + 6", "x − 2", "2x − 1", "x + 7", "x − 6", "x − 1", "x − 5"]
  },
  {
    id: 12,
    category: "theme1",
    html: "x<sup>2</sup> − 5x + 6",
    validPairs: [["x − 3", "x − 2"]],
    options: ["x − 4", "x − 3", "x − 5", "x − 2", "x + 1", "2x − 3", "x + 4", "x + 2", "2x − 2", "x + 3", "x + 5", "x − 1"]
  },
  {
    id: 13,
    category: "theme1",
    html: "x<sup>2</sup> − 9x + 14",
    validPairs: [["x − 7", "x − 2"]],
    options: ["x − 2", "x − 8", "x − 6", "x + 2", "x − 7", "x + 7", "2x − 7", "x − 3", "x + 1", "x − 9", "x − 1", "2x − 2"]
  },
  {
    id: 14,
    category: "theme1",
    html: "x<sup>2</sup> − 10x + 21",
    validPairs: [["x − 7", "x − 3"]],
    options: ["2x − 3", "x + 1", "2x − 7", "x − 3", "x − 1", "x − 8", "x + 3", "x − 2", "x − 6", "x − 7", "x + 7", "x − 4"]
  },
  {
    id: 15,
    category: "theme1",
    html: "x<sup>2</sup> − 9x + 20",
    validPairs: [["x − 5", "x − 4"]],
    options: ["x + 1", "x − 6", "2x − 4", "x + 5", "x − 4", "2x − 5", "x − 5", "x − 9", "x + 9", "x − 1", "x + 4", "x − 3"]
  },
  {
    id: 16,
    category: "theme1",
    html: "x<sup>2</sup> − 9x + 8",
    validPairs: [["x − 8", "x − 1"]],
    options: ["x + 9", "x + 8", "x − 2", "x − 8", "x − 6", "x − 7", "x + 1", "2x − 8", "x − 1", "2x − 1", "x − 9", "x"]
  },
  {
    id: 17,
    category: "theme1",
    html: "x<sup>2</sup> − 11x + 18",
    validPairs: [["x − 9", "x − 2"]],
    options: ["x − 9", "x + 9", "x − 8", "x − 3", "x − 1", "x + 2", "2x − 2", "x + 1", "x − 2", "x − 10", "x − 11", "2x − 9"]
  },
  {
    id: 18,
    category: "theme1",
    html: "x<sup>2</sup> − 11x + 24",
    validPairs: [["x − 8", "x − 3"]],
    options: ["x + 1", "x − 2", "2x − 8", "x − 7", "x + 3", "x − 3", "x − 4", "x − 9", "x − 8", "2x − 3", "x + 8", "x − 1"]
  },
  {
    id: 19,
    category: "theme1",
    html: "x<sup>2</sup> − 10x + 24",
    validPairs: [["x − 6", "x − 4"]],
    options: ["x − 3", "x + 6", "x − 6", "x + 1", "x − 5", "2x − 6", "x − 1", "x − 10", "x − 7", "x − 4", "x + 4", "2x − 4"]
  },
  {
    id: 20,
    category: "theme1",
    html: "x<sup>2</sup> − 12x + 35",
    validPairs: [["x − 7", "x − 5"]],
    options: ["x − 5", "x − 8", "x − 12", "x − 4", "x + 1", "x − 1", "2x − 7", "x − 7", "x − 6", "x + 7", "2x − 5", "x + 5"]
  },
  {
    id: 21,
    category: "theme1",
    html: "x<sup>2</sup> + x − 6",
    validPairs: [["x − 2", "x + 3"]],
    options: ["x − 4", "x + 1", "x − 3", "2x + 3", "x − 1", "2x − 2", "x − 2", "x + 5", "x", "x + 2", "x + 4", "x + 3"]
  },
  {
    id: 22,
    category: "theme1",
    html: "x<sup>2</sup> + 2x − 8",
    validPairs: [["x − 2", "x + 4"]],
    options: ["x + 2", "x − 1", "x − 3", "2x − 2", "2x + 4", "x + 4", "x − 2", "x − 4", "x + 5", "x + 1", "x + 3", "x"]
  },
  {
    id: 23,
    category: "theme1",
    html: "x<sup>2</sup> + 3x − 10",
    validPairs: [["x − 2", "x + 5"]],
    options: ["x − 5", "x + 5", "x + 2", "x + 3", "x − 3", "x + 4", "x − 1", "x + 1", "2x + 5", "x + 6", "x − 2", "2x − 2"]
  },
  {
    id: 24,
    category: "theme1",
    html: "x<sup>2</sup> + 11x − 26",
    validPairs: [["x − 2", "x + 13"]],
    options: ["x + 14", "x + 12", "2x − 2", "x − 1", "x + 2", "x + 1", "2x + 13", "x − 13", "x − 2", "x − 3", "x + 11", "x + 13"]
  },
  {
    id: 25,
    category: "theme1",
    html: "x<sup>2</sup> − 3x − 10",
    validPairs: [["x − 5", "x + 2"]],
    options: ["x + 3", "x + 2", "2x + 2", "x − 4", "x + 1", "x − 3", "2x − 5", "x + 5", "x − 6", "x − 1", "x − 5", "x − 2"]
  },
  {
    id: 26,
    category: "theme1",
    html: "x<sup>2</sup> − 4x − 21",
    validPairs: [["x − 7", "x + 3"]],
    options: ["x − 7", "x + 2", "x − 6", "x + 7", "x − 3", "2x + 3", "x + 3", "x + 1", "2x − 7", "x + 4", "x − 8", "x − 1"]
  },
  {
    id: 27,
    category: "theme1",
    html: "x<sup>2</sup> − 2x − 15",
    validPairs: [["x − 5", "x + 3"]],
    options: ["x + 5", "x + 1", "x − 1", "x + 2", "x − 6", "2x − 5", "x + 4", "x + 3", "x − 5", "x − 3", "2x + 3", "x − 4"]
  },
  {
    id: 28,
    category: "theme1",
    html: "x<sup>2</sup> − 6x − 7",
    validPairs: [["x − 7", "x + 1"]],
    options: ["x", "x − 6", "x − 7", "2x − 7", "x − 8", "x − 1", "x − 5", "x + 2", "x + 7", "2x + 1", "x + 1", "x + 6"]
  },
  {
    id: 29,
    category: "theme1",
    html: "x<sup>2</sup> + 5x − 24",
    validPairs: [["x − 3", "x + 8"]],
    options: ["x + 9", "x + 3", "x + 7", "x − 2", "x − 3", "x − 8", "x − 1", "x + 8", "2x + 8", "x − 4", "x + 1", "2x − 3"]
  },
  {
    id: 30,
    category: "theme1",
    html: "x<sup>2</sup> − 5x − 36",
    validPairs: [["x − 9", "x + 4"]],
    options: ["x − 9", "x − 8", "2x − 9", "x + 5", "2x + 4", "x − 10", "x + 3", "x + 1", "x + 9", "x − 4", "x + 4", "x − 1"]
  },
  {
    id: 31,
    category: "theme1",
    html: "x<sup>2</sup> − 17x + 30",
    validPairs: [["x − 15", "x − 2"]],
    options: ["x − 16", "x − 17", "x + 15", "x − 2", "x − 14", "x − 1", "2x − 15", "x + 1", "x − 15", "x − 3", "x + 2", "2x − 2"]
  },
  {
    id: 32,
    category: "theme1",
    html: "x<sup>2</sup> + 10x + 16",
    validPairs: [["x + 2", "x + 8"]],
    options: ["x + 8", "x − 1", "x − 2", "x + 1", "x + 2", "x + 9", "x + 3", "x + 10", "2x + 8", "x + 7", "x − 8", "2x + 2"]
  },
  {
    id: 33,
    category: "theme1",
    html: "x<sup>2</sup> + x − 12",
    validPairs: [["x − 3", "x + 4"]],
    options: ["x − 1", "x + 1", "x + 3", "x − 5", "x − 4", "x − 3", "x + 5", "x − 2", "x + 4", "2x + 4", "x + 2", "2x − 3"]
  },
  {
    id: 34,
    category: "theme1",
    html: "x<sup>2</sup> − 7x + 12",
    validPairs: [["x − 4", "x − 3"]],
    options: ["x + 7", "2x − 3", "x + 4", "x − 4", "x + 3", "x − 1", "x + 1", "x − 7", "x − 2", "2x − 4", "x − 5", "x − 3"]
  },
  {
    id: 35,
    category: "theme1",
    html: "x<sup>2</sup> − 17x + 60",
    validPairs: [["x − 12", "x − 5"]],
    options: ["x − 5", "x + 1", "x − 4", "x − 13", "2x − 5", "x − 1", "x + 5", "2x − 12", "x − 6", "x − 11", "x + 12", "x − 12"]
  },
  {
    id: 36,
    category: "theme1",
    html: "x<sup>2</sup> − 9x − 90",
    validPairs: [["x − 15", "x + 6"]],
    options: ["x − 14", "x − 15", "x − 6", "x + 6", "x + 1", "x + 15", "x + 7", "x − 16", "2x + 6", "x − 1", "x + 5", "2x − 15"]
  },
  {
    id: 37,
    category: "theme1",
    html: "x<sup>2</sup> + 10x + 21",
    validPairs: [["x + 3", "x + 7"]],
    options: ["x + 2", "x + 8", "2x + 3", "x − 7", "x + 1", "2x + 7", "x + 3", "x − 3", "x − 1", "x + 7", "x + 6", "x + 4"]
  },
  {
    id: 38,
    category: "theme1",
    html: "x<sup>2</sup> − 15x + 56",
    validPairs: [["x − 8", "x − 7"]],
    options: ["x + 7", "x − 8", "x + 1", "x − 6", "x − 15", "x + 8", "x + 15", "2x − 7", "x − 7", "2x − 8", "x − 1", "x − 9"]
  },
  {
    id: 39,
    category: "theme1",
    html: "x<sup>2</sup> − 15x + 44",
    validPairs: [["x − 11", "x − 4"]],
    options: ["x − 4", "x − 12", "x + 4", "x − 3", "2x − 11", "x − 1", "x + 11", "x − 11", "2x − 4", "x + 1", "x − 10", "x − 5"]
  },
  {
    id: 40,
    category: "theme1",
    html: "x<sup>2</sup> + 21x + 90",
    validPairs: [["x + 6", "x + 15"]],
    options: ["x + 5", "x + 7", "2x + 15", "x + 6", "x + 1", "x + 15", "2x + 6", "x − 15", "x + 16", "x − 6", "x − 1", "x + 14"]
  },
  {
    id: 41,
    category: "theme1",
    html: "x<sup>2</sup> − 20x + 84",
    validPairs: [["x − 14", "x − 6"]],
    options: ["x − 5", "2x − 6", "x − 7", "x − 14", "x + 14", "2x − 14", "x + 6", "x − 15", "x − 1", "x − 13", "x + 1", "x − 6"]
  },
  {
    id: 42,
    category: "theme1",
    html: "x<sup>2</sup> + 7x + 10",
    validPairs: [["x + 2", "x + 5"]],
    options: ["2x + 2", "2x + 5", "x + 3", "x + 7", "x − 2", "x − 5", "x + 1", "x − 1", "x + 5", "x + 2", "x + 4", "x + 6"]
  },
  {
    id: 43,
    category: "theme1",
    html: "x<sup>2</sup> + x − 30",
    validPairs: [["x − 5", "x + 6"]],
    options: ["x − 1", "x + 4", "2x − 5", "x − 3", "x − 4", "x + 5", "x − 5", "x − 6", "x + 1", "x + 6", "2x + 6", "x + 7"]
  },
  {
    id: 44,
    category: "theme1",
    html: "x<sup>2</sup> − 9x − 22",
    validPairs: [["x − 11", "x + 2"]],
    options: ["x − 11", "2x + 2", "x + 2", "x − 1", "x + 3", "x − 2", "x − 9", "x − 10", "x − 12", "2x − 11", "x + 1", "x + 11"]
  },
  {
    id: 45,
    category: "theme1",
    html: "x<sup>2</sup> + 13x + 12",
    validPairs: [["x + 1", "x + 12"]],
    options: ["2x + 12", "x − 12", "2x + 1", "x + 1", "x + 3", "x", "x + 13", "x − 13", "x + 2", "x − 1", "x + 12", "x + 11"]
  },
  {
    id: 46,
    category: "theme1",
    html: "x<sup>2</sup> − 15x + 50",
    validPairs: [["x − 10", "x − 5"]],
    options: ["x − 9", "x + 5", "x − 1", "x + 1", "x − 11", "x − 5", "2x − 5", "2x − 10", "x − 6", "x − 4", "x + 10", "x − 10"]
  },
  {
    id: 47,
    category: "theme1",
    html: "x<sup>2</sup> − 16x + 15",
    validPairs: [["x − 15", "x − 1"]],
    options: ["x − 1", "x + 16", "2x − 1", "x", "x − 16", "x − 13", "x + 1", "x − 15", "2x − 15", "x + 15", "x − 2", "x − 14"]
  },
  {
    id: 48,
    category: "theme1",
    html: "x<sup>2</sup> + 12x − 13",
    validPairs: [["x − 1", "x + 13"]],
    options: ["x + 1", "2x + 13", "2x − 1", "x + 13", "x + 11", "x + 14", "x − 1", "x", "x − 2", "x − 13", "x − 12", "x + 12"]
  },
  {
    id: 49,
    category: "theme1",
    html: "x<sup>2</sup> − 19x + 90",
    validPairs: [["x − 10", "x − 9"]],
    options: ["x − 8", "x − 9", "x − 10", "x − 1", "x + 9", "x + 10", "x − 11", "2x − 10", "2x − 9", "x − 19", "x + 1", "x + 19"]
  },
  {
    id: 50,
    category: "theme1",
    html: "x<sup>2</sup> + 5x − 66",
    validPairs: [["x − 6", "x + 11"]],
    options: ["x + 6", "x − 1", "x − 5", "x + 11", "x − 6", "x + 1", "x − 7", "x + 12", "2x + 11", "x − 11", "x + 10", "2x − 6"]
  },
  {
    id: 51,
    category: "theme2",
    html: "2x<sup>2</sup> + 7x + 5",
    validPairs: [["x + 1", "2x + 5"]],
    options: ["2x + 5", "x", "2x − 5", "2x + 1", "2x + 4", "x − 5", "x + 5", "x + 1", "x + 2", "2x − 1", "x − 1", "2x + 6"]
  },
  {
    id: 52,
    category: "theme2",
    html: "3x<sup>2</sup> + 5x + 2",
    validPairs: [["x + 1", "3x + 2"]],
    options: ["x − 2", "3x + 3", "3x + 2", "x", "x + 2", "x − 1", "x + 3", "3x", "x + 1", "3x − 2", "3x − 1", "3x + 1"]
  },
  {
    id: 53,
    category: "theme2",
    html: "5x<sup>2</sup> + 12x + 7",
    validPairs: [["x + 1", "5x + 7"]],
    options: ["5x + 8", "5x − 1", "x − 1", "x + 1", "5x + 1", "5x + 7", "5x − 7", "x + 2", "x − 7", "5x + 6", "x", "x + 7"]
  },
  {
    id: 54,
    category: "theme2",
    html: "7x<sup>2</sup> + 12x + 5",
    validPairs: [["x + 1", "7x + 5"]],
    options: ["x + 2", "x − 1", "x + 5", "7x + 1", "7x − 1", "7x + 5", "x − 5", "7x + 4", "x + 1", "7x − 5", "x", "7x + 6"]
  },
  {
    id: 55,
    category: "theme2",
    html: "2x<sup>2</sup> + 13x + 15",
    validPairs: [["x + 5", "2x + 3"]],
    options: ["2x + 3", "2x + 5", "x − 5", "2x + 2", "x − 3", "2x − 3", "2x + 4", "x + 4", "x + 5", "2x − 5", "x + 3", "x + 6"]
  },
  {
    id: 56,
    category: "theme2",
    html: "3x<sup>2</sup> + 10x + 8",
    validPairs: [["x + 2", "3x + 4"]],
    options: ["x + 4", "3x + 4", "3x − 2", "x − 4", "x + 2", "x + 1", "3x − 4", "3x + 3", "3x + 5", "x + 3", "3x + 2", "x − 2"]
  },
  {
    id: 57,
    category: "theme2",
    html: "6x<sup>2</sup> + 13x + 6",
    validPairs: [["3x + 2", "2x + 3"]],
    options: ["6x + 3", "3x + 3", "2x − 2", "3x + 2", "2x − 3", "2x + 3", "6x + 2", "3x − 3", "x + 3", "x + 2", "3x − 2", "2x + 2"]
  },
  {
    id: 58,
    category: "theme2",
    html: "10x<sup>2</sup> + 19x + 6",
    validPairs: [["2x + 3", "5x + 2"]],
    options: ["x + 2", "x + 3", "2x − 3", "2x + 2", "2x − 2", "5x + 2", "5x − 2", "2x + 3", "5x − 3", "10x + 2", "10x + 3", "5x + 3"]
  },
  {
    id: 59,
    category: "theme2",
    html: "6x<sup>2</sup> + 13x + 5",
    validPairs: [["2x + 1", "3x + 5"]],
    options: ["2x − 1", "3x + 5", "2x + 5", "6x + 1", "2x − 5", "3x − 1", "3x + 1", "3x − 5", "x + 1", "x + 5", "2x + 1", "6x + 5"]
  },
  {
    id: 60,
    category: "theme2",
    html: "12x<sup>2</sup> + 25x + 12",
    validPairs: [["3x + 4", "4x + 3"]],
    options: ["3x + 3", "4x + 4", "3x − 4", "x + 4", "4x − 4", "4x − 3", "12x + 4", "x + 3", "12x + 3", "4x + 3", "3x − 3", "3x + 4"]
  },
  {
    id: 61,
    category: "theme2",
    html: "3x<sup>2</sup> − 11x + 10",
    validPairs: [["3x − 5", "x − 2"]],
    options: ["x + 2", "x − 2", "3x − 5", "3x − 6", "x − 1", "x − 3", "3x + 5", "3x + 2", "x + 5", "3x − 2", "x − 5", "3x − 4"]
  },
  {
    id: 62,
    category: "theme2",
    html: "5x<sup>2</sup> − 22x + 21",
    validPairs: [["x − 3", "5x − 7"]],
    options: ["5x − 3", "5x − 6", "x − 3", "x + 7", "5x − 7", "x + 3", "x − 4", "5x − 8", "5x + 3", "5x + 7", "x − 7", "x − 2"]
  },
  {
    id: 63,
    category: "theme2",
    html: "6x<sup>2</sup> − 17x + 5",
    validPairs: [["2x − 5", "3x − 1"]],
    options: ["6x − 5", "3x − 5", "6x − 1", "2x − 5", "3x − 1", "2x + 1", "3x + 5", "x − 5", "x − 1", "3x + 1", "2x + 5", "2x − 1"]
  },
  {
    id: 64,
    category: "theme2",
    html: "8x<sup>2</sup> − 14x + 3",
    validPairs: [["2x − 3", "4x − 1"]],
    options: ["8x − 3", "8x − 1", "4x + 1", "x − 3", "4x − 3", "4x + 3", "4x − 1", "2x + 3", "x − 1", "2x − 1", "2x − 3", "2x + 1"]
  },
  {
    id: 65,
    category: "theme2",
    html: "6x<sup>2</sup> − 11x + 4",
    validPairs: [["2x − 1", "3x − 4"]],
    options: ["3x + 1", "3x + 4", "6x − 1", "x − 4", "6x − 4", "x − 1", "2x + 4", "3x − 1", "2x + 1", "3x − 4", "2x − 1", "2x − 4"]
  },
  {
    id: 66,
    category: "theme2",
    html: "15x<sup>2</sup> − 19x + 6",
    validPairs: [["3x − 2", "5x − 3"]],
    options: ["x − 3", "5x − 3", "x − 2", "15x − 3", "3x − 3", "3x + 3", "5x + 3", "5x + 2", "3x − 2", "15x − 2", "3x + 2", "5x − 2"]
  },
  {
    id: 67,
    category: "theme2",
    html: "8x<sup>2</sup> − 26x + 15",
    validPairs: [["4x − 3", "2x − 5"]],
    options: ["4x + 3", "4x − 3", "8x − 5", "4x − 5", "2x + 5", "4x + 5", "x − 5", "2x − 3", "8x − 3", "x − 3", "2x + 3", "2x − 5"]
  },
  {
    id: 68,
    category: "theme2",
    html: "10x<sup>2</sup> − 19x + 6",
    validPairs: [["5x − 2", "2x − 3"]],
    options: ["x − 2", "5x − 2", "2x + 2", "2x − 3", "10x − 2", "10x − 3", "x − 3", "5x + 3", "5x + 2", "2x + 3", "5x − 3", "2x − 2"]
  },
  {
    id: 69,
    category: "theme2",
    html: "6x<sup>2</sup> − 29x + 28",
    validPairs: [["3x − 4", "2x − 7"]],
    options: ["x − 4", "3x + 4", "2x + 7", "x − 7", "6x − 4", "2x + 4", "2x − 7", "6x − 7", "3x − 4", "2x − 4", "3x − 7", "3x + 7"]
  },
  {
    id: 70,
    category: "theme2",
    html: "6x<sup>2</sup> − 23x + 15",
    validPairs: [["6x − 5", "x − 3"]],
    options: ["x − 2", "x − 5", "6x − 4", "6x − 3", "x − 3", "x + 5", "6x − 5", "6x + 3", "x − 4", "x + 3", "6x + 5", "6x − 6"]
  },
  {
    id: 71,
    category: "theme2",
    html: "3x<sup>2</sup> + 5x − 8",
    validPairs: [["x − 1", "3x + 8"]],
    options: ["3x + 7", "x − 8", "3x + 8", "x + 1", "3x + 1", "3x + 9", "3x − 1", "x − 1", "x − 2", "3x − 8", "x + 8", "x"]
  },
  {
    id: 72,
    category: "theme2",
    html: "7x<sup>2</sup> − 11x − 6",
    validPairs: [["7x + 3", "x − 2"]],
    options: ["x − 2", "7x − 2", "x + 2", "7x + 5", "7x + 4", "7x − 3", "x − 4", "x − 3", "7x + 2", "x + 3", "x − 1", "7x + 3"]
  },
  {
    id: 73,
    category: "theme2",
    html: "8x<sup>2</sup> + 18x − 5",
    validPairs: [["4x − 1", "2x + 5"]],
    options: ["2x + 5", "2x + 1", "x − 1", "x + 5", "4x − 1", "8x + 5", "8x − 1", "2x − 1", "4x − 5", "4x + 1", "2x − 5", "4x + 5"]
  },
  {
    id: 74,
    category: "theme2",
    html: "10x<sup>2</sup> − 3x − 7",
    validPairs: [["x − 1", "10x + 7"]],
    options: ["x − 2", "10x + 7", "10x + 8", "10x + 6", "10x + 1", "10x − 1", "x − 1", "10x − 7", "x", "x + 7", "x + 1", "x − 7"]
  },
  {
    id: 75,
    category: "theme2",
    html: "6x<sup>2</sup> − x − 12",
    validPairs: [["2x − 3", "3x + 4"]],
    options: ["2x + 3", "x − 3", "3x + 3", "3x − 3", "2x − 4", "2x + 4", "6x + 4", "x + 4", "6x − 3", "3x − 4", "3x + 4", "2x − 3"]
  },
  {
    id: 76,
    category: "theme2",
    html: "6x<sup>2</sup> + x − 15",
    validPairs: [["3x + 5", "2x − 3"]],
    options: ["3x − 3", "2x − 3", "x − 3", "2x + 3", "6x + 5", "x + 5", "2x + 5", "3x + 5", "2x − 5", "3x − 5", "6x − 3", "3x + 3"]
  },
  {
    id: 77,
    category: "theme2",
    html: "10x<sup>2</sup> + 7x − 12",
    validPairs: [["5x − 4", "2x + 3"]],
    options: ["2x − 4", "5x − 3", "10x − 4", "5x + 3", "2x + 4", "x − 4", "x + 3", "5x + 4", "10x + 3", "5x − 4", "2x − 3", "2x + 3"]
  },
  {
    id: 78,
    category: "theme2",
    html: "12x<sup>2</sup> + x − 6",
    validPairs: [["4x + 3", "3x − 2"]],
    options: ["3x − 2", "3x + 3", "x − 2", "3x + 2", "4x + 3", "12x − 2", "12x + 3", "4x + 2", "4x − 2", "3x − 3", "4x − 3", "x + 3"]
  },
  {
    id: 79,
    category: "theme2",
    html: "12x<sup>2</sup> + 16x − 3",
    validPairs: [["6x − 1", "2x + 3"]],
    options: ["6x − 3", "x − 1", "x + 3", "6x + 3", "12x − 1", "6x + 1", "2x + 3", "12x + 3", "6x − 1", "2x − 1", "2x − 3", "2x + 1"]
  },
  {
    id: 80,
    category: "theme2",
    html: "15x<sup>2</sup> − 14x − 8",
    validPairs: [["5x + 2", "3x − 4"]],
    options: ["x + 2", "3x − 4", "3x + 4", "5x + 2", "3x − 2", "5x − 4", "3x + 2", "5x − 2", "x − 4", "5x + 4", "15x + 2", "15x − 4"]
  },
  {
    id: 81,
    category: "theme2",
    html: "5x<sup>2</sup> − 2x − 7",
    validPairs: [["x + 1", "5x − 7"]],
    options: ["x", "5x − 1", "x − 1", "x + 7", "x + 1", "x + 2", "5x + 1", "5x + 7", "5x − 8", "5x − 7", "5x − 6", "x − 7"]
  },
  {
    id: 82,
    category: "theme2",
    html: "4x<sup>2</sup> − 3x − 10",
    validPairs: [["x − 2", "4x + 5"]],
    options: ["4x + 6", "x − 1", "4x + 4", "4x + 2", "x − 5", "x + 5", "4x + 5", "4x − 2", "x − 3", "x + 2", "4x − 5", "x − 2"]
  },
  {
    id: 83,
    category: "theme2",
    html: "10x<sup>2</sup> + 27x + 14",
    validPairs: [["x + 2", "10x + 7"]],
    options: ["x + 7", "10x − 2", "10x + 6", "x + 2", "10x − 7", "x − 2", "10x + 8", "x + 3", "10x + 7", "10x + 2", "x − 7", "x + 1"]
  },
  {
    id: 84,
    category: "theme2",
    html: "4x<sup>2</sup> − 23x − 35",
    validPairs: [["x − 7", "4x + 5"]],
    options: ["4x + 5", "x − 7", "x − 6", "4x − 5", "4x + 7", "x + 7", "4x − 7", "x − 8", "x − 5", "4x + 6", "x + 5", "4x + 4"]
  },
  {
    id: 85,
    category: "theme2",
    html: "10x<sup>2</sup> + 19x − 15",
    validPairs: [["2x + 5", "5x − 3"]],
    options: ["5x − 3", "x − 3", "2x + 5", "x + 5", "2x − 3", "2x + 3", "10x + 5", "5x + 5", "5x + 3", "5x − 5", "2x − 5", "10x − 3"]
  },
  {
    id: 86,
    category: "theme2",
    html: "9x<sup>2</sup> + 15x − 14",
    validPairs: [["3x − 2", "3x + 7"]],
    options: ["3x + 6", "3x + 7", "3x − 2", "x + 7", "x − 2", "3x + 2", "3x + 8", "9x − 2", "9x + 7", "3x − 7", "3x − 3", "3x − 1"]
  },
  {
    id: 87,
    category: "theme2",
    html: "4x<sup>2</sup> − 13x + 10",
    validPairs: [["x − 2", "4x − 5"]],
    options: ["x + 5", "x − 2", "x − 5", "4x + 5", "4x − 5", "x − 3", "4x − 2", "4x + 2", "4x − 6", "x − 1", "4x − 4", "x + 2"]
  },
  {
    id: 88,
    category: "theme2",
    html: "10x<sup>2</sup> + 9x − 40",
    validPairs: [["2x + 5", "5x − 8"]],
    options: ["5x − 8", "5x + 5", "2x + 5", "2x − 8", "2x − 5", "10x − 8", "10x + 5", "x − 8", "5x − 5", "x + 5", "5x + 8", "2x + 8"]
  },
  {
    id: 89,
    category: "theme2",
    html: "24x<sup>2</sup> − 17x − 20",
    validPairs: [["3x − 4", "8x + 5"]],
    options: ["8x − 4", "8x + 4", "x + 5", "3x − 4", "3x + 4", "x − 4", "24x + 5", "8x − 5", "3x − 5", "24x − 4", "8x + 5", "3x + 5"]
  },
  {
    id: 90,
    category: "theme2",
    html: "10x<sup>2</sup> + 13x − 3",
    validPairs: [["2x + 3", "5x − 1"]],
    options: ["5x + 3", "5x − 1", "x − 1", "2x − 3", "10x + 3", "10x − 1", "x + 3", "2x + 3", "2x − 1", "5x − 3", "2x + 1", "5x + 1"]
  },
  {
    id: 91,
    category: "theme2",
    html: "7x<sup>2</sup> − 17x − 12",
    validPairs: [["x − 3", "7x + 4"]],
    options: ["x − 1", "7x − 3", "7x + 3", "x − 3", "7x + 5", "7x + 2", "x − 4", "x + 3", "7x + 4", "7x − 4", "x − 2", "x + 4"]
  },
  {
    id: 92,
    category: "theme2",
    html: "8x<sup>2</sup> − 29x − 12",
    validPairs: [["x − 4", "8x + 3"]],
    options: ["x − 2", "8x + 4", "x − 3", "x − 4", "8x + 3", "8x + 1", "8x − 4", "8x − 3", "8x + 2", "x + 3", "x + 4", "x − 5"]
  },
  {
    id: 93,
    category: "theme2",
    html: "8x<sup>2</sup> − x − 7",
    validPairs: [["x − 1", "8x + 7"]],
    options: ["x + 7", "x − 1", "x − 7", "x − 2", "8x + 8", "x", "x + 1", "8x + 1", "8x + 7", "8x − 7", "8x + 6", "8x − 1"]
  },
  {
    id: 94,
    category: "theme2",
    html: "2x<sup>2</sup> − 9x + 7",
    validPairs: [["x − 1", "2x − 7"]],
    options: ["2x + 7", "2x − 8", "2x − 6", "x + 7", "x + 1", "2x + 1", "x − 7", "2x − 1", "x − 1", "2x − 7", "x", "x − 2"]
  },
  {
    id: 95,
    category: "theme2",
    html: "7x<sup>2</sup> + 27x + 18",
    validPairs: [["x + 3", "7x + 6"]],
    options: ["7x + 3", "x + 3", "x + 4", "x − 3", "7x − 3", "7x + 5", "7x + 7", "7x + 6", "x + 2", "x − 6", "7x − 6", "x + 6"]
  },
  {
    id: 96,
    category: "theme2",
    html: "2x<sup>2</sup> − 3x + 1",
    validPairs: [["x − 1", "2x − 1"]],
    options: ["2x − 3", "x", "2x", "x + 2", "2x − 2", "x + 1", "2x + 1", "2x − 1", "x − 1", "x + 3", "x − 2", "x + 4"]
  },
  {
    id: 97,
    category: "theme2",
    html: "4x<sup>2</sup> + 21x + 20",
    validPairs: [["x + 4", "4x + 5"]],
    options: ["x + 5", "4x + 6", "x + 3", "x + 4", "4x − 4", "4x − 5", "4x + 3", "x − 5", "4x + 5", "x − 4", "x + 6", "4x + 4"]
  },
  {
    id: 98,
    category: "theme2",
    html: "20x<sup>2</sup> − 17x − 10",
    validPairs: [["4x − 5", "5x + 2"]],
    options: ["5x + 2", "5x − 2", "4x + 2", "x + 2", "5x − 5", "x − 5", "20x − 5", "20x + 2", "4x − 2", "4x − 5", "5x + 5", "4x + 5"]
  },
  {
    id: 99,
    category: "theme2",
    html: "14x<sup>2</sup> − 19x − 40",
    validPairs: [["2x − 5", "7x + 8"]],
    options: ["2x − 5", "7x − 8", "14x + 8", "7x − 5", "x + 8", "x − 5", "2x − 8", "7x + 5", "7x + 8", "2x + 8", "2x + 5", "14x − 5"]
  },
  {
    id: 100,
    category: "theme2",
    html: "20x<sup>2</sup> + 12x + 1",
    validPairs: [["2x + 1", "10x + 1"]],
    options: ["2x + 1", "2x", "x + 1", "2x + 3", "10x + 1", "10x − 2", "2x − 1", "10x + 2", "2x + 2", "10x", "20x + 1", "10x − 1"]
  },
  {
    id: 101,
    category: "theme3",
    html: "−x<sup>2</sup> + x + 30",
    validPairs: [["−x − 5", "x − 6"], ["x + 5", "−x + 6"]],
    options: ["−x + 1", "x − 7", "x + 6", "−x + 5", "x + 1", "−x − 4", "−x + 6", "x − 6", "−x − 5", "−x − 6", "x + 5", "x − 5"]
  },
  {
    id: 102,
    category: "theme3",
    html: "−6x<sup>2</sup> + 13x + 5",
    validPairs: [["−3x − 1", "2x − 5"], ["3x + 1", "−2x + 5"]],
    options: ["2x − 5", "−2x + 5", "2x + 1", "−3x + 1", "−2x − 1", "3x − 1", "−2x − 5", "3x − 5", "2x + 5", "3x + 1", "−3x + 5", "−3x − 1"]
  },
  {
    id: 103,
    category: "theme3",
    html: "−x<sup>2</sup> + 10x − 9",
    validPairs: [["−x + 1", "x − 9"], ["x − 1", "−x + 9"]],
    options: ["−x − 9", "−x + 9", "x − 9", "−x − 1", "x − 10", "x + 9", "x + 1", "x", "−x + 8", "−x + 2", "−x + 1", "x − 1"]
  },
  {
    id: 104,
    category: "theme3",
    html: "−10x<sup>2</sup> + 41x − 21",
    validPairs: [["−2x + 7", "5x − 3"], ["2x − 7", "−5x + 3"]],
    options: ["−5x + 7", "−2x − 7", "5x + 3", "2x − 3", "5x − 7", "−2x + 7", "−5x + 3", "2x + 7", "−2x + 3", "5x − 3", "−5x − 3", "2x − 7"]
  },
  {
    id: 105,
    category: "theme3",
    html: "−15x<sup>2</sup> − 2x + 8",
    validPairs: [["−3x + 2", "5x + 4"], ["3x − 2", "−5x − 4"]],
    options: ["3x + 2", "3x − 2", "3x + 4", "5x − 2", "−5x + 4", "−3x − 2", "−5x + 2", "5x − 4", "−5x − 4", "5x + 4", "−3x − 4", "−3x + 2"]
  },
  {
    id: 106,
    category: "theme3",
    html: "−18x<sup>2</sup> + 21x − 5",
    validPairs: [["−6x + 5", "3x − 1"], ["6x − 5", "−3x + 1"]],
    options: ["3x − 5", "−3x + 5", "3x − 1", "−6x − 5", "6x − 1", "−6x + 5", "6x − 5", "−3x + 1", "3x + 1", "6x + 5", "−3x − 1", "−6x + 1"]
  },
  {
    id: 107,
    category: "theme3",
    html: "−x<sup>2</sup> − 10x − 21",
    validPairs: [["−x − 3", "x + 7"], ["x + 3", "−x − 7"]],
    options: ["−x + 3", "x + 4", "x + 7", "x − 3", "−x + 7", "−x − 3", "−x − 8", "x + 6", "−x − 7", "−x − 2", "x − 7", "x + 3"]
  },
  {
    id: 108,
    category: "theme3",
    html: "−6x<sup>2</sup> − 17x − 12",
    validPairs: [["−2x − 3", "3x + 4"], ["2x + 3", "−3x − 4"]],
    options: ["3x + 3", "2x − 3", "2x + 3", "−3x − 3", "3x − 4", "−2x − 4", "2x + 4", "−2x − 3", "3x + 4", "−2x + 3", "−3x − 4", "−3x + 4"]
  },
  {
    id: 109,
    category: "theme3",
    html: "−x<sup>2</sup> + 6x + 16",
    validPairs: [["−x − 2", "x − 8"], ["x + 2", "−x + 8"]],
    options: ["x + 8", "x − 9", "−x − 8", "x + 3", "−x − 2", "−x − 1", "−x + 2", "−x + 7", "x − 8", "−x + 8", "x − 2", "x + 2"]
  },
  {
    id: 110,
    category: "theme3",
    html: "−6x<sup>2</sup> + 7x + 5",
    validPairs: [["−2x − 1", "3x − 5"], ["2x + 1", "−3x + 5"]],
    options: ["−3x + 5", "3x + 5", "2x + 1", "−2x − 1", "−3x − 5", "2x − 1", "2x − 5", "3x − 5", "−2x + 1", "−3x − 1", "3x + 1", "−2x + 5"]
  },
  {
    id: 111,
    category: "theme3",
    html: "−8x<sup>2</sup> + 2x + 3",
    validPairs: [["−4x + 3", "2x + 1"], ["4x − 3", "−2x − 1"]],
    options: ["2x + 1", "−4x − 1", "−2x + 3", "4x + 1", "4x + 3", "−4x − 3", "4x − 3", "−2x + 1", "2x − 1", "−2x − 1", "−4x + 3", "2x − 3"]
  },
  {
    id: 112,
    category: "theme3",
    html: "−x<sup>2</sup> + 10x − 24",
    validPairs: [["−x + 4", "x − 6"], ["x − 4", "−x + 6"]],
    options: ["−x + 6", "x − 3", "x − 4", "x + 1", "−x + 5", "x + 6", "−x − 4", "−x + 4", "x − 7", "−x − 6", "x − 6", "x + 4"]
  },
  {
    id: 113,
    category: "theme3",
    html: "−12x<sup>2</sup> + x + 6",
    validPairs: [["−3x − 2", "4x − 3"], ["3x + 2", "−4x + 3"]],
    options: ["−3x − 2", "−3x + 2", "3x − 3", "4x + 2", "−3x + 3", "−4x + 3", "4x + 3", "3x + 2", "3x − 2", "−4x − 2", "4x − 3", "−4x − 3"]
  },
  {
    id: 114,
    category: "theme3",
    html: "−10x<sup>2</sup> − 13x + 3",
    validPairs: [["−5x + 1", "2x + 3"], ["5x − 1", "−2x − 3"]],
    options: ["5x + 3", "−2x + 3", "2x − 1", "5x − 1", "−5x − 1", "−2x − 3", "−5x + 1", "5x + 1", "−5x − 3", "2x − 3", "−2x + 1", "2x + 3"]
  },
  {
    id: 115,
    category: "theme3",
    html: "−6x<sup>2</sup> + 19x − 10",
    validPairs: [["−2x + 5", "3x − 2"], ["2x − 5", "−3x + 2"]],
    options: ["3x + 2", "−2x + 2", "3x − 5", "2x − 5", "2x − 2", "3x − 2", "−2x + 5", "2x + 5", "−3x − 2", "−3x + 5", "−3x + 2", "−2x − 5"]
  },
  {
    id: 116,
    category: "theme3",
    html: "−3x<sup>2</sup> + 2x + 5",
    validPairs: [["−x − 1", "3x − 5"], ["x + 1", "−3x + 5"]],
    options: ["−x + 5", "−3x + 5", "x − 1", "3x − 5", "−x − 1", "x + 1", "−3x − 5", "3x + 5", "x − 5", "3x + 1", "−x + 1", "−3x − 1"]
  },
  {
    id: 117,
    category: "theme3",
    html: "−20x<sup>2</sup> − 37x − 15",
    validPairs: [["−4x − 5", "5x + 3"], ["4x + 5", "−5x − 3"]],
    options: ["−4x − 5", "−5x − 5", "−5x + 3", "5x + 5", "−4x + 5", "4x − 5", "4x + 3", "5x − 3", "−5x − 3", "4x + 5", "5x + 3", "−4x − 3"]
  },
  {
    id: 118,
    category: "theme3",
    html: "−6x<sup>2</sup> − x + 15",
    validPairs: [["−2x + 3", "3x + 5"], ["2x − 3", "−3x − 5"]],
    options: ["−3x + 3", "−3x + 5", "2x + 5", "−2x − 5", "2x + 3", "−2x − 3", "−2x + 3", "2x − 3", "3x + 5", "3x − 3", "−3x − 5", "3x − 5"]
  },
  {
    id: 119,
    category: "theme3",
    html: "−x<sup>2</sup> − 13x − 42",
    validPairs: [["−x − 6", "x + 7"], ["x + 6", "−x − 7"]],
    options: ["−x + 1", "−x − 8", "x + 7", "x + 1", "−x − 7", "x + 6", "x − 7", "−x − 6", "−x + 7", "−x − 5", "x − 6", "−x + 6"]
  },
  {
    id: 120,
    category: "theme3",
    html: "−10x<sup>2</sup> + x + 24",
    validPairs: [["−2x − 3", "5x − 8"], ["2x + 3", "−5x + 8"]],
    options: ["5x + 3", "−2x + 8", "2x + 3", "2x − 8", "−2x + 3", "5x − 8", "−5x − 3", "2x − 3", "−5x + 8", "−5x − 8", "5x + 8", "−2x − 3"]
  },
  {
    id: 121,
    category: "theme3",
    html: "−x<sup>2</sup> + x + 12",
    validPairs: [["−x + 4", "x + 3"], ["x − 4", "−x − 3"]],
    options: ["−x + 1", "x + 3", "x + 4", "x + 2", "−x − 3", "x + 1", "−x + 3", "−x + 5", "x − 4", "−x + 4", "−x − 4", "x − 3"]
  },
  {
    id: 122,
    category: "theme3",
    html: "−20x<sup>2</sup> − x + 30",
    validPairs: [["−4x − 5", "5x − 6"], ["4x + 5", "−5x + 6"]],
    options: ["−4x + 5", "−5x + 6", "5x + 5", "4x + 5", "−4x − 5", "4x − 5", "5x + 6", "−5x − 6", "−5x − 5", "4x − 6", "−4x + 6", "5x − 6"]
  },
  {
    id: 123,
    category: "theme3",
    html: "−20x<sup>2</sup> − 31x − 12",
    validPairs: [["−4x − 3", "5x + 4"], ["4x + 3", "−5x − 4"]],
    options: ["5x + 4", "−4x − 3", "4x + 4", "−4x + 3", "−5x + 4", "4x + 3", "−5x − 4", "4x − 3", "−5x − 3", "−4x − 4", "5x − 4", "5x + 3"]
  },
  {
    id: 124,
    category: "theme3",
    html: "−18x<sup>2</sup> − 51x − 8",
    validPairs: [["−3x − 8", "6x + 1"], ["3x + 8", "−6x − 1"]],
    options: ["6x − 1", "−6x − 8", "−6x + 1", "6x + 8", "−3x − 8", "3x + 8", "3x − 8", "−3x − 1", "−3x + 8", "3x + 1", "6x + 1", "−6x − 1"]
  },
  {
    id: 125,
    category: "theme3",
    html: "−5x<sup>2</sup> − 42x − 16",
    validPairs: [["−x − 8", "5x + 2"], ["x + 8", "−5x − 2"]],
    options: ["−x + 8", "−5x + 2", "5x + 8", "−x − 8", "−x − 2", "5x + 2", "x + 2", "x − 8", "5x − 2", "−5x − 8", "x + 8", "−5x − 2"]
  },
  {
    id: 126,
    category: "theme3",
    html: "2x<sup>2</sup> − 16x + 24",
    validPairs: [["x − 2", "2x − 12"], ["2x − 4", "x − 6"]],
    options: ["x − 2", "2x − 2", "x + 2", "2x + 12", "2x + 4", "x + 6", "x − 4", "2x − 6", "2x − 12", "x − 12", "x − 6", "2x − 4"]
  },
  {
    id: 127,
    category: "theme3",
    html: "3x<sup>2</sup> + 15x − 42",
    validPairs: [["x − 2", "3x + 21"], ["3x − 6", "x + 7"]],
    options: ["x − 7", "x − 6", "x + 7", "3x + 6", "3x + 7", "x + 2", "x + 21", "3x − 2", "x − 2", "3x + 21", "3x − 6", "3x − 21"]
  },
  {
    id: 128,
    category: "theme3",
    html: "5x<sup>2</sup> − 20x − 105",
    validPairs: [["x + 3", "5x − 35"], ["5x + 15", "x − 7"]],
    options: ["5x + 35", "5x − 15", "5x − 7", "x − 35", "x + 7", "x − 3", "x + 15", "x − 7", "5x + 3", "5x − 35", "5x + 15", "x + 3"]
  },
  {
    id: 129,
    category: "theme3",
    html: "18x<sup>2</sup> − 6x − 40",
    validPairs: [["3x + 4", "6x − 10"], ["6x + 8", "3x − 5"]],
    options: ["3x + 8", "3x + 5", "6x + 10", "6x − 10", "6x + 4", "6x − 5", "3x − 5", "6x + 8", "3x − 10", "6x − 8", "3x − 4", "3x + 4"]
  },
  {
    id: 130,
    category: "theme3",
    html: "20x<sup>2</sup> + 40x + 15",
    validPairs: [["2x + 3", "10x + 5"], ["10x + 15", "2x + 1"]],
    options: ["10x + 1", "2x + 1", "2x − 1", "10x + 3", "2x + 5", "10x − 15", "2x + 15", "2x − 3", "10x − 5", "10x + 15", "2x + 3", "10x + 5"]
  },
  {
    id: 131,
    category: "theme3",
    html: "24x<sup>2</sup> − 44x + 12",
    validPairs: [["2x − 3", "12x − 4"], ["4x − 6", "6x − 2"], ["8x − 12", "3x − 1"]],
    options: ["3x − 4", "2x − 3", "3x − 1", "8x − 12", "12x + 4", "4x − 6", "8x − 3", "12x − 4", "2x + 3", "3x + 1", "6x − 2", "8x + 12"]
  },
  {
    id: 132,
    category: "theme3",
    html: "48x<sup>2</sup> + 4x − 30",
    validPairs: [["4x − 3", "12x + 10"], ["8x − 6", "6x + 5"]],
    options: ["6x − 5", "4x − 6", "6x + 5", "12x − 10", "8x + 6", "6x + 10", "8x − 3", "8x − 6", "4x − 3", "4x + 3", "12x + 5", "12x + 10"]
  },
  {
    id: 133,
    category: "theme3",
    html: "18x<sup>2</sup> − 33x + 9",
    validPairs: [["3x − 1", "6x − 9"], ["9x − 3", "2x − 3"]],
    options: ["9x − 1", "3x + 1", "2x − 3", "9x + 3", "3x − 3", "6x − 3", "9x − 3", "2x + 3", "6x − 9", "6x + 9", "2x − 9", "3x − 1"]
  },
  {
    id: 134,
    category: "theme3",
    html: "2x<sup>2</sup> + 16x + 30",
    validPairs: [["x + 3", "2x + 10"], ["2x + 6", "x + 5"]],
    options: ["2x + 10", "2x − 10", "2x + 5", "x + 10", "2x + 3", "2x + 6", "x − 3", "x − 5", "x + 3", "x + 5", "x + 6", "2x − 6"]
  },
  {
    id: 135,
    category: "theme3",
    html: "3x<sup>2</sup> − 6x − 24",
    validPairs: [["x − 4", "3x + 6"], ["3x − 12", "x + 2"]],
    options: ["3x − 6", "3x + 6", "3x − 4", "x − 2", "x + 4", "3x − 12", "x − 12", "3x + 2", "3x + 12", "x − 4", "x + 6", "x + 2"]
  },
  {
    id: 136,
    category: "theme3",
    html: "4x<sup>2</sup> − 12x − 40",
    validPairs: [["x + 2", "4x − 20"], ["2x + 4", "2x − 10"], ["4x + 8", "x − 5"]],
    options: ["x + 2", "4x − 8", "2x + 4", "4x + 8", "x − 20", "4x − 20", "x − 2", "x + 5", "4x + 2", "4x + 20", "x − 5", "2x − 10"]
  },
  {
    id: 137,
    category: "theme3",
    html: "6x<sup>2</sup> + 18x − 24",
    validPairs: [["x − 1", "6x + 24"], ["2x − 2", "3x + 12"], ["3x − 3", "2x + 8"], ["6x − 6", "x + 4"]],
    options: ["6x − 24", "2x + 8", "2x − 2", "x − 4", "6x + 24", "6x − 6", "3x + 12", "x + 4", "x + 1", "x − 1", "3x − 3", "6x + 6"]
  },
  {
    id: 138,
    category: "theme3",
    html: "12x<sup>2</sup> − 2x − 4",
    validPairs: [["2x + 1", "6x − 4"], ["4x + 2", "3x − 2"]],
    options: ["6x − 4", "2x − 1", "2x + 1", "4x + 1", "6x + 4", "3x − 2", "3x + 2", "4x − 2", "3x − 4", "4x + 2", "6x − 2", "2x + 2"]
  },
  {
    id: 139,
    category: "theme3",
    html: "30x<sup>2</sup> − 3x − 6",
    validPairs: [["2x − 1", "15x + 6"], ["6x − 3", "5x + 2"]],
    options: ["2x − 1", "15x − 6", "5x + 6", "5x + 2", "5x − 2", "2x + 1", "15x + 6", "6x − 1", "2x − 3", "15x + 2", "6x − 3", "6x + 3"]
  },
  {
    id: 140,
    category: "theme3",
    html: "24x<sup>2</sup> − 4x − 8",
    validPairs: [["3x − 2", "8x + 4"], ["6x − 4", "4x + 2"], ["12x − 8", "2x + 1"]],
    options: ["4x + 2", "2x + 4", "12x − 8", "8x − 4", "3x + 2", "12x − 2", "2x − 1", "2x + 1", "3x − 2", "12x + 8", "8x + 4", "6x − 4"]
  },
  {
    id: 141,
    category: "theme3",
    html: "24x<sup>2</sup> − 72x − 42",
    validPairs: [["2x − 7", "12x + 6"], ["4x − 14", "6x + 3"], ["6x − 21", "4x + 2"], ["12x − 42", "2x + 1"]],
    options: ["12x − 42", "4x − 14", "4x + 2", "2x − 7", "6x − 21", "2x + 7", "2x + 1", "2x − 1", "12x + 42", "12x − 6", "6x + 3", "12x + 6"]
  },
  {
    id: 142,
    category: "theme3",
    html: "40x<sup>2</sup> − 30x + 5",
    validPairs: [["2x − 1", "20x − 5"], ["10x − 5", "4x − 1"]],
    options: ["4x + 1", "2x − 1", "4x − 1", "10x − 1", "20x − 1", "10x − 5", "2x + 1", "10x + 5", "4x − 5", "20x − 5", "20x + 5", "2x − 5"]
  },
  {
    id: 143,
    category: "theme3",
    html: "30x<sup>2</sup> + 14x − 60",
    validPairs: [["3x + 5", "10x − 12"], ["6x + 10", "5x − 6"]],
    options: ["3x + 5", "5x + 6", "6x + 5", "10x − 6", "10x − 12", "5x − 12", "6x − 10", "6x + 10", "5x − 6", "3x − 5", "10x + 12", "3x + 10"]
  },
  {
    id: 144,
    category: "theme3",
    html: "30x<sup>2</sup> + 35x − 245",
    validPairs: [["2x + 7", "15x − 35"], ["10x + 35", "3x − 7"]],
    options: ["2x + 7", "10x + 35", "3x − 7", "10x − 35", "3x + 7", "15x + 35", "15x − 7", "2x + 35", "10x + 7", "3x − 35", "2x − 7", "15x − 35"]
  },
  {
    id: 145,
    category: "theme3",
    html: "8x<sup>2</sup> + 36x − 72",
    validPairs: [["x + 6", "8x − 12"], ["2x + 12", "4x − 6"], ["4x + 24", "2x − 3"]],
    options: ["8x + 12", "4x + 24", "x + 6", "4x − 6", "8x − 12", "x − 6", "4x + 6", "4x − 24", "2x − 12", "2x + 12", "2x − 3", "2x + 3"]
  },
  {
    id: 146,
    category: "theme3",
    html: "30x<sup>2</sup> − 168x − 294",
    validPairs: [["x − 7", "30x + 42"], ["2x − 14", "15x + 21"], ["3x − 21", "10x + 14"], ["6x − 42", "5x + 7"]],
    options: ["x − 7", "15x + 21", "3x − 21", "6x − 42", "30x + 42", "10x + 14", "2x − 14", "5x − 7", "30x − 42", "x + 7", "6x + 42", "5x + 7"]
  },
  {
    id: 147,
    category: "theme3",
    html: "25x<sup>2</sup> − 45x + 20",
    validPairs: [["x − 1", "25x − 20"], ["5x − 5", "5x − 4"]],
    options: ["5x − 5", "x − 5", "5x − 1", "25x − 20", "x + 1", "x − 1", "5x − 4", "5x + 5", "25x − 4", "5x − 20", "5x + 4", "25x + 20"]
  },
  {
    id: 148,
    category: "theme3",
    html: "48x<sup>2</sup> − 228x + 210",
    validPairs: [["2x − 7", "24x − 30"], ["4x − 14", "12x − 15"], ["6x − 21", "8x − 10"], ["12x − 42", "4x − 5"]],
    options: ["6x − 21", "12x − 42", "24x − 30", "4x − 14", "12x + 42", "4x − 5", "2x + 7", "24x + 30", "12x − 15", "2x − 7", "4x + 5", "8x − 10"]
  },
  {
    id: 149,
    category: "theme3",
    html: "6x<sup>2</sup> − 14x + 4",
    validPairs: [["x − 2", "6x − 2"], ["2x − 4", "3x − 1"]],
    options: ["2x − 4", "x − 4", "2x − 2", "3x − 1", "x + 2", "3x + 1", "x − 2", "6x − 2", "6x + 2", "2x + 4", "6x − 1", "3x − 2"]
  },
  {
    id: 150,
    category: "theme3",
    html: "45x<sup>2</sup> − 180x + 175",
    validPairs: [["3x − 7", "15x − 25"], ["15x − 35", "3x − 5"]],
    options: ["3x − 35", "3x − 5", "15x + 35", "3x + 7", "3x − 25", "15x − 5", "3x + 5", "15x − 35", "15x − 7", "15x + 25", "3x − 7", "15x − 25"]
  }
];
