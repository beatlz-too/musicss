<template>
  <div class="page">
    <h1>Typography</h1>

    <h1>Heading 1</h1>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
      labore et dolore magna aliqua. Ut enim ad minim veniam, quis
      <a href="https://chronomancer.app">nostrud exercitation ullamco</a> laboris nisi ut aliquip ex
      ea commodo consequat.
    </p>

    <hr class="mt-3" />

    <div class="two-col mt-3">
      <div>
        <h3>Heading 3</h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
          <a href="https://chronomancer.app">nostrud exercitation ullamco</a> laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
      </div>
      <div>
        <h3>Heading 3</h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
          <a href="https://chronomancer.app">nostrud exercitation ullamco</a> laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 1.5rem 0.5rem 3rem;
}

.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}
</style>
