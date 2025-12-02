<script setup>
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore()
</script>

<template>
  <div class="profile-view panel">
    <h2>Профиль пользователя</h2>
    <div v-if="auth.user">
      <p>Логин: {{ auth.user.username }}</p>
      <button @click="auth.logout">Выйти</button>
    </div>
  </div>
</template>
