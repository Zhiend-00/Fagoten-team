
<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps(['items'])
const currentIndex = ref(0)

onMounted(() => {
  setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % props.items.length
  }, 5000)
})
</script>

<template>
  <div class="slider-container">
    <div 
      v-for="(item, index) in items"
      :key="item.id"
      class="slide"
      :class="{ active: index === currentIndex }"
    >
      <router-link :to="`/manga/${item.id}`">
        <img :src="item.cover" alt="Обложка">
        <h3>{{ item.title }}</h3>
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.slide {
  opacity: 0;
  transition: opacity 0.5s ease;
  position: absolute;
  width: 100%;
}

.slide.active {
  opacity: 1;
}
</style>

