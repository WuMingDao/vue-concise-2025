<template>
  <main>
    <h1>Advices</h1>
    <p>{{ advice }}</p>
    <button>Get Advice</button>
  </main>
</template>

<script>
export default {
  data() {
    return {
      advice: "There's no advice yet",
    };
  },
};
</script>
