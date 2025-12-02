<script setup>
import { ref } from 'vue'
import MangaSlider from '@/components/MangaSlider.vue'

// Заглушки данных
const mangaTitles = ref([
  { id: 1, title: 'Тайтл 1' },
  { id: 2, title: 'Тайтл 2' },
  { id: 3, title: 'Тайтл 3' }
])

const newsItems = ref([
  { id: 1, title: 'Новый релиз', content: 'Вышла глава 72 манги "Название"' },
  { id: 2, title: 'Обновление сайта', content: 'Добавлен новый функционал форума' },
  { id: 3, title: 'Конкурс артов', content: 'Участвуйте в нашем новом конкурсе' },
  { id: 4, title: 'Технические работы', content: 'Запланированы на следующую неделю' }
])
</script>

<template>
  <div class="home-view">
    <div class="welcome-banner">
      <h1>Добро пожаловать на сайт FagotenTeam</h1>
    </div>

    <MangaSlider :items="mangaTitles" />

    <div class="catalog-btn-container">
      <router-link to="/catalog" class="catalog-btn">Каталог</router-link>
    </div>

    <div class="news-section">
      <h2>Последние новости</h2>
      <div class="news-grid">
        <div 
          v-for="item in newsItems" 
          :key="item.id" 
          class="news-item panel"
        >
          <h3>{{ item.title }}</h3>
          <p>{{ item.content }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.welcome-banner {
  text-align: center;
  padding: 2rem;
  background: var(--front-panel);
  border-radius: 8px;
  margin-bottom: 1rem;
}

.catalog-btn-container {
  text-align: center;
  margin: 1.5rem 0;
}

.catalog-btn {
  display: inline-block;
  padding: 10px 20px;
  background: var(--header-color);
  color: white;
  border-radius: 4px;
  text-decoration: none;
}

.news-section {
  margin-top: 2rem;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.news-item {
  padding: 1rem;
}

@media (max-width: 768px) {
  .news-grid {
    grid-template-columns: 1fr;
  }
}
</style>
