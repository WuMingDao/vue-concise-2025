<template>
  <NewList :news="bookmarkNews" />
</template>

<script setup>
import NewList from "@/ui/NewList.vue";
import { getItem } from "@/utils/localstorageHelper";
import { ref, onMounted } from "vue";

const bookmarkNews = ref([]);

onMounted(() => {
  bookmarkNews.value = getItem("bookmark");
});
</script>
