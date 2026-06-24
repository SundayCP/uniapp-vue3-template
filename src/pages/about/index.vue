<script setup lang="ts">
import { env } from '@/utils'

const techStack = [
  { name: 'Vue 3', desc: '渐进式 JavaScript 框架' },
  { name: 'Vite', desc: '下一代前端构建工具' },
  { name: 'UnoCSS', desc: '即时原子化 CSS 引擎' },
  { name: 'Pinia', desc: 'Vue 状态管理库' },
  { name: 'TypeScript', desc: '类型安全的 JavaScript' },
  { name: 'pnpm', desc: '快速、节省磁盘空间的包管理器' },
]

const projectInfo = [
  { label: '项目名称', value: env.title },
  { label: '版本号', value: '1.0.0' },
  { label: '运行环境', value: env.isDev ? 'Development' : 'Production' },
  { label: '构建工具', value: 'Vite' },
]

const dirStructure = [
  { prefix: '├── ', name: 'api/          # API 接口模块' },
  { prefix: '├── ', name: 'components/   # 公共组件' },
  { prefix: '├── ', name: 'pages/        # 页面目录' },
  { prefix: '├── ', name: 'router/       # 路由工具' },
  { prefix: '├── ', name: 'static/       # 静态资源' },
  { prefix: '├── ', name: 'store/        # Pinia 状态' },
  { prefix: '├── ', name: 'styles/       # 全局样式' },
  { prefix: '├── ', name: 'utils/        # 工具函数' },
  { prefix: '├── ', name: 'App.vue       # 根组件' },
  { prefix: '├── ', name: 'main.ts       # 入口文件' },
  { prefix: '├── ', name: 'pages.json    # 页面配置' },
  { prefix: '└── ', name: 'manifest.json # 应用配置' },
]
</script>

<template>
  <view class="min-h-screen bg-gray-50 px-5 py-5">
    <!-- 头部 -->
    <view class="flex-col-center py-8">
      <view class="w-20 h-20 bg-blue-500 rd-2xl flex-center">
        <text class="text-white text-3xl font-bold">U</text>
      </view>
      <text class="mt-4 text-lg font-bold text-gray-800">UniApp Vue3 Template</text>
      <text class="mt-1 text-sm text-gray-400">一个开箱即用的跨端项目模板</text>
    </view>

    <!-- 项目信息 -->
    <view class="card mb-5">
      <text class="text-sm font-bold text-gray-700 mb-3">项目信息</text>
      <view
        v-for="(item, index) in projectInfo"
        :key="item.label"
        class="flex-between py-2"
        :class="{ 'border-t border-gray-100': index > 0 }"
      >
        <text class="text-xs text-gray-400">{{ item.label }}</text>
        <text class="text-xs text-gray-600">{{ item.value }}</text>
      </view>
    </view>

    <!-- 技术栈 -->
    <view class="card mb-5">
      <text class="text-sm font-bold text-gray-700 mb-3">技术栈</text>
      <view class="space-y-2">
        <view
          v-for="tech in techStack"
          :key="tech.name"
          class="flex items-center py-2"
        >
          <view class="w-2 h-2 bg-blue-500 rd-full" />
          <view class="ml-3">
            <text class="text-sm font-medium text-gray-800">{{ tech.name }}</text>
            <text class="text-xs text-gray-400 ml-2">{{ tech.desc }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 目录结构 -->
    <view class="card mb-5">
      <text class="text-sm font-bold text-gray-700 mb-3">项目结构</text>
      <view class="p-3 bg-gray-900 rd-lg overflow-hidden">
        <view class="flex-col">
          <text class="text-xs text-green-400 font-mono whitespace-pre">src/</text>
          <view v-for="item in dirStructure" :key="item.name" class="flex">
            <text class="text-xs text-gray-300 font-mono whitespace-pre">{{ item.prefix }}{{ item.name }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部 -->
    <view class="flex-col-center py-4">
      <text class="text-xs text-gray-300">Built with Vue3 + Vite + UnoCSS</text>
      <text class="text-xs text-gray-300 mt-1">MIT License</text>
    </view>
  </view>
</template>
