const { createApp } = Vue;

const app = {
  data() {
    return {
      textColor: "red-text",
    };
  },
};

createApp(app).mount("#app");
