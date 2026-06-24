/**
 * 全局环境变量访问
 */
export const env = {
  /** 应用标题 */
  get title() {
    return import.meta.env.VITE_APP_TITLE
  },
  /** 当前环境 */
  get env() {
    return import.meta.env.VITE_APP_ENV
  },
  /** 是否开发环境 */
  get isDev() {
    return import.meta.env.VITE_APP_ENV === 'development'
  },
  /** 是否生产环境 */
  get isProd() {
    return import.meta.env.VITE_APP_ENV === 'production'
  },
  /** API 基础地址 */
  get baseApi() {
    return import.meta.env.VITE_APP_BASE_API
  },
  /** WebSocket 基础地址 */
  get baseWs() {
    return import.meta.env.VITE_APP_BASE_WS
  },
}
