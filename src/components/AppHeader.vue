<script setup>
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore()
</script>

<template>
  <header class="app-header">
    <nav>
      <router-link to="/">Главная</router-link>
      <router-link to="/forum">Форум</router-link>
      <a href="#" class="external">Discord</a>
      <a href="#" class="external">Rutube</a>
      <a href="#" class="external">Max</a>
      
      <div v-if="auth.isLoggedIn" class="user-controls">
        <router-link to="/notifications" title="Уведомления">
          🔔
        </router-link>
        <router-link to="/profile" title="Профиль">
          👤
        </router-link>
        <router-link to="/bookmarks" title="Закладки">
          📑
        </router-link>
      </div>
      <router-link v-else to="/login" class="login-btn">
        Войти
      </router-link>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  background: var(--back-panel);
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
}

nav {
  display: flex;
  gap: 1.5rem;
  align-items: center;
  flex-wrap: wrap;
}

a {
  color: var(--header-color);
  text-decoration: none;
  font-weight: bold;
}

.external {
  color: var(--subheader-color);
}

.user-controls {
  display: flex;
  gap: 1rem;
  margin-left: auto;
}

.login-btn {
  margin-left: auto;
  padding: 5px 10px;
  border: 1px solid var(--header-color);
  border-radius: 4px;
}
</style>
