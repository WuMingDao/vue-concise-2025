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
import { onMounted, ref } from "vue";
import { getFinanceNews } from "@/services/apiFinanceNew.js";

const news = ref([]);

onMounted(async () => {
  const data = await getFinanceNews();

  news.value = data;
});
</script>
