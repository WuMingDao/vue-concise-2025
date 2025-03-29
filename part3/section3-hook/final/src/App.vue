<template>
  <TogglePurple @togglePurple="togglePurple" />

  <CircleColor :circleColor @changeCircleColor="changeCircleColor" />

  <CircleProperty
    :circleProperty="circleSize"
    :changeCircleProperty="changeCircleSize"
    >Circle Size</CircleProperty
  >

  <CircleProperty
    :circleProperty="circleAngle"
    :changeCircleProperty="changeCircleRotate"
    >Circle Rotate</CircleProperty
  >

  <Circle :circleClass :circleColor :circleStyle />
</template>

<script setup>
import { ref, computed } from "vue";
import TogglePurple from "./components/TogglePurple.vue";
import Circle from "./components/Circle.vue";
import CircleColor from "./components/CircleColor.vue";
import CircleProperty from "./components/CircleProperty.vue";

import { useTogglePurple } from "./hooks/togglePurple";
import { useCircleSize } from "./hooks/circleSize";
import { useCircleAngle } from "./hooks/circleAngle";
import { useCircleColor } from "./hooks/circleColor";

const { isPurple, togglePurple } = useTogglePurple();
const circleClass = computed(() => {
  return isPurple.value ? "purple" : "";
});

const { circleSize, changeCircleSize } = useCircleSize();

const { circleAngle, changeCircleRotate } = useCircleAngle();

const { circleColor, changeCircleColor } = useCircleColor();

const circleStyle = computed(() => {
  return {
    height: `${circleSize.value}px`,
    width: `${circleSize.value}px`,
    lineHeight: `${circleSize.value}px`,
    transform: `rotate(${circleAngle.value}deg)`,
  };
});
</script>

<style scoped></style>
