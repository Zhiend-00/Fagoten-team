<template>
  <div class="forum-anime">
    <h2>Форум по аниме</h2>
    <div v-for="n in 5" :key="n">Тема {{ n }}</div>
  </div>
</template>
