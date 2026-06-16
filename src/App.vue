<template>
  <div>
    <nav v-if="auth.isLoggedIn" class="navbar">
      <span class="nav-title">予約管理システム</span>
      <div class="nav-links">
        <router-link to="/reservations">予約一覧</router-link>
        <router-link to="/reservations/new">新規予約</router-link>
        <button @click="logout">ログアウト</button>
      </div>
    </nav>
    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useAuthStore } from './stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

function logout() {
  auth.logout()
  router.push('/login')
}
</script>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: sans-serif; background: #f5f5f5; color: #333; }

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #2c3e50;
  color: white;
  padding: 0 24px;
  height: 56px;
}
.nav-title { font-size: 18px; font-weight: bold; }
.nav-links { display: flex; gap: 16px; align-items: center; }
.nav-links a { color: white; text-decoration: none; }
.nav-links a:hover { text-decoration: underline; }
.nav-links button {
  background: #e74c3c;
  color: white;
  border: none;
  padding: 6px 14px;
  border-radius: 4px;
  cursor: pointer;
}

.container { max-width: 800px; margin: 32px auto; padding: 0 16px; }

.card {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.form-group { margin-bottom: 16px; }
.form-group label { display: block; margin-bottom: 6px; font-weight: 500; }
.form-group input, .form-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
}
.btn-primary { background: #2c3e50; color: white; }
.btn-primary:hover { background: #1a252f; }
.btn-danger { background: #e74c3c; color: white; }
.btn-danger:hover { background: #c0392b; }

.error { color: #e74c3c; margin-top: 8px; font-size: 14px; }

.badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
}
.badge-pending  { background: #f39c12; color: white; }
.badge-approved { background: #27ae60; color: white; }
.badge-rejected { background: #e74c3c; color: white; }
.badge-cancelled { background: #95a5a6; color: white; }
</style>
