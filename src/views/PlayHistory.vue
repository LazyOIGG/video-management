<template>
  <div v-loading="loading">
    <div class="bg-white rounded-8px p-16px mb-16px">
      <h3 class="text-16px font-bold">播放历史</h3>
    </div>
    <el-empty v-if="!loading && historyList.length === 0" description="暂无播放记录" />
    <el-table v-else :data="historyList" stripe class="w-full">
      <el-table-column label="封面" width="100">
        <template #default="{ row }">
          <el-image :src="row.videoCoverUrl" fit="cover" class="w-60px h-80px rounded-4px cursor-pointer" @click="goDetail(row.videoId)">
            <template #error>
              <div class="flex-center w-full h-full bg-gray-100 text-gray-400 text-12px">无</div>
            </template>
          </el-image>
        </template>
      </el-table-column>
      <el-table-column prop="videoTitle" label="影视名称" min-width="200">
        <template #default="{ row }">
          <span class="text-primary cursor-pointer" @click="goDetail(row.videoId)">{{ row.videoTitle }}</span>
        </template>
      </el-table-column>
      <el-table-column label="集数" width="80">
        <template #default="{ row }">{{ row.episode || '-' }}</template>
      </el-table-column>
      <el-table-column label="进度" width="120">
        <template #default="{ row }">
          {{ formatTime(row.progress) }} / {{ formatTime(row.duration) }}
        </template>
      </el-table-column>
      <el-table-column prop="playCount" label="播放次数" width="100" />
      <el-table-column prop="lastPlayAt" label="最后播放" width="180" />
      <el-table-column label="操作" width="120">
        <template #default="{ row }">
          <el-button type="primary" size="small" @click="handlePlay(row)">继续播放</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getPlayHistory, playVideo } from '@/api/play'

const router = useRouter()
const historyList = ref([])
const loading = ref(false)
const user = JSON.parse(localStorage.getItem('user') || 'null')

const formatTime = (seconds) => {
  if (!seconds) return '00:00'
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const loadHistory = async () => {
  if (!user?.id) return
  loading.value = true
  try {
    historyList.value = await getPlayHistory(user.id) || []
  } catch {
    historyList.value = []
  } finally {
    loading.value = false
  }
}

const goDetail = (id) => {
  router.push(`/video/${id}`)
}

const handlePlay = async (row) => {
  try {
    const result = await playVideo({
      userId: user?.id,
      videoId: row.videoId,
      episode: row.episode,
      progress: row.progress,
    })
    if (result?.playUrl) {
      window.open(result.playUrl, '_blank')
    } else {
      ElMessage.info('播放地址暂不可用')
    }
  } catch {
    // 错误已处理
  }
}

onMounted(loadHistory)
</script>
