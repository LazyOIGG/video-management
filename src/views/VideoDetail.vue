<template>
  <div v-loading="loading">
    <template v-if="video">
      <!-- 视频信息卡片 -->
      <div class="bg-white rounded-8px p-24px mb-16px">
        <el-row :gutter="24">
          <el-col :span="6">
            <el-image :src="video.coverUrl" fit="cover" class="w-full rounded-8px" style="aspect-ratio: 2/3;">
              <template #error>
                <div class="flex-center h-full bg-gray-100 text-gray-400">暂无封面</div>
              </template>
            </el-image>
          </el-col>
          <el-col :span="18">
            <h1 class="text-24px font-bold text-gray-800 mb-12px">{{ video.title }}</h1>
            <div class="flex items-center gap-12px mb-16px">
              <el-tag :type="typeTagMap[video.videoType]">{{ video.videoTypeDesc }}</el-tag>
              <el-tag :type="video.status === 'ACTIVE' ? 'success' : 'info'">{{ statusTextMap[video.status] }}</el-tag>
              <el-tag v-if="video.isFree === 1" type="success">免费</el-tag>
              <el-tag v-else type="warning">付费</el-tag>
            </div>
            <div class="text-14px text-gray-500 mb-8px">导演：{{ video.director || '未知' }}</div>
            <div class="text-14px text-gray-500 mb-8px">主演：{{ video.actors || '未知' }}</div>
            <div class="text-14px text-gray-500 mb-8px">类型：{{ video.genre || '未知' }}</div>
            <div class="text-14px text-gray-500 mb-8px">上映：{{ video.releaseDate || '未知' }}</div>
            <div class="flex items-center gap-16px mb-16px">
              <span class="text-14px text-gray-500">评分：<span class="text-[#ff9900] font-bold text-18px">{{ video.rating }}</span></span>
              <span class="text-14px text-gray-500">播放：{{ video.viewCount }} 次</span>
            </div>

            <!-- 类型特有信息 -->
            <div v-if="video.movieInfo" class="mb-16px">
              <el-descriptions title="电影信息" :column="2" border size="small">
                <el-descriptions-item label="时长">{{ video.movieInfo.duration }} 分钟</el-descriptions-item>
                <el-descriptions-item label="票房">{{ video.movieInfo.boxOffice }} 万</el-descriptions-item>
                <el-descriptions-item label="国家">{{ video.movieInfo.country }}</el-descriptions-item>
                <el-descriptions-item label="语言">{{ video.movieInfo.language }}</el-descriptions-item>
              </el-descriptions>
            </div>
            <div v-if="video.tvSeriesInfo" class="mb-16px">
              <el-descriptions title="电视剧信息" :column="2" border size="small">
                <el-descriptions-item label="总集数">{{ video.tvSeriesInfo.totalEpisodes }}</el-descriptions-item>
                <el-descriptions-item label="已更新">{{ video.tvSeriesInfo.currentEpisodes }} 集</el-descriptions-item>
                <el-descriptions-item label="每集时长">{{ video.tvSeriesInfo.episodeDuration }} 分钟</el-descriptions-item>
                <el-descriptions-item label="更新时间">{{ video.tvSeriesInfo.updateSchedule }}</el-descriptions-item>
              </el-descriptions>
            </div>
            <div v-if="video.documentaryInfo" class="mb-16px">
              <el-descriptions title="纪录片信息" :column="2" border size="small">
                <el-descriptions-item label="集数">{{ video.documentaryInfo.episodeCount }}</el-descriptions-item>
                <el-descriptions-item label="主题">{{ video.documentaryInfo.topic }}</el-descriptions-item>
                <el-descriptions-item label="解说">{{ video.documentaryInfo.narrator }}</el-descriptions-item>
              </el-descriptions>
            </div>
            <div v-if="video.varietyShowInfo" class="mb-16px">
              <el-descriptions title="综艺信息" :column="2" border size="small">
                <el-descriptions-item label="集数">{{ video.varietyShowInfo.episodeCount }}</el-descriptions-item>
                <el-descriptions-item label="主持人">{{ video.varietyShowInfo.host }}</el-descriptions-item>
                <el-descriptions-item label="嘉宾">{{ video.varietyShowInfo.guests }}</el-descriptions-item>
                <el-descriptions-item label="播出平台">{{ video.varietyShowInfo.broadcastPlatform }}</el-descriptions-item>
              </el-descriptions>
            </div>

            <div class="flex gap-12px">
              <el-button
                type="primary"
                size="large"
                @click="handlePlay"
                :disabled="!video.videoUrl"
              >
                <el-icon class="mr-4px"><VideoPlay /></el-icon>立即播放
              </el-button>
              <el-button :type="isFavorited ? 'warning' : 'default'" size="large" @click="handleFavorite">
                <el-icon class="mr-4px"><Star /></el-icon>{{ isFavorited ? '已收藏' : '收藏' }}
              </el-button>
            </div>
            <div v-if="!video.videoUrl" class="mt-8px text-12px text-orange-500">
              * 该影视暂无视频文件
            </div>
          </el-col>
        </el-row>

        <!-- 简介 -->
        <div class="mt-24px">
          <h3 class="text-16px font-bold mb-8px">剧情简介</h3>
          <p class="text-14px text-gray-600 leading-24px">{{ video.description || '暂无简介' }}</p>
        </div>
      </div>

      <!-- 评论区 -->
      <div class="bg-white rounded-8px p-24px">
        <h3 class="text-16px font-bold mb-16px">评论区</h3>

        <!-- 发表评论 -->
        <div class="mb-24px">
          <el-input v-model="commentContent" type="textarea" :rows="3" placeholder="说点什么..." />
          <div class="flex-between mt-8px">
            <el-rate v-model="commentRating" :max="10" show-score />
            <el-button type="primary" @click="handleSubmitComment" :loading="commentLoading">发表评论</el-button>
          </div>
        </div>

        <!-- 评论列表 -->
        <el-empty v-if="comments.length === 0" description="暂无评论" />
        <div v-for="comment in comments" :key="comment.id" class="border-b border-gray-200 pb-16px mb-16px">
          <div class="flex-between mb-8px">
            <div class="flex items-center gap-8px">
              <el-avatar :size="32">{{ (comment.userNickname || comment.username || 'U')[0] }}</el-avatar>
              <span class="text-14px font-bold">{{ comment.userNickname || comment.username }}</span>
              <el-rate v-if="comment.rating" :model-value="comment.rating" disabled :max="10" size="small" />
            </div>
            <span class="text-12px text-gray-400">{{ comment.createdAt }}</span>
          </div>
          <p class="text-14px text-gray-700 ml-40px">{{ comment.content }}</p>
          <div class="ml-40px mt-8px flex gap-16px">
            <el-button text size="small" @click="handleLike(comment)">
              <el-icon class="mr-4px"><Pointer /></el-icon>{{ comment.likeCount }}
            </el-button>
            <el-button v-if="comment.userId === user?.id" text size="small" type="danger" @click="handleDeleteComment(comment)">删除</el-button>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { VideoPlay, Star, Pointer } from '@element-plus/icons-vue'
import { getVideo } from '@/api/video'
import { getCommentsByVideo, createComment, deleteComment, likeComment } from '@/api/comment'
import { checkFavorite, addFavorite, removeFavorite } from '@/api/favorite'
import { playVideo } from '@/api/play'

const route = useRoute()
const router = useRouter()
const video = ref(null)
const comments = ref([])
const loading = ref(false)
const isFavorited = ref(false)
const commentContent = ref('')
const commentRating = ref(0)
const commentLoading = ref(false)

const user = JSON.parse(localStorage.getItem('user') || 'null')

const typeTagMap = { MOVIE: '', TV_SERIES: 'success', DOCUMENTARY: 'warning', VARIETY: 'danger' }
const statusTextMap = { ACTIVE: '上线', OFFLINE: '下线', REVIEWING: '审核中' }

const loadData = async () => {
  const id = route.params.id
  loading.value = true
  try {
    const [videoData, commentData] = await Promise.all([
      getVideo(id),
      getCommentsByVideo(id).catch(() => []),
    ])
    video.value = videoData
    comments.value = commentData || []

    // 检查收藏状态
    if (user?.id) {
      try {
        isFavorited.value = await checkFavorite(user.id, id)
      } catch {
        isFavorited.value = false
      }
    }
  } catch {
    // 错误已处理
  } finally {
    loading.value = false
  }
}

const handlePlay = () => {
  if (!video.value) return

  // 直接跳转到视频URL
  if (video.value.videoUrl) {
    window.open(video.value.videoUrl, '_blank')
  } else {
    ElMessage.warning('该影视暂无视频地址')
  }
}

const handleFavorite = async () => {
  if (!user?.id) {
    ElMessage.warning('请先登录')
    return
  }
  try {
    if (isFavorited.value) {
      await removeFavorite(user.id, video.value.id)
      isFavorited.value = false
      ElMessage.success('已取消收藏')
    } else {
      await addFavorite(user.id, video.value.id)
      isFavorited.value = true
      ElMessage.success('收藏成功')
    }
  } catch {
    // 错误已处理
  }
}

const handleSubmitComment = async () => {
  if (!user?.id) {
    ElMessage.warning('请先登录')
    return
  }
  if (!commentContent.value.trim()) {
    ElMessage.warning('请输入评论内容')
    return
  }
  commentLoading.value = true
  try {
    const data = await createComment(user.id, {
      videoId: video.value.id,
      content: commentContent.value,
      rating: commentRating.value || undefined,
    })
    comments.value.unshift(data)
    commentContent.value = ''
    commentRating.value = 0
    ElMessage.success('评论成功')
  } catch {
    // 错误已处理
  } finally {
    commentLoading.value = false
  }
}

const handleDeleteComment = async (comment) => {
  try {
    await deleteComment(comment.id, user.id)
    comments.value = comments.value.filter(c => c.id !== comment.id)
    ElMessage.success('已删除')
  } catch {
    // 错误已处理
  }
}

const handleLike = async (comment) => {
  try {
    const updated = await likeComment(comment.id)
    comment.likeCount = updated.likeCount
  } catch {
    // 错误已处理
  }
}

onMounted(loadData)
</script>
