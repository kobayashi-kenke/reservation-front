<template>
  <div class="card" style="max-width: 400px; margin: 80px auto;">
    <h2 style="margin-bottom: 24px;">ログイン</h2>
    <form @submit.prevent="submit">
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
        {{ loading ? 'ログイン中...' : 'ログイン' }}
      </button>
    </form>
    <p style="margin-top:16px; text-align:center;">
      アカウントをお持ちでない方は
      <router-link to="/register">新規登録</router-link>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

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
    await auth.login(email.value, password.value)
    router.push('/reservations')
  } catch (e) {
    error.value = 'メールアドレスまたはパスワードが正しくありません'
  } finally {
    loading.value = false
  }
}
</script>
