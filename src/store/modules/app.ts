import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  /** 全局加载状态 */
  const loading = ref(false)
  /** 网络状态 */
  const networkType = ref<string>('unknown')

  function setLoading(val: boolean) {
    loading.value = val
    if (val) {
      uni.showLoading({ title: '加载中...', mask: true })
    }
    else {
      uni.hideLoading()
    }
  }

  function checkNetwork() {
    uni.getNetworkType({
      success: (res) => {
        networkType.value = res.networkType
      },
    })
  }

  return {
    loading,
    networkType,
    setLoading,
    checkNetwork,
  }
})
