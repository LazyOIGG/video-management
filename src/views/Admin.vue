<template>
  <div>
    <el-tabs v-model="activeTab" type="border-card">
      <!-- 影视管理 -->
      <el-tab-pane label="影视管理" name="videos">
        <div class="flex-between mb-16px">
          <span class="text-16px font-bold">影视列表</span>
          <el-button type="primary" @click="openVideoDialog()">新增影视</el-button>
        </div>
        <el-table :data="videoList" v-loading="videoLoading" stripe border>
          <el-table-column prop="id" label="ID" width="60" />
          <el-table-column prop="title" label="标题" min-width="150" show-overflow-tooltip />
          <el-table-column prop="videoTypeDesc" label="类型" width="90">
            <template #default="{ row }">
              <el-tag :type="typeTagMap[row.videoType]" size="small">{{ row.videoTypeDesc }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="director" label="导演" width="100" show-overflow-tooltip />
          <el-table-column label="视频" width="100">
            <template #default="{ row }">
              <el-tag v-if="row.videoUrl" type="success" size="small">已上传</el-tag>
              <el-tag v-else type="info" size="small">无</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="rating" label="评分" width="80" />
          <el-table-column label="状态" width="120">
            <template #default="{ row }">
              <el-select
                :model-value="row.status"
                size="small"
                @change="(val) => handleStatusChange(row.id, val)"
              >
                <el-option label="上线" value="ACTIVE" />
                <el-option label="下线" value="OFFLINE" />
                <el-option label="审核中" value="REVIEWING" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="免费" width="70">
            <template #default="{ row }">
              <el-tag :type="row.isFree === 1 ? 'success' : 'info'" size="small">
                {{ row.isFree === 1 ? '免费' : '付费' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="140" fixed="right">
            <template #default="{ row }">
              <el-button text size="small" type="primary" @click="openVideoDialog(row)">编辑</el-button>
              <el-popconfirm title="确定删除该影视？" @confirm="handleDeleteVideo(row.id)">
                <template #reference>
                  <el-button text size="small" type="danger">删除</el-button>
                </template>
              </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>

      <!-- 评论审核 -->
      <el-tab-pane label="评论审核" name="comments">
        <div class="flex-between mb-16px">
          <div class="flex items-center gap-16px">
            <span class="text-16px font-bold">评论审核</span>
            <el-tag type="warning">待审核 {{ pendingCount }}</el-tag>
            <el-tag type="danger">已拒绝 {{ rejectedCount }}</el-tag>
          </div>
          <div class="flex gap-12px">
            <el-select v-model="commentFilter" placeholder="状态筛选" clearable style="width: 160px" @change="loadComments">
              <el-option label="全部" value="all" />
              <el-option label="待审核" value="pending" />
              <el-option label="已拒绝" value="rejected" />
              <el-option label="待审核+已拒绝" value="review-list" />
            </el-select>
            <el-button @click="loadComments">刷新</el-button>
          </div>
        </div>
        <el-table
          :data="commentList"
          v-loading="commentLoading"
          stripe border
          @selection-change="handleCommentSelectionChange"
        >
          <el-table-column type="selection" width="50" />
          <el-table-column prop="id" label="ID" width="60" />
          <el-table-column prop="username" label="用户" width="100" show-overflow-tooltip />
          <el-table-column prop="videoTitle" label="影视" width="150" show-overflow-tooltip />
          <el-table-column prop="content" label="内容" min-width="200" show-overflow-tooltip />
          <el-table-column prop="rating" label="评分" width="80" />
          <el-table-column prop="status" label="状态" width="90">
            <template #default="{ row }">
              <el-tag :type="commentStatusTag[row.status]" size="small">{{ commentStatusText[row.status] || row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createdAt" label="时间" width="170" />
          <el-table-column label="操作" width="140" fixed="right">
            <template #default="{ row }">
              <el-button
                v-if="row.status !== 'APPROVED'"
                text size="small" type="success"
                @click="handleReviewComment(row.id, 'APPROVED')"
              >通过</el-button>
              <el-button
                v-if="row.status !== 'REJECTED'"
                text size="small" type="danger"
                @click="handleReviewComment(row.id, 'REJECTED')"
              >拒绝</el-button>
            </template>
          </el-table-column>
        </el-table>
        <!-- 批量操作 -->
        <div v-if="selectedComments.length > 0" class="mt-16px flex gap-12px">
          <span class="text-14px text-gray-500">已选 {{ selectedComments.length }} 条</span>
          <el-button type="success" size="small" @click="handleBatchReview('APPROVED')">批量通过</el-button>
          <el-button type="danger" size="small" @click="handleBatchReview('REJECTED')">批量拒绝</el-button>
        </div>
      </el-tab-pane>

      <!-- 系统日志 -->
      <el-tab-pane label="系统日志" name="logs">
        <div class="flex-between mb-16px">
          <div class="flex items-center gap-12px">
            <span class="text-16px font-bold">日志列表</span>
            <el-tag>共 {{ logCount }} 条</el-tag>
          </div>
          <div class="flex gap-8px">
            <el-button @click="loadLogs">刷新</el-button>
            <el-popconfirm title="确定清空所有日志？" @confirm="handleClearLogs">
              <template #reference>
                <el-button type="danger">清空日志</el-button>
              </template>
            </el-popconfirm>
          </div>
        </div>
        <el-table :data="logList" v-loading="logLoading" stripe border max-height="500">
          <el-table-column type="index" label="#" width="60" />
          <el-table-column prop="content" label="日志内容" min-width="400" show-overflow-tooltip />
        </el-table>
      </el-tab-pane>
    </el-tabs>

    <!-- 新增/编辑影视弹窗 -->
    <el-dialog
      v-model="videoDialogVisible"
      :title="editingVideo ? '编辑影视' : '新增影视'"
      width="600px"
      destroy-on-close
    >
      <el-form :model="videoForm" label-width="80px" :rules="videoRules" ref="videoFormRef">
        <el-form-item label="标题" prop="title">
          <el-input v-model="videoForm.title" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="类型" prop="videoType">
          <el-select v-model="videoForm.videoType" placeholder="请选择类型">
            <el-option label="电影" value="MOVIE" />
            <el-option label="电视剧" value="TV_SERIES" />
            <el-option label="纪录片" value="DOCUMENTARY" />
            <el-option label="综艺" value="VARIETY" />
          </el-select>
        </el-form-item>
        <el-form-item label="导演" prop="director">
          <el-input v-model="videoForm.director" placeholder="请输入导演" />
        </el-form-item>
        <el-form-item label="主演" prop="actors">
          <el-input v-model="videoForm.actors" placeholder="请输入主演" />
        </el-form-item>
        <el-form-item label="类型/题材" prop="genre">
          <el-input v-model="videoForm.genre" placeholder="如：动作、科幻" />
        </el-form-item>
        <el-form-item label="封面URL" prop="coverUrl">
          <el-input v-model="videoForm.coverUrl" placeholder="请输入封面图片URL" />
        </el-form-item>
        <el-form-item label="简介" prop="description">
          <el-input v-model="videoForm.description" type="textarea" :rows="3" placeholder="请输入简介" />
        </el-form-item>
        <el-form-item label="上映日期" prop="releaseDate">
          <el-date-picker v-model="videoForm.releaseDate" type="date" value-format="YYYY-MM-DD" placeholder="选择日期" />
        </el-form-item>
        <el-form-item label="免费" prop="isFree">
          <el-radio-group v-model="videoForm.isFree">
            <el-radio :value="1">免费</el-radio>
            <el-radio :value="0">付费</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="视频地址">
          <el-input v-model="videoForm.videoUrl" placeholder="视频文件URL（上传后自动填充）" />
        </el-form-item>
        <el-form-item label="上传视频">
          <el-upload
            ref="uploadRef"
            :auto-upload="false"
            :limit="1"
            :on-change="handleFileChange"
            :on-exceed="handleExceed"
            accept="video/*"
          >
            <el-button type="primary">
              {{ editingVideo ? '重新上传视频' : '选择视频文件' }}
            </el-button>
            <template #tip>
              <div class="text-12px text-gray-400">支持 mp4, avi, mkv 等格式，上传后自动填充视频地址</div>
              <div v-if="editingVideo && videoForm.videoUrl" class="text-12px text-green-500">
                当前视频: {{ videoForm.videoUrl }}
              </div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="videoDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitVideo" :loading="videoSubmitting">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { listVideos, createVideo, updateVideo, deleteVideo, updateVideoStatus, uploadVideo } from '@/api/video'
import {
  getAllComments, getPendingComments, getRejectedComments, getReviewList,
  getPendingCount, getRejectedCount, reviewComment, batchReview
} from '@/api/comment'
import { getAllLogs, getLogCount, clearLogs } from '@/api/log'

const activeTab = ref('videos')

// ========== 影视管理 ==========
const videoList = ref([])
const videoLoading = ref(false)
const videoDialogVisible = ref(false)
const videoSubmitting = ref(false)
const editingVideo = ref(null)
const videoFormRef = ref(null)

const typeTagMap = { MOVIE: '', TV_SERIES: 'success', DOCUMENTARY: 'warning', VARIETY: 'danger' }

const videoForm = ref({
  title: '',
  videoType: '',
  director: '',
  actors: '',
  genre: '',
  coverUrl: '',
  description: '',
  releaseDate: '',
  isFree: 1,
})

const uploadRef = ref(null)
const selectedFile = ref(null)

const videoRules = {
  title: [{ required: true, message: '请输入标题', trigger: 'blur' }],
  videoType: [{ required: true, message: '请选择类型', trigger: 'change' }],
}

const loadVideos = async () => {
  videoLoading.value = true
  try {
    videoList.value = await listVideos() || []
  } catch {
    videoList.value = []
  } finally {
    videoLoading.value = false
  }
}

const handleFileChange = (file) => {
  console.log('选择文件:', file)
  console.log('文件对象:', file.raw)
  selectedFile.value = file.raw
  ElMessage.success('已选择文件: ' + file.name)
}

const handleExceed = () => {
  ElMessage.warning('只能选择一个视频文件')
}

const uploadVideoFile = async () => {
  if (!selectedFile.value) {
    ElMessage.warning('请先选择视频文件')
    return null
  }
  try {
    ElMessage.info('正在上传视频...')
    console.log('开始上传文件:', selectedFile.value.name, '大小:', selectedFile.value.size)
    const result = await uploadVideo(selectedFile.value)
    console.log('上传结果:', result)
    if (result && result.url) {
      ElMessage.success('视频上传成功，地址: ' + result.url)
      return result.url
    } else {
      ElMessage.error('视频上传失败：未获取到URL')
      return null
    }
  } catch (error) {
    console.error('上传错误:', error)
    ElMessage.error('视频上传失败: ' + (error.message || '未知错误'))
    return null
  }
}

const openVideoDialog = (video) => {
  editingVideo.value = video || null
  if (video) {
    videoForm.value = {
      title: video.title || '',
      videoType: video.videoType || '',
      director: video.director || '',
      actors: video.actors || '',
      genre: video.genre || '',
      coverUrl: video.coverUrl || '',
      videoUrl: video.videoUrl || '',
      description: video.description || '',
      releaseDate: video.releaseDate || '',
      isFree: video.isFree ?? 1,
    }
  } else {
    videoForm.value = {
      title: '', videoType: '', director: '', actors: '',
      genre: '', coverUrl: '', videoUrl: '', description: '', releaseDate: '', isFree: 1,
    }
  }
  selectedFile.value = null
  if (uploadRef.value) {
    uploadRef.value.clearFiles()
  }
  videoDialogVisible.value = true
}

const handleSubmitVideo = async () => {
  try {
    await videoFormRef.value.validate()
  } catch { return }

  videoSubmitting.value = true
  try {
    // 上传视频文件（新增和编辑都支持）
    if (selectedFile.value) {
      console.log('需要上传视频文件')
      const videoUrl = await uploadVideoFile()
      console.log('上传后获取的URL:', videoUrl)
      if (videoUrl) {
        videoForm.value.videoUrl = videoUrl
      }
    }

    if (editingVideo.value) {
      console.log('更新视频:', editingVideo.value.id, videoForm.value)
      await updateVideo(editingVideo.value.id, videoForm.value)
      ElMessage.success('更新成功')
    } else {
      console.log('创建视频:', videoForm.value)
      await createVideo(videoForm.value)
      ElMessage.success('创建成功')
    }
    videoDialogVisible.value = false
    selectedFile.value = null
    if (uploadRef.value) {
      uploadRef.value.clearFiles()
    }
    loadVideos()
  } catch (error) {
    console.error('保存失败:', error)
    ElMessage.error('保存失败: ' + (error.message || '未知错误'))
  } finally {
    videoSubmitting.value = false
  }
}

const handleDeleteVideo = async (id) => {
  try {
    await deleteVideo(id)
    ElMessage.success('删除成功')
    loadVideos()
  } catch {
    // 错误已处理
  }
}

const handleStatusChange = async (id, status) => {
  try {
    await updateVideoStatus(id, status)
    ElMessage.success('状态更新成功')
    loadVideos()
  } catch {
    // 错误已处理
  }
}

// ========== 评论审核 ==========
const commentList = ref([])
const commentLoading = ref(false)
const commentFilter = ref('all')
const selectedComments = ref([])
const pendingCount = ref(0)
const rejectedCount = ref(0)

const commentStatusTag = { PENDING: 'warning', APPROVED: 'success', REJECTED: 'danger' }
const commentStatusText = { PENDING: '待审核', APPROVED: '已通过', REJECTED: '已拒绝' }

const loadCommentCounts = async () => {
  try {
    const [pending, rejected] = await Promise.all([getPendingCount(), getRejectedCount()])
    pendingCount.value = pending || 0
    rejectedCount.value = rejected || 0
  } catch {
    pendingCount.value = 0
    rejectedCount.value = 0
  }
}

const loadComments = async () => {
  commentLoading.value = true
  try {
    const filter = commentFilter.value || 'all'
    let data
    if (filter === 'all') {
      data = await getAllComments()
    } else if (filter === 'pending') {
      data = await getPendingComments()
    } else if (filter === 'rejected') {
      data = await getRejectedComments()
    } else {
      data = await getReviewList()
    }
    commentList.value = data || []
  } catch {
    commentList.value = []
  } finally {
    commentLoading.value = false
  }
}

const handleCommentSelectionChange = (selection) => {
  selectedComments.value = selection
}

const handleReviewComment = async (id, status) => {
  try {
    await reviewComment(id, status)
    ElMessage.success(status === 'APPROVED' ? '已通过' : '已拒绝')
    loadComments()
    loadCommentCounts()
  } catch {
    // 错误已处理
  }
}

const handleBatchReview = async (status) => {
  const ids = selectedComments.value.map(c => c.id)
  if (ids.length === 0) return
  try {
    await batchReview(ids, status)
    ElMessage.success(status === 'APPROVED' ? '批量通过成功' : '批量拒绝成功')
    selectedComments.value = []
    loadComments()
    loadCommentCounts()
  } catch {
    // 错误已处理
  }
}

// ========== 系统日志 ==========
const logList = ref([])
const logLoading = ref(false)
const logCount = ref(0)

const loadLogs = async () => {
  logLoading.value = true
  try {
    const [logs, count] = await Promise.all([getAllLogs(), getLogCount()])
    logList.value = (logs || []).map((content, index) => ({ id: index, content }))
    logCount.value = count || 0
  } catch {
    logList.value = []
    logCount.value = 0
  } finally {
    logLoading.value = false
  }
}

const handleClearLogs = async () => {
  try {
    await clearLogs()
    ElMessage.success('日志已清空')
    loadLogs()
  } catch {
    // 错误已处理
  }
}

// ========== 初始化 ==========
onMounted(() => {
  loadVideos()
  loadCommentCounts()
})
</script>
