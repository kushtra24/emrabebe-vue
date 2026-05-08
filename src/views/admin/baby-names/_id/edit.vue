<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-12">
        <h3 class="col-3">Edit Baby Name</h3>
        <hr>
      </div>
    </div>
    <baby-names-form></baby-names-form>
  </div>
</template>

<script>
    export default {
      name: 'edit-baby-names',
      layout: 'adminPanel',
      middleware: "admin",

    }
</script>

<style scoped>

</style>
