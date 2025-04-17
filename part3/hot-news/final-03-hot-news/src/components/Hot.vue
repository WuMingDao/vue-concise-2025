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
    `https://www.mxnzp.com/api/news/list/v2?typeId=532&page=1&app_id=ojlfvmmmkjohhcup&app_secret=pmEYA1rtEzjrH65yk3EcDp3cV7NJ9S3W`
  );

  const data = await response.json();

  news.value = data.data;
});
</script>
