<template>
  <nav class="mu-sidebar">
    <div class="mu-sidebar__title">
      <router-link to="/" class="mu-sidebar__logo">musicss.ui</router-link>
    </div>

    <div class="mu-sidebar__nav">
      <p class="mu-sidebar__section-label">Settings</p>
      <router-link
        v-for="item in settingsItems"
        :key="item.path"
        :to="item.path"
        class="mu-sidebar__link"
        active-class="is-active"
      >
        {{ item.label }}
      </router-link>

      <p class="mu-sidebar__section-label mt-3">Components</p>
      <router-link
        v-for="item in componentItems"
        :key="item.path"
        :to="item.path"
        class="mu-sidebar__link"
        active-class="is-active"
      >
        {{ item.label }}
      </router-link>
    </div>

    <div class="mu-sidebar__footer">
      <router-link to="/get-started" class="mu-sidebar__link" active-class="is-active">
        Get started
      </router-link>
    </div>
  </nav>
</template>

<script setup lang="ts">
const settingsItems = [
  { label: 'Quick start', path: '/settings/quick-start' },
  { label: 'Colors',      path: '/settings/colors' },
  { label: 'Music',       path: '/settings/music' },
  { label: 'Fonts',       path: '/settings/fonts' },
]

const componentItems = [
  { label: 'Grid',       path: '/components/grid' },
  { label: 'Magic',      path: '/components/magic' },
  { label: 'Cards',      path: '/components/cards' },
  { label: 'Modals',     path: '/components/modals' },
  { label: 'Buttons',    path: '/components/buttons' },
  { label: 'Typography', path: '/components/typography' },
  { label: 'Wacky Text', path: '/components/wacky-text' },
  { label: 'Music Box',  path: '/components/music-box' },
]
</script>

<style scoped>
/* Sidebar: fixed to the left, 1rem away from all viewport edges.
   Width = 20rem so its right edge lands at 21rem — the same as one
   grid-col-3 spacer, ensuring content starts just clear of it. */
.mu-sidebar {
  position: fixed;
  left: 1rem;
  top: 1rem;
  width: 20rem;
  height: calc(100vh - 2rem);
  z-index: 100;

  background: var(--color-dark);
  border: 0.25rem solid var(--color-light);
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Hide on viewports where the grid is too narrow to accommodate it */
@media (max-width: 84rem) {
  .mu-sidebar {
    display: none;
  }
}

.mu-sidebar__title {
  padding: 1rem;
  background: var(--color-light);
  color: var(--color-dark);
  flex-shrink: 0;
}

.mu-sidebar__logo {
  font-family: var(--font-special);
  font-size: 1.5rem;
  color: var(--color-dark);
  text-decoration: none;
}

.mu-sidebar__logo:hover {
  color: var(--color-primary);
}

.mu-sidebar__nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1rem;
  gap: 0.25rem;
  overflow-y: auto;
}

.mu-sidebar__section-label {
  font-family: var(--font-main);
  font-size: 0.65rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-secondary);
  margin: 0 0 0.5rem;
}

.mu-sidebar__link {
  font-family: var(--font-special);
  font-size: 1.1rem;
  color: var(--color-light);
  text-decoration: none;
  padding: 0.35rem 0.75rem;
  border-radius: 0.25rem;
  transition: background 0.15s, color 0.15s;
}

.mu-sidebar__link:hover {
  background: rgba(255, 255, 255, 0.07);
}

.mu-sidebar__link.is-active {
  color: var(--color-primary);
  background: rgba(181, 116, 242, 0.1);
}

.mu-sidebar__footer {
  padding: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  flex-shrink: 0;
}
</style>
