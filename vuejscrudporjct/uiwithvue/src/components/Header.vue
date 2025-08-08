<script setup>
const showAlert = () => {
  alert("Button clicked!");
};
</script>

<template>
  <div id="abs" class="dmeo">hellow world</div>
  <h1>
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, voluptatibus.
  </h1>
  <button @click="showAlert()">Click me</button>
  <img src="../ /logo.svg" width="200px" height="100px" alt="" />
</template>

<style scoped>
h1 {
  background-color: aqua;
}
#abs {
  font-style: oblique;
}
.dmeo {
  background-color: violet;
}
</style>
