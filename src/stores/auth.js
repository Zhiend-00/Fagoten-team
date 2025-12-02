import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const isLoggedIn = ref(false)
  const user = ref(null)

  function login(credentials) {
    // Заглушка для авторизации
    isLoggedIn.value = true
    user.value = {
      username: credentials.username || 'Пользователь'
    }
    return true
  }

  function logout() {
    isLoggedIn.value = false
    user.value = null
  }

  return { isLoggedIn, user, login, logout }
})
