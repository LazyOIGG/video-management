<template>
  <el-container class="h-screen">
    <el-aside width="200px" class="bg-[#304156]">
      <div class="h-50px flex-center text-white text-18px font-bold border-b border-[#3d4a5a]">
        <el-icon class="mr-8px"><Film /></el-icon>
        影视管理系统
      </div>
      <el-menu
        :default-active="activeMenu"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409eff"
        router
      >
        <el-menu-item index="/home">
          <el-icon><HomeFilled /></el-icon>
          <span>首页推荐</span>
        </el-menu-item>
        <el-menu-item index="/videos">
          <el-icon><VideoCamera /></el-icon>
          <span>影视列表</span>
        </el-menu-item>
        <el-menu-item index="/favorites">
          <el-icon><Star /></el-icon>
          <span>我的收藏</span>
        </el-menu-item>
        <el-menu-item index="/history">
          <el-icon><Clock /></el-icon>
          <span>播放历史</span>
        </el-menu-item>
        <el-menu-item v-if="user?.role === 'ADMIN'" index="/admin">
          <el-icon><Setting /></el-icon>
          <span>管理后台</span>
        </el-menu-item>
        <el-menu-item index="/user">
          <el-icon><User /></el-icon>
          <span>个人中心</span>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="flex-between bg-white border-b border-gray-200 px-20px">
        <div class="text-16px text-gray-600">{{ currentTitle }}</div>
        <div class="flex items-center gap-16px">
          <span class="text-14px text-gray-500">{{ user?.nickname || user?.username }}</span>
          <el-dropdown @command="handleCommand">
            <el-avatar :size="36" :src="user?.avatar" class="cursor-pointer">
              {{ (user?.nickname || user?.username || 'U')[0] }}
            </el-avatar>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="user">个人中心</el-dropdown-item>
                <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      <el-main class="bg-[#f0f2f5] p-16px!">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { HomeFilled, VideoCamera, Star, Clock, User, Film, Setting } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()

const user = computed(() => {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null')
  } catch {
    return null
  }
})

const activeMenu = computed(() => {
  const path = route.path
  if (path.startsWith('/video/')) return '/videos'
  return path
})

const titleMap = {
  '/home': '首页推荐',
  '/videos': '影视列表',
  '/favorites': '我的收藏',
  '/history': '播放历史',
  '/user': '个人中心',
  '/admin': '管理后台',
}

const currentTitle = computed(() => {
  const path = route.path
  if (path.startsWith('/video/')) return '影视详情'
  return titleMap[path] || '影视管理系统'
})

const handleCommand = (cmd) => {
  if (cmd === 'user') {
    router.push('/user')
  } else if (cmd === 'logout') {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    router.push('/login')
  }
}
</script>
