<template>
  <div>
    <!-- 综合推荐 -->
    <div class="mb-24px">
      <div class="flex-between mb-16px">
        <h3 class="text-18px font-bold text-gray-800">综合推荐</h3>
      </div>
      <el-row :gutter="16">
        <el-col v-for="video in comprehensiveList" :key="video.id" :xs="12" :sm="8" :md="6" :lg="4">
          <VideoCard :video="video" />
        </el-col>
      </el-row>
    </div>

    <!-- 热门影视 -->
    <div class="mb-24px">
      <div class="flex-between mb-16px">
        <h3 class="text-18px font-bold text-gray-800">热门影视</h3>
      </div>
      <el-row :gutter="16">
        <el-col v-for="video in hotList" :key="video.id" :xs="12" :sm="8" :md="6" :lg="4">
          <VideoCard :video="video" />
        </el-col>
      </el-row>
    </div>

    <!-- 高分影视 -->
    <div class="mb-24px">
      <div class="flex-between mb-16px">
        <h3 class="text-18px font-bold text-gray-800">高分影视</h3>
      </div>
      <el-row :gutter="16">
        <el-col v-for="video in topRatedList" :key="video.id" :xs="12" :sm="8" :md="6" :lg="4">
          <VideoCard :video="video" />
        </el-col>
      </el-row>
    </div>

    <!-- 免费影视 -->
    <div class="mb-24px">
      <div class="flex-between mb-16px">
        <h3 class="text-18px font-bold text-gray-800">免费影视</h3>
      </div>
      <el-row :gutter="16">
        <el-col v-for="video in freeList" :key="video.id" :xs="12" :sm="8" :md="6" :lg="4">
          <VideoCard :video="video" />
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getComprehensiveRecommend } from '@/api/recommend'
import { getFreeVideos, getHotVideos, getTopRatedVideos } from '@/api/video'
import VideoCard from '@/components/VideoCard.vue'

const comprehensiveList = ref([])
const hotList = ref([])
const topRatedList = ref([])
const freeList = ref([])

const user = JSON.parse(localStorage.getItem('user') || 'null')

onMounted(async () => {
  try {
    const [comp, hot, top, free] = await Promise.all([
      getComprehensiveRecommend(user?.id, 6).catch(() => []),
      getHotVideos(6).catch(() => []),
      getTopRatedVideos(6).catch(() => []),
      getFreeVideos().catch(() => []),
    ])
    comprehensiveList.value = comp || []
    hotList.value = hot || []
    topRatedList.value = top || []
    freeList.value = (free || []).slice(0, 6)
  } catch {
    // 忽略
  }
})
</script>
