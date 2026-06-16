<template>
  <el-card shadow="hover" class="cursor-pointer mb-16px" @click="goDetail">
    <el-image :src="video.coverUrl" fit="cover" class="w-full rounded-4px" style="aspect-ratio: 2/3;">
      <template #error>
        <div class="flex-center h-200px bg-gray-100 text-gray-400">暂无封面</div>
      </template>
    </el-image>
    <div class="mt-8px">
      <div class="text-14px font-bold truncate">{{ video.title }}</div>
      <div class="flex items-center justify-between mt-4px">
        <el-tag size="small" :type="typeTagMap[video.videoType]">{{ video.videoTypeDesc }}</el-tag>
        <span class="text-12px text-[#ff9900]">{{ video.rating }}</span>
      </div>
      <div class="text-12px text-gray-400 mt-4px truncate">{{ video.genre || video.director || '' }}</div>
    </div>
  </el-card>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  video: { type: Object, required: true }
})

const router = useRouter()

const typeTagMap = {
  MOVIE: '',
  TV_SERIES: 'success',
  DOCUMENTARY: 'warning',
  VARIETY: 'danger',
}

const goDetail = () => {
  router.push(`/video/${props.video.id}`)
}
</script>
