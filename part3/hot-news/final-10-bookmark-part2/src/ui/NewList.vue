<template>
  <Loading v-if="!news.length && !isBookmarkList" />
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
      <van-button
        size="small"
        type="primary"
        @click="
          isBookmarkNew(currentNew)
            ? deleteBookmark(currentNew)
            : addBookmark(currentNew)
        "
        >{{ isBookmarkNew(currentNew) ? "取消收藏" : "收藏" }}</van-button
      >
      <van-button size="small">隐藏</van-button>
    </template>
  </van-card>

  <h1 style="text-align: center" v-if="!news.length && isBookmarkList">
    暂时没有收藏
  </h1>
</template>

<script setup>
import Loading from "@/ui/Loading.vue";

const props = defineProps({
  news: Array,
  bookmarkNews: Array,
  addBookmark: Function,
  deleteBookmark: Function,
  isBookmarkList: {
    type: Boolean,
    required: false,
    default: false,
  },
});

function isBookmarkNew(currentNew) {
  return props.bookmarkNews.some(
    (bookmarkNew) => currentNew.title === bookmarkNew.title
  );
}
</script>
