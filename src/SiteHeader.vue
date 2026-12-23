<template>
  <header>
    <RouterLink class="logo" to="/">What PC Do I Need?</RouterLink>
    <nav aria-label="Main">
      <RouterLink to="/">Find my PC</RouterLink>
      <RouterLink to="/builds" aria-label="Recommended builds"><span class="more">Recommended </span>builds</RouterLink>
      <RouterLink to="/good-to-know">Good to know</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.25rem 1.75rem;
  padding: 1rem var(--edge);
}

.logo {
  font-size: 1.3rem;
  font-weight: 900;
  text-decoration: none;
}

nav {
  display: flex;
  gap: clamp(0.875rem, 2vw, 1.75rem);
}

nav a {
  display: block;
  padding-block: 0.5rem;
  text-decoration: none;
  white-space: nowrap;
}

nav a:hover {
  text-decoration: underline;
}

nav a[aria-current="page"] {
  font-weight: 700;
  box-shadow: inset 0 -4px currentColor;
}

nav a::first-letter {
  text-transform: uppercase;
}

@media (max-width: 34rem) {
  nav {
    width: 100%;
  }

  .more {
    display: none;
  }
}
</style>
