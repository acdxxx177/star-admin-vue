import { type VxeColumnPropTypes } from 'vxe-table';
import { useDateFormat } from '@vueuse/core';

export function useFormatData<T>() {
  const formatData: VxeColumnPropTypes.Formatter<T> = ({ cellValue }) => {
    return useDateFormat(cellValue, 'YYYY-MM-DD HH:mm:ss', { locales: 'zh-CN' }).value;
  };
  return formatData;
}
