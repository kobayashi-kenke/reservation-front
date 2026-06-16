<template>
  <div class="card" style="max-width: 560px;">
    <h2 style="margin-bottom: 24px;">新規予約</h2>
    <form @submit.prevent="submit">
      <div class="form-group">
        <label>タイトル</label>
        <input v-model="form.title" type="text" required placeholder="例: 会議室A 利用" maxlength="100" />
      </div>
      <div class="form-group">
        <label>説明（任意）</label>
        <textarea v-model="form.description" rows="3" placeholder="利用目的など" maxlength="500" style="resize:vertical;"></textarea>
      </div>
      <div class="form-group">
        <label>開始日時</label>
        <input v-model="form.startTime" type="datetime-local" required />
      </div>
      <div class="form-group">
        <label>終了日時</label>
        <input v-model="form.endTime" type="datetime-local" required />
      </div>
      <p class="error" v-if="error">{{ error }}</p>
      <div style="display:flex; gap:12px; margin-top:8px;">
        <button class="btn btn-primary" :disabled="loading">
          {{ loading ? '送信中...' : '予約する' }}
        </button>
        <router-link to="/reservations" class="btn" style="background:#ddd;">戻る</router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import client from '../api/client'

const router = useRouter()
const loading = ref(false)
const error = ref('')

const now = new Date()
now.setMinutes(now.getMinutes() - now.getTimezoneOffset())
const defaultStart = new Date(now.getTime() + 60 * 60 * 1000).toISOString().slice(0, 16)
const defaultEnd = new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString().slice(0, 16)

const form = ref({
  title: '',
  description: '',
  startTime: defaultStart,
  endTime: defaultEnd,
})

async function submit() {
  error.value = ''
  if (new Date(form.value.endTime) <= new Date(form.value.startTime)) {
    error.value = '終了日時は開始日時より後に設定してください'
    return
  }
  loading.value = true
  try {
    await client.post('/reservations', {
      title: form.value.title,
      description: form.value.description,
      startTime: form.value.startTime + ':00',
      endTime: form.value.endTime + ':00',
    })
    router.push('/reservations')
  } catch (e) {
    error.value = e.response?.data?.message || '予約の作成に失敗しました'
  } finally {
    loading.value = false
  }
}
</script>
