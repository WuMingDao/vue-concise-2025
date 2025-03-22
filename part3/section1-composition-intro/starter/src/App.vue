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
import TogglePurple from "./components/TogglePurple.vue";
import Circle from "./components/Circle.vue";
import CircleColor from "./components/CircleColor.vue";
import CircleProperty from "./components/CircleProperty.vue";

export default {
  data() {
    return {
      isPurple: false,
      circleColor: "",
      circleSize: 200,
      circleAngle: 0,
    };
  },

  methods: {
    togglePurple() {
      console.log("togglePurple ");
      this.isPurple = !this.isPurple;
    },

    changeCircleSize(value) {
      this.circleSize = value;
    },

    changeCircleRotate(value) {
      this.circleAngle = value;
    },

    changeCircleColor(value) {
      this.circleColor = value;
    },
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
