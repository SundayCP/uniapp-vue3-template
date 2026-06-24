<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUserStore, useAppStore } from '@/store'
import { env } from '@/utils'

const userStore = useUserStore()
const appStore = useAppStore()

const count = ref(0)

const isLoggedIn = computed(() => userStore.isLoggedIn())
const displayName = computed(() => userStore.userInfo?.nickname || '未登录')

// 模拟登录
function mockLogin() {
  userStore.setToken('mock_token_' + Date.now())
  userStore.setUserInfo({
    id: 1,
    nickname: '开发者',
    avatar: '',
  })
  uni.showToast({ title: '模拟登录成功', icon: 'success' })
}

function mockLogout() {
  userStore.logout()
  uni.showToast({ title: '已退出登录', icon: 'none' })
}

// 模拟请求
function mockRequest() {
  appStore.setLoading(true)
  // 这里用 setTimeout 模拟实际请求
  setTimeout(() => {
    appStore.setLoading(false)
    uni.showToast({ title: '模拟请求成功', icon: 'success' })
  }, 1500)
}
</script>

<template>
  <view class="min-h-screen bg-gray-50 px-5 py-5 pb-20">
    <text class="text-lg font-bold text-gray-800">功能示例</text>
    <text class="text-xs text-gray-400 mt-1">展示项目中各项基础能力</text>

    <!-- UnoCSS 样式示例 -->
    <view class="mt-5">
      <text class="text-sm font-bold text-gray-700 mb-3">UnoCSS 原子化样式</text>
      <view class="card space-y-3">
        <view class="flex items-center">
          <view class="w-8 h-8 bg-blue-500 rd-lg flex-center">
            <text class="text-white text-xs font-bold">A</text>
          </view>
          <view class="ml-3">
            <text class="text-sm font-medium text-gray-800">Flex 布局</text>
            <text class="text-xs text-gray-400">flex items-center</text>
          </view>
        </view>

        <view class="grid grid-cols-4 gap-2">
          <view v-for="color in ['bg-blue-500', 'bg-green-500', 'bg-orange-500', 'bg-rose-500']" :key="color" class="h-12 rd-lg flex-center">
            <text class="text-white text-xs">{{ color.replace('bg-', '') }}</text>
          </view>
        </view>

        <view class="flex gap-2">
          <view class="btn-primary flex-1 text-center">主要按钮</view>
          <view class="btn-success flex-1 text-center">成功按钮</view>
        </view>
        <view class="flex gap-2">
          <view class="btn-warning flex-1 text-center">警告按钮</view>
          <view class="btn-danger flex-1 text-center">危险按钮</view>
        </view>

        <view class="p-3 bg-gray-50 rd-lg">
          <text class="text-xs text-gray-500">
            支持 preset-uno、preset-attributify、preset-icons、transformer-directives
          </text>
        </view>
      </view>
    </view>

    <!-- Pinia 状态管理示例 -->
    <view class="mt-5">
      <text class="text-sm font-bold text-gray-700">Pinia 状态管理</text>
      <view class="card mt-3">
        <view class="flex-between mb-3">
          <text class="text-sm text-gray-600">计数器</text>
          <text class="text-lg font-bold text-blue-500">{{ count }}</text>
        </view>
        <view class="flex gap-2">
          <view class="btn-primary flex-1 text-center" @tap="count--">-</view>
          <view class="flex-1 text-center py-2 bg-gray-100 rd-lg text-sm text-gray-600" @tap="count = 0">重置</view>
          <view class="btn-success flex-1 text-center" @tap="count++">+</view>
        </view>

        <view class="mt-3 pt-3 border-t border-gray-100 flex-between">
          <text class="text-sm text-gray-600">登录状态</text>
          <text :class="isLoggedIn ? 'text-green-500' : 'text-red-500'" class="text-sm font-medium">
            {{ isLoggedIn ? '已登录' : '未登录' }}
          </text>
        </view>
        <view class="flex-between mt-2">
          <text class="text-sm text-gray-600">用户昵称</text>
          <text class="text-sm text-gray-800">{{ displayName }}</text>
        </view>
        <view class="flex-between mt-2">
          <text class="text-sm text-gray-600">网络状态</text>
          <text class="text-sm text-gray-800">{{ appStore.networkType }}</text>
        </view>
        <view class="flex gap-2 mt-3">
          <view v-if="!isLoggedIn" class="btn-primary flex-1 text-center" @tap="mockLogin">模拟登录</view>
          <view v-else class="btn-danger flex-1 text-center" @tap="mockLogout">退出登录</view>
          <view class="btn-warning flex-1 text-center" @tap="mockRequest">模拟请求</view>
        </view>
      </view>
    </view>

    <!-- 请求模块示例 -->
    <view class="mt-5">
      <text class="text-sm font-bold text-gray-700">请求封装</text>
      <view class="card mt-3">
        <view class="space-y-2">
          <view class="p-3 bg-gray-50 rd-lg">
            <text class="text-xs text-gray-500 font-medium">API 基础地址：</text>
            <text class="text-xs text-blue-500 mt-1">{{ env.baseApi }}</text>
          </view>
          <view class="p-3 bg-gray-50 rd-lg space-y-1">
            <text class="text-xs text-gray-500 font-medium">已封装的方法：</text>
            <text class="text-xs text-gray-600">get(url, data, options)</text>
            <text class="text-xs text-gray-600">post(url, data, options)</text>
            <text class="text-xs text-gray-600">put(url, data, options)</text>
            <text class="text-xs text-gray-600">del(url, data, options)</text>
          </view>
          <view class="p-3 bg-gray-50 rd-lg space-y-1">
            <text class="text-xs text-gray-500 font-medium">内置特性：</text>
            <text class="text-xs text-gray-600">- Token 自动注入</text>
            <text class="text-xs text-gray-600">- 401 自动跳转</text>
            <text class="text-xs text-gray-600">- 统一错误提示</text>
            <text class="text-xs text-gray-600">- 可扩展拦截器</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 路由工具示例 -->
    <view class="mt-5">
      <text class="text-sm font-bold text-gray-700">路由工具</text>
      <view class="card mt-3 space-y-2">
        <view class="p-3 bg-gray-50 rd-lg space-y-1">
          <text class="text-xs text-gray-500 font-medium">导航方法：</text>
          <text class="text-xs text-gray-600">navigateTo(url) - 保留当前页</text>
          <text class="text-xs text-gray-600">redirectTo(url) - 关闭当前页</text>
          <text class="text-xs text-gray-600">reLaunch(url) - 关闭所有页</text>
          <text class="text-xs text-gray-600">switchTab(url) - 切换 TabBar</text>
          <text class="text-xs text-gray-600">requireAuth(url) - 需要登录</text>
          <text class="text-xs text-gray-600">guardedNavigateTo(url) - 守卫跳转</text>
        </view>
      </view>
    </view>
  </view>
</template>
