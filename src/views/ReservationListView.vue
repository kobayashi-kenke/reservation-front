<template>
  <div>
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
      <h2>予約一覧</h2>
      <router-link to="/reservations/new" class="btn btn-primary">+ 新規予約</router-link>
    </div>

    <div v-if="loading" style="text-align:center; padding:40px;">読み込み中...</div>

    <div v-else-if="reservations.length === 0" class="card" style="text-align:center; padding:40px; color:#888;">
      予約はまだありません
    </div>

    <div v-else>
      <div v-for="r in reservations" :key="r.id" class="card" style="margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
          <div>
            <h3 style="margin-bottom:8px;">{{ r.title }}</h3>
            <p style="color:#666; font-size:14px; margin-bottom:6px;">{{ r.description }}</p>
            <p style="font-size:14px;">
              {{ formatDate(r.startTime) }} 〜 {{ formatDate(r.endTime) }}
            </p>
          </div>
          <div style="display:flex; flex-direction:column; align-items:flex-end; gap:8px;">
            <span :class="badgeClass(r.status)" class="badge">{{ statusLabel(r.status) }}</span>
            <button
              v-if="r.status === 'PENDING'"
              class="btn btn-danger"
              style="font-size:12px; padding:4px 10px;"
              @click="cancel(r.id)">
              キャンセル
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import client from '../api/client'

const reservations = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const { data } = await client.get('/reservations/my')
    reservations.value = Array.isArray(data) ? data : [data]
  } finally {
    loading.value = false
  }
})

async function cancel(id) {
  if (!confirm('この予約をキャンセルしますか？')) return
  await client.delete(`/reservations/${id}/cancel`)
  reservations.value = reservations.value.map(r =>
    r.id === id ? { ...r, status: 'CANCELLED' } : r
  )
}

function formatDate(dt) {
  return new Date(dt).toLocaleString('ja-JP', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit',
  })
}

function statusLabel(s) {
  return { PENDING: '申請中', APPROVED: '承認済み', REJECTED: '却下', CANCELLED: 'キャンセル' }[s] || s
}

function badgeClass(s) {
  return {
    PENDING: 'badge-pending',
    APPROVED: 'badge-approved',
    REJECTED: 'badge-rejected',
    CANCELLED: 'badge-cancelled',
  }[s]
}
</script>
