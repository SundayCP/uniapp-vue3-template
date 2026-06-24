<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/store'

const userStore = useUserStore()

const isLoggedIn = computed(() => userStore.isLoggedIn())
const userInfo = computed(() => userStore.userInfo)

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
</script>

<template>
  <view class="min-h-screen bg-gray-50">
    <!-- 用户信息头部 -->
    <view class="pt-12 pb-8 px-5 bg-gradient-to-b from-blue-500 to-blue-400">
      <view v-if="isLoggedIn" class="flex items-center">
        <view class="w-16 h-16 bg-white/20 rd-full flex-center">
          <text class="text-white text-2xl">
            {{ userInfo?.nickname?.charAt(0) || 'U' }}
          </text>
        </view>
        <view class="ml-4">
          <text class="text-white text-lg font-bold">{{ userInfo?.nickname }}</text>
          <text class="text-white/70 text-xs mt-1">ID: {{ userInfo?.id }}</text>
        </view>
      </view>
      <view v-else class="flex items-center">
        <view class="w-16 h-16 bg-white/20 rd-full flex-center">
          <text class="text-white text-2xl">?</text>
        </view>
        <view class="ml-4">
          <text class="text-white text-lg font-bold">未登录</text>
          <text class="text-white/70 text-xs mt-1">点击下方按钮体验</text>
        </view>
      </view>
    </view>

    <!-- 统计信息 -->
    <view class="px-5 -mt-4">
      <view class="card flex-around">
        <view class="flex-col-center">
          <text class="text-lg font-bold text-gray-800">128</text>
          <text class="text-xs text-gray-400 mt-1">收藏</text>
        </view>
        <view class="w-px h-10 bg-gray-100" />
        <view class="flex-col-center">
          <text class="text-lg font-bold text-gray-800">36</text>
          <text class="text-xs text-gray-400 mt-1">关注</text>
        </view>
        <view class="w-px h-10 bg-gray-100" />
        <view class="flex-col-center">
          <text class="text-lg font-bold text-gray-800">1024</text>
          <text class="text-xs text-gray-400 mt-1">获赞</text>
        </view>
      </view>
    </view>

    <!-- 操作列表 -->
    <view class="px-5 mt-5 space-y-3">
      <view class="card flex-between" @tap="isLoggedIn ? mockLogout() : mockLogin()">
        <view class="flex items-center">
          <text :class="isLoggedIn ? 'i-carbon-logout text-red-500' : 'i-carbon-login text-blue-500'" class="text-xl" />
          <text class="ml-3 text-sm text-gray-700">{{ isLoggedIn ? '退出登录' : '模拟登录' }}</text>
        </view>
        <text class="i-carbon-chevron-right text-gray-300" />
      </view>

      <view class="card flex-between">
        <view class="flex items-center">
          <text class="i-carbon-star text-yellow-500 text-xl" />
          <text class="ml-3 text-sm text-gray-700">我的收藏</text>
        </view>
        <text class="i-carbon-chevron-right text-gray-300" />
      </view>

      <view class="card flex-between">
        <view class="flex items-center">
          <text class="i-carbon-settings text-gray-500 text-xl" />
          <text class="ml-3 text-sm text-gray-700">设置</text>
        </view>
        <text class="i-carbon-chevron-right text-gray-300" />
      </view>

      <view class="card flex-between" @tap="uni.navigateTo({ url: '/pages/about/index' })">
        <view class="flex items-center">
          <text class="i-carbon-information text-green-500 text-xl" />
          <text class="ml-3 text-sm text-gray-700">关于</text>
        </view>
        <text class="i-carbon-chevron-right text-gray-300" />
      </view>
    </view>

    <view class="h-20" />
  </view>
</template>
