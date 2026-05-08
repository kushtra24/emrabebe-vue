<template>
  <div class="container">
    <h1 class="dashboard">Ads</h1>
    <hr>

    <div class="ad-container">
      <h3>title</h3>
      <input type="text">
    </div>

  </div>
</template>

<script>
  export default {
    name: 'Dashboard',
    layout: 'adminPanel',
    middleware: "auth"
  }
</script>
