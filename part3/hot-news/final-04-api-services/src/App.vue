<template>
  <NavBar :toggleShowBookmark :showBookmark />

  <div v-show="!showBookmark">
    <van-tabs v-model:active="currentComponent">
      <van-tab title="热点" name="Hot"></van-tab>
      <van-tab title="运动" name="Sport"></van-tab>
      <van-tab title="金融" name="Finance"></van-tab>
      <van-tab title="娱乐" name="Entertainment"></van-tab>
    </van-tabs>

    <KeepAlive>
      <component :is="componentMap[currentComponent]" />
    </KeepAlive>

    <van-back-top />
  </div>

  <BookMark v-show="showBookmark" />
</template>

<script setup>
import { ref } from "vue";

import NavBar from "@/components/NavBar.vue";
import Hot from "@/components/Hot.vue";
import Finance from "@/components/Finance.vue";
import Sport from "@/components/Sport.vue";
import Entertainment from "@/components/Entertainment.vue";
import BookMark from "@/components/Bookmark.vue";
import { useBookmark } from "./hooks/bookmark";

const currentComponent = ref("Hot");
const componentMap = {
  Hot,
  Finance,
  Sport,
  Entertainment,
};

const { showBookmark, toggleShowBookmark } = useBookmark();
</script>
