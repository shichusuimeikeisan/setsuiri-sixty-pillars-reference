# Setsuiri & Sixty Pillars Reference (四柱推命 節入り・六十干支リファレンス)

Open-source astronomical and calendrical reference for Japanese **Shichusuimei (四柱推命)** Four Pillars calculations: exact solar-longitude boundaries (**節入り / Setsuiri**), the **Sexagenary Cycle (六十干支)**, **Ten Gods (通変星)** polarity matrix, and **Twelve Life Stages (十二運星)**.

- Interactive calculator: [四柱推命 精密命式計算ツール (shichusuimeikeisan.com)](https://shichusuimeikeisan.com/)
- Full solar-term ingress table: [節入り日時一覧表 (Setsuiri Table)](https://shichusuimeikeisan.com/setsuiri-ichiran)
- Ten Gods lookup matrix: [通変星早見表 (Tsuhensei Reference)](https://shichusuimeikeisan.com/tsuhensei-hayamihyo)

## 1. Solar Longitude Month Boundaries (節入り)

Unlike Gregorian calendar months, each Shichusuimei Month Pillar transitions at exact **15° / 30° apparent solar ecliptic longitude** increments:

| Month Branch (月支) | Solar Term (節気) | Ecliptic Longitude | Typical Date (JST) |
| --- | --- | ---: | --- |
| 寅 (Tora) | 立春 (Risshun) | 315° | Feb 3–5 |
| 卯 (U) | 啓蟄 (Keichitsu) | 345° | Mar 5–6 |
| 辰 (Tatsu) | 清明 (Seimei) | 15° | Apr 4–5 |
| 巳 (Mi) | 立夏 (Rikka) | 45° | May 5–6 |
| 午 (Uma) | 芒種 (Boshu) | 75° | Jun 5–6 |
| 未 (Hitsuji) | 小暑 (Shosho) | 105° | Jul 6–7 |
| 申 (Saru) | 立秋 (Risshu) | 135° | Aug 7–8 |
| 酉 (Tori) | 白露 (Hakuro) | 165° | Sep 7–8 |
| 戌 (Inu) | 寒露 (Kanro) | 195° | Oct 8–9 |
| 亥 (I) | 立冬 (Ritto) | 225° | Nov 7–8 |
| 子 (Ne) | 大雪 (Taisetsu) | 255° | Dec 6–7 |
| 丑 (Ushi) | 小寒 (Shokan) | 285° | Jan 5–6 |

## 2. Included Reference Script (`sexagenary.mjs`)

Run locally with Node.js 18+ to map any Gregorian date to its Julian Day Number (JDN) and Sexagenary Day Pillar index:

```bash
node sexagenary.mjs 1990-05-15
```

## 3. Documentation Site

Static HTML reference published via GitHub Pages: `https://shichusuimeikeisan.github.io/setsuiri-sixty-pillars-reference/`
