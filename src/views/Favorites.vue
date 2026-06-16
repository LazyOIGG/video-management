<template>
  <div v-loading="loading">
    <div class="bg-white rounded-8px p-16px mb-16px">
      <h3 class="text-16px font-bold">我的收藏</h3>
    </div>
    <el-empty v-if="!loading && favorites.length === 0" description="暂无收藏" />
    <el-row :gutter="16">
      <el-col v-for="fav in favorites" :key="fav.id" :xs="12" :sm="8" :md="6" :lg="4">
        <div class="mb-16px">
          <el-card shadow="hover" class="cursor-pointer" @click="goDetail(fav.videoId)">
            <el-image :src="fav.videoCoverUrl" fit="cover" class="w-full rounded-4px" style="aspect-ratio: 2/3;">
              <template #error>
                <div class="flex-center h-200px bg-gray-100 text-gray-400">暂无封面</div>
              </template>
            </el-image>
            <div class="mt-8px">
              <div class="text-14px font-bold truncate">{{ fav.videoTitle }}</div>
              <div class="text-12px text-gray-400 mt-4px">{{ fav.createdAt }}</div>
            </div>
          </el-card>
          <el-button class="mt-8px w-full" size="small" type="danger" plain @click.stop="handleRemove(fav)">取消收藏</el-button>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getFavoritesByUser, removeFavorite } from '@/api/favorite'

const router = useRouter()
const favorites = ref([])
const loading = ref(false)
const user = JSON.parse(localStorage.getItem('user') || 'null')

const loadFavorites = async () => {
  if (!user?.id) return
  loading.value = true
  try {
    favorites.value = await getFavoritesByUser(user.id) || []
  } catch {
    favorites.value = []
  } finally {
    loading.value = false
  }
}

const goDetail = (id) => {
  router.push(`/video/${id}`)
}

const handleRemove = async (fav) => {
  try {
    await removeFavorite(user.id, fav.videoId)
    favorites.value = favorites.value.filter(f => f.id !== fav.id)
    ElMessage.success('已取消收藏')
  } catch {
    // 错误已处理
  }
}

onMounted(loadFavorites)
</script>
