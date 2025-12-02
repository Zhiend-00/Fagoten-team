<template>
  <footer class="app-footer">
    <div class="footer-links">
      <a href="#">Rutube</a>
      <a href="#">Max</a>
      <a href="#">Discord</a>
    </div>
    <p>© 2025 FagotenTeam</p>
  </footer>
</template>

<style scoped>
.app-footer {
  background: var(--back-panel);
  padding: 1rem;
  text-align: center;
  margin-top: 2rem;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 0.5rem;
}

a {
  color: var(--subheader-color);
  text-decoration: none;
}
</style>
