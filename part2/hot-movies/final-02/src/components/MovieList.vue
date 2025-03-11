<template>
  <div class="box">
    <button class="btn-toggle" @click="toggleOpen1">
      {{ isOpen1 ? "热映中" : "即将上映" }}
    </button>
    <ul class="list" v-if="isOpen1">
      <HotMovieList />
    </ul>
    <ul class="list" v-else>
      <ComingMovieList />
    </ul>
  </div>
</template>

<script>
import ComingMovieList from "./ComingMovieList.vue";
import HotMovieList from "./HotMovieList.vue";

export default {
  props: ["isOpen1", "toggleOpen1"],

  components: {
    HotMovieList,
    ComingMovieList,
  },
};
</script>
