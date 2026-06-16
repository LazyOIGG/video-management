<template>
  <div>
    <div class="bg-white rounded-8px p-24px mb-16px">
      <h3 class="text-18px font-bold mb-24px">个人中心</h3>
      <el-row :gutter="24">
        <el-col :span="8" class="text-center">
          <el-avatar :size="100" :src="user?.avatar" class="mb-16px">
            {{ (user?.nickname || user?.username || 'U')[0] }}
          </el-avatar>
          <div class="text-18px font-bold mb-8px">{{ user?.nickname || user?.username }}</div>
          <el-tag :type="roleTagMap[user?.role]">{{ roleTextMap[user?.role] || '普通用户' }}</el-tag>
          <div v-if="user?.vipLevel > 0" class="mt-8px">
            <el-tag type="warning">VIP {{ user.vipLevel }} 级</el-tag>
            <div class="text-12px text-gray-400 mt-4px">到期：{{ user.vipExpireDate }}</div>
          </div>
        </el-col>
        <el-col :span="16">
          <el-form :model="form" label-width="80px" :rules="rules" ref="formRef">
            <el-form-item label="用户名">
              <el-input :model-value="user?.username" disabled />
            </el-form-item>
            <el-form-item label="昵称" prop="nickname">
              <el-input v-model="form.nickname" placeholder="请输入昵称" />
            </el-form-item>
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="form.email" placeholder="请输入邮箱" />
            </el-form-item>
            <el-form-item label="头像" prop="avatar">
              <el-input v-model="form.avatar" placeholder="头像URL" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleUpdate" :loading="loading">保存修改</el-button>
            </el-form-item>
          </el-form>
        </el-col>
      </el-row>
    </div>

    <!-- VIP 开通 -->
    <div class="bg-white rounded-8px p-24px">
      <h3 class="text-18px font-bold mb-16px">VIP 服务</h3>
      <el-row :gutter="16">
        <el-col :span="6" v-for="vip in vipOptions" :key="vip.level">
          <el-card shadow="hover" class="text-center cursor-pointer" @click="handleOpenVip(vip.level)">
            <div class="text-20px font-bold text-[#ff9900] mb-8px">{{ vip.label }}</div>
            <div class="text-14px text-gray-500">{{ vip.desc }}</div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { updateUser, openVip, getUser } from '@/api/user'

const user = ref(null)
const loading = ref(false)
const formRef = ref(null)

const form = ref({
  nickname: '',
  email: '',
  avatar: '',
})

const rules = {
  email: [{ type: 'email', message: '请输入正确的邮箱', trigger: 'blur' }],
}

const roleTagMap = { ADMIN: 'danger', VIP: 'warning', USER: '' }
const roleTextMap = { ADMIN: '管理员', VIP: 'VIP用户', USER: '普通用户' }

const vipOptions = [
  { level: 1, label: '月卡 VIP', desc: '30天 VIP 权益' },
  { level: 2, label: '季卡 VIP', desc: '90天 VIP 权益' },
  { level: 3, label: '年卡 VIP', desc: '365天 VIP 权益' },
]

const loadUser = async () => {
  const stored = JSON.parse(localStorage.getItem('user') || 'null')
  if (!stored?.id) return
  try {
    const data = await getUser(stored.id)
    user.value = data
    form.value.nickname = data.nickname || ''
    form.value.email = data.email || ''
    form.value.avatar = data.avatar || ''
  } catch {
    user.value = stored
    form.value.nickname = stored.nickname || ''
    form.value.email = stored.email || ''
    form.value.avatar = stored.avatar || ''
  }
}

const handleUpdate = async () => {
  try {
    await formRef.value.validate()
  } catch {
    return
  }
  loading.value = true
  try {
    const data = await updateUser(user.value.id, form.value)
    user.value = data
    localStorage.setItem('user', JSON.stringify(data))
    ElMessage.success('更新成功')
  } catch {
    // 错误已处理
  } finally {
    loading.value = false
  }
}

const handleOpenVip = async (level) => {
  try {
    const data = await openVip(user.value.id, level)
    user.value = data
    localStorage.setItem('user', JSON.stringify(data))
    ElMessage.success('VIP 开通成功')
  } catch {
    // 错误已处理
  }
}

onMounted(loadUser)
</script>
