#!/usr/bin/env node
const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

export function toJdn(year, month, day) {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

export function dayPillar(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const jdn = toJdn(y, m, d);
  const idx = ((jdn + 49) % 60 + 60) % 60;
  return {
    isoDate,
    jdn,
    cycleIndex: idx + 1,
    stem: STEMS[idx % 10],
    branch: BRANCHES[idx % 12],
    pillar: STEMS[idx % 10] + BRANCHES[idx % 12],
  };
}

if (process.argv[2]) {
  console.log(JSON.stringify(dayPillar(process.argv[2]), null, 2));
}
