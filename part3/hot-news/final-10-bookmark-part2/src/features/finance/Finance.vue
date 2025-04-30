<template>
  <NewList :news :bookmarkNews :addBookmark :deleteBookmark />
</template>

<script setup>
import { onMounted, ref } from "vue";
import { getFinanceNews } from "@/services/apiFinanceNew.js";

import NewList from "@/ui/NewList.vue";

defineProps(["bookmarkNews", "addBookmark", "deleteBookmark"]);

const news = ref([]);

onMounted(async () => {
  const data = await getFinanceNews();

  news.value = data;
});
</script>
