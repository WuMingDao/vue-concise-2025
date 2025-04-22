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

const news = ref([]);

onMounted(async () => {
  const response = await fetch(
    "https://www.mxnzp.com/api/news/list/v2?typeId=533&page=1&app_id=ojlfvmmmkjohhcup&app_secret=aKjHA6is0gA5x0x7getqvxjJWsF1xlb2"
  );

  const data = await response.json();

  news.value = data.data;
});
</script>
