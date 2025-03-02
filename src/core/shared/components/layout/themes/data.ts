// 颜色值
export const colorsValues = {
  zinc: 'rgb(63,63,70)',
  rose: 'rgb(190,18,60)',
  blue: 'rgb(29,78,216)',
  green: 'rgb(21,128,61)',
  orange: 'rgb(194,65,12)',
  red: 'rgb(185,28,28)',
  slate: 'rgb(51,65,85)',
  stone: 'rgb(68,64,60)',
  gray: 'rgb(55,65,81)',
  neutral: 'rgb(64,64,64)',
  yellow: 'rgb(161,98,7)',
  violet: 'rgb(109,40,217)',
}

// 所有颜色列表
export const allColors: Color[] = [
  'zinc',
  'rose',
  'blue',
  'green',
  'orange',
  'red',
  'slate',
  'stone',
  'gray',
  'neutral',
  'yellow',
  'violet',
]

// 颜色类型
export type Color =
  | 'zinc'
  | 'slate'
  | 'stone'
  | 'gray'
  | 'neutral'
  | 'red'
  | 'rose'
  | 'orange'
  | 'green'
  | 'blue'
  | 'yellow'
  | 'violet'

// 圆角列表
export const RADII = [0, 0.25, 0.5, 0.75, 1]
