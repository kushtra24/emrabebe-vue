<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-12">
        <h3 class="col-3">Create Baby Name</h3>
        <hr>
      </div>
    </div>
    <baby-names-form></baby-names-form>
  </div>
</template>

<script>
  export default {
    name: 'create-baby-names',
    layout: 'adminPanel',
    middleware: "admin",

    // beforeCreate() {
    //   this.$store.commit('articles/RESET_ARTICLE')
    // }

  }
</script>
