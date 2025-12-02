<script setup>
import { ref } from 'vue'

const form = ref({
  email: '',
  username: '',
  password: ''
})
</script>

<template>
  <div class="register-view panel">
    <h2>Регистрация</h2>
    <form>
      <div class="form-group">
        <label>Email:</label>
        <input v-model="form.email" type="email">
      </div>
      <div class="form-group">
        <label>Логин:</label>
        <input v-model="form.username" type="text">
      </div>
      <div class="form-group">
        <label>Пароль:</label>
        <input v-model="form.password" type="password">
      </div>
      <button type="submit">Зарегистрироваться</button>
    </form>
    <router-link to="/login">Уже есть аккаунт? Войти</router-link>
  </div>
</template>

<style scoped>
.register-view {
  max-width: 400px;
  margin: 2rem auto;
  padding: 2rem;
}
</style>
