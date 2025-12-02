<script setup>
import { ref } from 'vue'

const mangaItems = ref(
  Array.from({ length: 12 }, (_, i) => ({
    id: i+1,
    title: `Тайтл ${i+1}`
  }))
)
</script>

<template>
  <div class="catalog-view">
    <h1>Каталог</h1>
    <div class="manga-grid">
      <div 
        v-for="item in mangaItems"
        :key="item.id"
        class="manga-item panel"
      >
        <div class="placeholder-image"></div>
        <h3>{{ item.title }}</h3>
      </div>
    </div>
  </div>
</template>

<style scoped>
.manga-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.manga-item {
  text-align: center;
  padding: 1rem;
}

.placeholder-image {
  width: 100%;
  height: 150px;
  background: var(--back-panel);
  margin-bottom: 10px;
}

@media (max-width: 768px) {
  .manga-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .manga-grid {
    grid-template-columns: 1fr;
  }
}
</style>
