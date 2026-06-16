<template>
  <div class="card" style="max-width: 400px; margin: 80px auto;">
    <h2 style="margin-bottom: 24px;">新規登録</h2>
    <form @submit.prevent="submit">
      <div class="form-group">
        <label>名前</label>
        <input v-model="name" type="text" required placeholder="山田 太郎" />
      </div>
      <div class="form-group">
        <label>メールアドレス</label>
        <input v-model="email" type="email" required placeholder="example@email.com" />
      </div>
      <div class="form-group">
        <label>パスワード</label>
        <input v-model="password" type="password" required placeholder="6文字以上" />
      </div>
      <p class="error" v-if="error">{{ error }}</p>
      <button class="btn btn-primary" style="width:100%;" :disabled="loading">
        {{ loading ? '登録中...' : '登録する' }}
      </button>
    </form>
    <p style="margin-top:16px; text-align:center;">
      すでにアカウントをお持ちの方は
      <router-link to="/login">ログイン</router-link>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const router = useRouter()
const auth = useAuthStore()

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await auth.register(name.value, email.value, password.value)
    router.push('/reservations')
  } catch (e) {
    error.value = e.response?.data?.message || '登録に失敗しました'
  } finally {
    loading.value = false
  }
}
</script>
