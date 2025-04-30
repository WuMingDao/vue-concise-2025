<template>
  <NewList
    :news="bookmarkNews"
    :deleteBookmark
    :addBookmark
    :bookmarkNews
    :isBookmarkList="true"
  />
</template>

<script setup>
import NewList from "@/ui/NewList.vue";

defineProps(["bookmarkNews", "deleteBookmark", "addBookmark"]);
</script>
