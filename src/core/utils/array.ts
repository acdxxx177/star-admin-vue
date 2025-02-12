/**
 * 把数组根据某个字段进行分组
 * @param array 数组
 * @param field 字段名称
 */
export function arrayGroupBy<T, K extends keyof T>(
  array: T[],
  field: K,
): ({ [P in K]: T[K] } & { children: Omit<T, K>[] })[] {
  return array.reduce(
    (result, item) => {
      // 从item中分离出分组字段和剩余属性
      const { [field]: key, ...rest } = item

      // 查找现有分组
      const existingGroup = result.find((group) => group[field] === key)

      if (existingGroup) {
        // 如果分组已存在，将剩余属性添加到children
        existingGroup.children.push(rest as Omit<T, K>)
      } else {
        // 创建新分组，使用动态字段名
        result.push({
          [field]: key,
          children: [rest as Omit<T, K>],
        } as { [P in K]: T[K] } & { children: Omit<T, K>[] })
      }

      return result
    },
    [] as ({ [P in K]: T[K] } & { children: Omit<T, K>[] })[],
  )
}
