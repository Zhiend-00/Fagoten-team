<script setup>
import { ref } from 'vue'

const forumCategories = ref([
  { id: 'manga', name: 'Манга' },
  { id: 'anime', name: 'Аниме' },
  { id: 'flood', name: 'Флудилка' },
  { id: 'faq', name: 'FAQ' }
])
</script>

<template>
  <div class="forum-view">
    <div class="forum-header panel">
      <h1>Форум</h1>
      <p>Обсуждение манг, аниме и прочее...</p>
    </div>

    <div class="forum-categories">
      <router-link 
        v-for="category in forumCategories"
        :key="category.id"
        :to="`/forum/${category.id}`"
        class="category-item"
      >
        {{ category.name }}
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.forum-header {
  text-align: center;
  padding: 2rem;
}

.forum-categories {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 500px;
  margin: 0 auto;
}

.category-item {
  display: block;
  padding: 15px;
  background: var(--front-panel);
  border-radius: 8px;
  text-align: center;
  text-decoration: none;
  color: var(--header-color);
  font-size: 1.2rem;
  transition: background 0.3s;
}

.category-item:hover {
  background: var(--back-panel);
}
</style>
