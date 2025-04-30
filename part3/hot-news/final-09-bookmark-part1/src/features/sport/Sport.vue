<template>
  <NewList :news />
</template>

<script setup>
import { onMounted, ref } from "vue";
import { getSportNews } from "@/services/apiSportNew";

import NewList from "@/ui/NewList.vue";

const news = ref([]);

onMounted(async () => {
  const data = await getSportNews();

  news.value = data;
});
</script>
