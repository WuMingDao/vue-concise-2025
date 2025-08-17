// ["Vue", "React", "Nuxt", "NextJS", "Node", "NestJS", "React Native", "Electron", "Rust"]

const { createApp } = Vue;

createApp({
  data() {
    return {
      todoArray: [
        { value: "Vue", isCompleted: false },
        { value: "React", isCompleted: false },
      ],
      inputText: "",
    };
  },

  methods: {
    addTodo() {
      if (!this.inputText.trim().length) {
        alert("Please enter todo text");
        this.inputText = "";
        return;
      }

      this.todoArray.push({ value: this.inputText, isComplete: false });
      this.inputText = "";
    },

    removeTodo(removeIdx) {
      this.todoArray = this.todoArray.filter((_todo, idx) => idx !== removeIdx);
    },

    completeTodo(completeIdx) {
      this.todoArray = this.todoArray.map((todo, idx) => {
        if (idx === completeIdx) {
          return {
            ...todo,
            isCompleted: true,
          };
        }

        return todo;
      });
    },
  },
}).mount("#app");
