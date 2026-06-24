import { get, post } from '@/utils/request'

/** 示例 - 获取列表 */
export function getExampleList(params?: { page?: number, pageSize?: number }) {
  return get<any[]>('/api/example/list', params)
}

/** 示例 - 获取详情 */
export function getExampleDetail(id: number) {
  return get<any>(`/api/example/detail/${id}`)
}

/** 示例 - 创建 */
export function createExample(data: { title: string, content: string }) {
  return post<any>('/api/example/create', data)
}
