
<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activeTab = ref('chapters')

const chapters = ref(
  Array.from({ length: 71 }, (_, i) => `Глава ${71 - i}`)
)

const comments = ref([
  {
    id: 1,
    text: 'Отличная глава!',
    replies: [
      { id: 2, text: 'Согласен!' }
    ]
  }
])
</script>

<template>
  <div class="manga-view">
    <div class="cover-section">
      <img src="@/assets/placeholder.jpg" alt="Обложка">
      <button>Читать с начала</button>
    </div>

    <div class="content-section">
      <h1>{{ route.params.id }}</h1>
      
      <div class="tabs">
        <button 
          @click="activeTab = 'chapters'"
          :class="{ active: activeTab === 'chapters' }"
        >
          Главы
        </button>
        <button 
          @click="activeTab = 'comments'"
          :class="{ active: activeTab === 'comments' }"
        >
          Комментарии
        </button>
      </div>

      <div v-if="activeTab === 'chapters'" class="chapters-list scroll-container">
        <div 
          v-for="chapter in chapters"
          :key="chapter"
          class="chapter-item"
        >
          {{ chapter }}
        </div>
      </div>

      <div v-else class="comments-section scroll-container">
        <div 
          v-for="comment in comments"
          :key="comment.id"
          class="comment"
        >
          <p>{{ comment.text }}</p>
          <div 
            v-for="reply in comment.replies"
            :key="reply.id"
            class="reply"
          >
            {{ reply.text }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

