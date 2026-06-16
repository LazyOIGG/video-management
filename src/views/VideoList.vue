<template>
  <div>
    <!-- 搜索和筛选栏 -->
    <div class="bg-white rounded-8px p-16px mb-16px">
      <el-row :gutter="16" align="middle">
        <el-col :span="8">
          <el-input v-model="keyword" placeholder="搜索影视（标题/导演/演员）" clearable @keyup.enter="handleSearch" :prefix-icon="Search" />
        </el-col>
        <el-col :span="4">
          <el-select v-model="searchType" placeholder="搜索方式">
            <el-option label="按标题" value="title" />
            <el-option label="按导演" value="director" />
            <el-option label="按演员" value="actors" />
          </el-select>
        </el-col>
        <el-col :span="4">
          <el-select v-model="filterType" placeholder="影视类型" clearable @change="handleFilter">
            <el-option label="电影" value="MOVIE" />
            <el-option label="电视剧" value="TV_SERIES" />
            <el-option label="纪录片" value="DOCUMENTARY" />
            <el-option label="综艺" value="VARIETY" />
          </el-select>
        </el-col>
        <el-col :span="4">
          <el-select v-model="filterStatus" placeholder="状态" clearable @change="handleFilter">
            <el-option label="上线" value="ACTIVE" />
            <el-option label="下线" value="OFFLINE" />
            <el-option label="审核中" value="REVIEWING" />
          </el-select>
        </el-col>
        <el-col :span="4">
          <el-button type="primary" :icon="Search" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-col>
      </el-row>
    </div>

    <!-- 影视列表 -->
    <div v-loading="loading">
      <el-empty v-if="!loading && videoList.length === 0" description="暂无影视数据" />
      <el-row :gutter="16">
        <el-col v-for="video in videoList" :key="video.id" :xs="12" :sm="8" :md="6" :lg="4">
          <VideoCard :video="video" />
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { listVideos, listVideosByType, listVideosByStatus, searchByTitle, searchByDirector, searchByActors } from '@/api/video'
import VideoCard from '@/components/VideoCard.vue'

const videoList = ref([])
const loading = ref(false)
const keyword = ref('')
const searchType = ref('title')
const filterType = ref('')
const filterStatus = ref('')

const fetchVideos = async (fetchFn) => {
  loading.value = true
  try {
    const data = await fetchFn()
    videoList.value = data || []
  } catch {
    videoList.value = []
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  if (!keyword.value.trim()) {
    loadAll()
    return
  }
  const fnMap = {
    title: () => searchByTitle(keyword.value),
    director: () => searchByDirector(keyword.value),
    actors: () => searchByActors(keyword.value),
  }
  fetchVideos(fnMap[searchType.value])
}

const handleFilter = () => {
  if (filterType.value) {
    fetchVideos(() => listVideosByType(filterType.value))
  } else if (filterStatus.value) {
    fetchVideos(() => listVideosByStatus(filterStatus.value))
  } else {
    loadAll()
  }
}

const handleReset = () => {
  keyword.value = ''
  filterType.value = ''
  filterStatus.value = ''
  loadAll()
}

const loadAll = () => {
  fetchVideos(listVideos)
}

onMounted(loadAll)
</script>
