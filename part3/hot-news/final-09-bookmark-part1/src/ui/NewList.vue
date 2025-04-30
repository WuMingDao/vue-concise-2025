<template>
  <Loading v-if="!news.length" />
  <van-card
    v-else
    v-for="currentNew in news"
    :price="currentNew.source"
    :desc="currentNew.digest"
    :title="currentNew.title"
    :thumb="currentNew.imgList[0]"
    currency=""
  >
    <template #footer>
      <van-button size="small" type="primary" @click="addBookmark(currentNew)"
        >收藏</van-button
      >
      <van-button size="small">隐藏</van-button>
    </template>
  </van-card>
</template>

<script setup>
import Loading from "@/ui/Loading.vue";
import { appendItem } from "@/utils/localstorageHelper";

defineProps(["news"]);

function addBookmark(bookmarkNew) {
  appendItem("bookmark", bookmarkNew);
}
</script>
