<template>
  <van-card
    v-for="currentNew in news"
    :price="currentNew.source"
    :desc="currentNew.digest"
    :title="currentNew.title"
    :thumb="currentNew.imgList[0]"
    currency=""
  />
</template>

<script setup>
import { getSportNews } from "@/services/apiSportNew";
import { onMounted, ref } from "vue";

const news = ref([]);

onMounted(async () => {
  const data = await getSportNews();

  news.value = data;
});
</script>
