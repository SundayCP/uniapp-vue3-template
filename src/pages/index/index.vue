<script setup lang="ts">
import { env } from '@/utils'

const features = [
  { icon: 'i-carbon-network-3', title: '请求封装', desc: '统一拦截、token注入、错误处理', color: 'text-blue-500', bg: 'bg-blue-50' },
  { icon: 'i-carbon-ibm-dynamic-route-server', title: '路由工具', desc: '跳转封装、登录守卫、白名单', color: 'text-green-500', bg: 'bg-green-50' },
  { icon: 'i-carbon-color-palette', title: 'UnoCSS', desc: '原子化CSS、预设、快捷样式', color: 'text-purple-500', bg: 'bg-purple-50' },
  { icon: 'i-carbon-data-base', title: 'Pinia 状态管理', desc: '轻量 store、组合式 API', color: 'text-orange-500', bg: 'bg-orange-50' },
  { icon: 'i-carbon-settings', title: '环境配置', desc: '多环境变量、自动切换', color: 'text-cyan-500', bg: 'bg-cyan-50' },
  { icon: 'i-carbon-template', title: 'TypeScript', desc: '完整类型声明、接口定义', color: 'text-rose-500', bg: 'bg-rose-50' },
]

const envInfo = [
  { label: '应用标题', value: env.title },
  { label: '当前环境', value: env.isDev ? '开发环境' : '生产环境' },
  { label: 'API 地址', value: env.baseApi },
]

function goExample() {
  uni.switchTab({ url: '/pages/example/index' })
}

function goAbout() {
  uni.navigateTo({ url: '/pages/about/index' })
}
</script>

<template>
  <view class="min-h-screen bg-gray-50">
    <!-- 自定义导航栏 -->
    <view class="pt-12 pb-6 px-5 bg-gradient-to-b from-blue-500 to-blue-400">
      <view class="flex items-center">
        <view class="w-12 h-12 bg-white/20 rd-full flex-center">
          <text class="text-white text-2xl font-bold">U</text>
        </view>
        <view class="ml-3">
          <text class="text-white text-xl font-bold">UniApp Template</text>
          <view class="mt-1">
            <text class="text-white/80 text-xs">Vue3 + Vite + UnoCSS + Pinia</text>
          </view>
        </view>
      </view>
      <view class="mt-4 p-3 bg-white/10 rd-xl">
        <view class="flex-between">
          <text class="text-white/70 text-xs">当前环境</text>
          <view class="flex items-center">
            <view class="w-1.5 h-1.5 bg-green-300 rd-full mr-1" />
            <text class="text-white text-xs">{{ env.isDev ? '开发模式' : '生产模式' }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 环境信息卡片 -->
    <view class="px-5 -mt-3">
      <view class="card">
        <view v-for="(item, index) in envInfo" :key="index" class="flex-between py-2" :class="{ 'border-t border-gray-100': index > 0 }">
          <text class="text-gray-400 text-xs">{{ item.label }}</text>
          <text class="text-gray-600 text-xs max-w-200px truncate">{{ item.value }}</text>
        </view>
      </view>
    </view>

    <!-- 功能特性 -->
    <view class="px-5 mt-5">
      <text class="text-base font-bold text-gray-800">项目特性</text>
      <view class="grid grid-cols-2 gap-3 mt-3">
        <view
          v-for="item in features"
          :key="item.title"
          class="card flex-col-center py-5"
          @tap="goExample"
        >
          <view class="w-10 h-10 rd-xl flex-center" :class="item.bg">
            <text :class="item.icon" class="text-xl" :style="{ color: 'currentColor' }" />
          </view>
          <text class="mt-2 text-sm font-medium text-gray-800">{{ item.title }}</text>
          <text class="mt-1 text-xs text-gray-400 text-center">{{ item.desc }}</text>
        </view>
      </view>
    </view>

    <!-- 快捷入口 -->
    <view class="px-5 mt-5 pb-20">
      <text class="text-base font-bold text-gray-800">快捷入口</text>
      <view class="mt-3 space-y-3">
        <view class="card flex-between" @tap="goExample">
          <view class="flex items-center">
            <text class="i-carbon-code text-blue-500 text-xl" />
            <text class="ml-3 text-sm text-gray-700">功能示例</text>
          </view>
          <text class="i-carbon-chevron-right text-gray-300" />
        </view>
        <view class="card flex-between" @tap="goAbout">
          <view class="flex items-center">
            <text class="i-carbon-information text-green-500 text-xl" />
            <text class="ml-3 text-sm text-gray-700">关于项目</text>
          </view>
          <text class="i-carbon-chevron-right text-gray-300" />
        </view>
      </view>
    </view>
  </view>
</template>
