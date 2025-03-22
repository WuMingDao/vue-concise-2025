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

<script>
import { ref } from "vue";
import TogglePurple from "./components/TogglePurple.vue";
import Circle from "./components/Circle.vue";
import CircleColor from "./components/CircleColor.vue";
import CircleProperty from "./components/CircleProperty.vue";

export default {
  setup() {
    const isPurple = ref(false);
    function togglePurple() {
      console.log("togglePurple ");
      isPurple.value = !isPurple.value;
    }

    const circleSize = ref(200);
    function changeCircleSize(value) {
      circleSize.value = value;
    }

    const circleAngle = ref(0);
    function changeCircleRotate(value) {
      circleAngle.value = value;
    }

    const circleColor = ref("");
    function changeCircleColor(value) {
      circleColor.value = value;
    }

    return {
      isPurple,
      circleColor,
      circleSize,
      circleAngle,

      togglePurple,
      changeCircleSize,
      changeCircleRotate,
      changeCircleColor,
    };
  },

  computed: {
    circleClass() {
      return this.isPurple ? "purple" : "";
    },

    circleStyle() {
      return {
        height: `${this.circleSize}px`,
        width: `${this.circleSize}px`,
        lineHeight: `${this.circleSize}px`,
        transform: `rotate(${this.circleAngle}deg)`,
      };
    },
  },

  components: {
    TogglePurple,
    Circle,
    CircleColor,
    CircleProperty,
  },
};
</script>

<style scoped></style>
