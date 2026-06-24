/**
 * 统一请求封装
 * 基于 uni.request，支持拦截器、token 自动注入、统一错误处理
 */

import { env } from './env'

/** 请求配置 */
interface RequestOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  data?: Record<string, any>
  header?: Record<string, string>
  /** 是否显示错误提示 */
  showError?: boolean
  /** 自定义错误处理 */
  errorHandler?: (err: RequestOptionsError) => void | Promise<void>
}

/** 后端响应结构 */
interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
}

/** 请求错误 */
interface RequestOptionsError {
  statusCode: number
  message: string
  data: any
}

/** 请求拦截器类型 */
type RequestInterceptor = (config: RequestOptions) => RequestOptions | Promise<RequestOptions>
/** 响应拦截器类型 */
type ResponseInterceptor<T = any> = (response: ApiResponse<T>) => ApiResponse<T> | Promise<ApiResponse<T>>

/** 请求拦截器列表 */
const requestInterceptors: RequestInterceptor[] = []
/** 响应拦截器列表 */
const responseInterceptors: ResponseInterceptor[] = []

/**
 * 添加请求拦截器
 */
export function addRequestInterceptor(interceptor: RequestInterceptor) {
  requestInterceptors.push(interceptor)
}

/**
 * 添加响应拦截器
 */
export function addResponseInterceptor<T = any>(interceptor: ResponseInterceptor<T>) {
  responseInterceptors.push(interceptor as ResponseInterceptor)
}

// ── 默认拦截器 ──────────────────────────────────────────

// 自动注入 token
addRequestInterceptor((config) => {
  const token = uni.getStorageSync('token')
  if (token) {
    config.header = {
      ...config.header,
      Authorization: `Bearer ${token}`,
    }
  }
  return config
})

// 统一响应处理
addResponseInterceptor((response) => {
  if (response.code !== 0) {
    const err = new Error(response.message || '请求失败') as any
    err.code = response.code
    throw err
  }
  return response
})

/**
 * 核心请求函数
 */
async function request<T = any>(options: RequestOptions): Promise<T> {
  const { url, method = 'GET', data, header = {}, showError = true, errorHandler } = options

  const fullUrl = url.startsWith('http') ? url : `${env.baseApi}${url}`

  // 执行请求拦截器链
  let config: RequestOptions = {
    url: fullUrl,
    method,
    data,
    header: {
      'Content-Type': 'application/json',
      ...header,
    },
    showError,
    errorHandler,
  }

  for (const interceptor of requestInterceptors) {
    config = await interceptor(config)
  }

  return new Promise((resolve, reject) => {
    uni.request({
      url: config.url,
      method: config.method as any,
      data: config.data,
      header: config.header,
      success: async (res) => {
        try {
          // HTTP 状态码检查
          if (res.statusCode >= 200 && res.statusCode < 300) {
            const apiRes = res.data as ApiResponse<T>

            // 执行响应拦截器链
            let processedRes = apiRes
            for (const interceptor of responseInterceptors) {
              processedRes = await interceptor(processedRes)
            }

            resolve(processedRes.data)
          }
          else if (res.statusCode === 401) {
            // token 过期，清除登录状态并跳转
            uni.removeStorageSync('token')
            uni.removeStorageSync('userInfo')
            uni.showToast({ title: '登录已过期，请重新登录', icon: 'none' })
            setTimeout(() => {
              uni.reLaunch({ url: '/pages/index/index' })
            }, 1500)
            reject({ statusCode: res.statusCode, message: '未授权', data: res.data })
          }
          else {
            const err: RequestOptionsError = {
              statusCode: res.statusCode,
              message: `请求失败 (${res.statusCode})`,
              data: res.data,
            }
            if (errorHandler) {
              errorHandler(err)
            }
            else if (showError) {
              uni.showToast({ title: err.message, icon: 'none' })
            }
            reject(err)
          }
        }
        catch (error) {
          reject(error)
        }
      },
      fail: (err) => {
        const error: RequestOptionsError = {
          statusCode: -1,
          message: err.errMsg || '网络异常',
          data: null,
        }
        if (errorHandler) {
          errorHandler(error)
        }
        else if (showError) {
          uni.showToast({ title: error.message, icon: 'none' })
        }
        reject(error)
      },
    })
  })
}

/** GET 请求 */
export function get<T = any>(url: string, data?: Record<string, any>, options?: Partial<RequestOptions>) {
  return request<T>({ url, method: 'GET', data, ...options })
}

/** POST 请求 */
export function post<T = any>(url: string, data?: Record<string, any>, options?: Partial<RequestOptions>) {
  return request<T>({ url, method: 'POST', data, ...options })
}

/** PUT 请求 */
export function put<T = any>(url: string, data?: Record<string, any>, options?: Partial<RequestOptions>) {
  return request<T>({ url, method: 'PUT', data, ...options })
}

/** DELETE 请求 */
export function del<T = any>(url: string, data?: Record<string, any>, options?: Partial<RequestOptions>) {
  return request<T>({ url, method: 'DELETE', data, ...options })
}

export default request
