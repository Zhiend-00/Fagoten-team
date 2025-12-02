<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const credentials = ref({ username: '', password: '' })

function handleLogin() {
  auth.login(credentials.value)
}
</script>

<template>
  <div class="login-view panel">
    <h2>Вход в аккаунт</h2>
    <form @submit.prevent="handleLogin">
      <div class="form-group">
        <label>Логин:</label>
        <input v-model="credentials.username" type="text">
      </div>
      <div class="form-group">
        <label>Пароль:</label>
        <input v-model="credentials.password" type="password">
      </div>
      <button type="submit">Войти</button>
    </form>
    <router-link to="/register">Нет аккаунта? Зарегистрироваться</router-link>
  </div>
</template>

<style scoped>
.login-view {
  max-width: 400px;
  margin: 2rem auto;
  padding: 2rem;
}

.form-group {
  margin-bottom: 1rem;
}

input {
  width: 100%;
  padding: 8px;
  margin-top: 5px;
  background: var(--front-panel);
  border: 1px solid var(--header-color);
  color: white;
}

button {
  background: var(--header-color);
  color: white;
  padding: 10px 20px;
  border: none;
  cursor: pointer;
  margin-top: 1rem;
}
</style>
