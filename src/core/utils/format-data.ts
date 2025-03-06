import { useDateFormat } from '@vueuse/core'

export function useFormatData() {
  const formatData = (cellValue: string | number | Date) => {
    return useDateFormat(cellValue, 'YYYY-MM-DD HH:mm:ss', { locales: 'zh-CN' }).value
  }
  return formatData
}
