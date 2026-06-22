<template>
  <div class="video-player-container">
    <div class="player-header">
      <el-button @click="goBack" :icon="ArrowLeft">返回</el-button>
      <span class="video-title">{{ video?.title }}</span>
    </div>

    <div class="player-wrapper">
      <video
        ref="videoRef"
        :src="playUrl"
        controls
        autoplay
        class="video-player"
        @timeupdate="onTimeUpdate"
        @ended="onVideoEnded"
      >
        您的浏览器不支持视频播放
      </video>
    </div>

    <div class="player-info" v-if="video">
      <div class="info-row">
        <span class="label">播放进度:</span>
        <span>{{ formatTime(currentTime) }} / {{ formatTime(duration) }}</span>
      </div>
      <div class="info-row">
        <span class="label">清晰度:</span>
        <span>1080p</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft } from '@element-plus/icons-vue'
import { getVideo } from '@/api/video'
import { playVideo } from '@/api/play'

const route = useRoute()
const router = useRouter()
const videoRef = ref(null)
const video = ref(null)
const playUrl = ref('')
const currentTime = ref(0)
const duration = ref(0)
const saveInterval = ref(null)

const loadVideo = async () => {
  try {
    const videoId = route.params.id
    const user = JSON.parse(localStorage.getItem('user') || '{}')

    // 获取视频信息
    video.value = await getVideo(videoId)

    // 调用播放接口获取播放地址
    const result = await playVideo({
      userId: user?.id,
      videoId: parseInt(videoId),
      episode: route.query.episode ? parseInt(route.query.episode) : null,
      progress: route.query.progress ? parseInt(route.query.progress) : null
    })

    if (result?.playUrl) {
      playUrl.value = result.playUrl
    } else {
      ElMessage.error('获取播放地址失败')
    }
  } catch (error) {
    console.error('加载视频失败:', error)
    ElMessage.error('加载视频失败')
  }
}

const onTimeUpdate = () => {
  if (videoRef.value) {
    currentTime.value = videoRef.value.currentTime
    duration.value = videoRef.value.duration || 0
  }
}

const onVideoEnded = () => {
  ElMessage.success('视频播放完毕')
}

const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return '00:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  loadVideo()

  // 定时保存播放进度
  saveInterval.value = setInterval(() => {
    if (videoRef.value && !videoRef.value.paused) {
      // 这里可以调用后端保存进度接口
    }
  }, 10000)
})

onUnmounted(() => {
  if (saveInterval.value) {
    clearInterval(saveInterval.value)
  }
})
</script>

<style scoped>
.video-player-container {
  min-height: 100vh;
  background: #000;
}

.player-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  padding: 0 20px;
  z-index: 100;
}

.player-header .el-button {
  color: #fff;
  border-color: transparent;
}

.player-header .video-title {
  color: #fff;
  font-size: 18px;
  margin-left: 20px;
}

.player-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 120px);
  padding: 60px 0;
}

.video-player {
  max-width: 100%;
  max-height: calc(100vh - 120px);
  width: auto;
  height: auto;
}

.player-info {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
  padding: 0 20px;
}

.info-row {
  color: #fff;
  font-size: 14px;
}

.info-row .label {
  color: #999;
  margin-right: 8px;
}
</style>
