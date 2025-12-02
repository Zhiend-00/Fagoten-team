<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  items: Array
})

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
        <div class="slide-content">
          <h3>{{ item.title }}</h3>
        </div>
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.slider-container {
  position: relative;
  height: 150px;
  margin: 20px 0;
}

.slide {
  position: absolute;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.5s ease;
  background-color: var(--front-panel);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

.slide.active {
  opacity: 1;
}

.slide-content {
  padding: 20px;
  text-align: center;
}

h3 {
  color: var(--header-color);
  font-size: 1.5rem;
}
</style>
