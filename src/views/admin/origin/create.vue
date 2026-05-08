<template>
  <div class="container">
    <h1>
      <strong>Create Origins</strong>
    </h1>
    <hr />
    <form @submit.prevent="submitForm">
      <div class="row">
        <div class="col-md-8">
          <div class="form-group">
            <label for="title"> Titulli i kategorisë </label>
            <input
              type="text"
              class="form-control"
              v-model="category.title"
              id="title"
            />
          </div>
        </div>
        <div class="col-md-8">
          <div class="form-group">
            <label for="description"> Përshkrimi </label>
            <textarea
              type="text"
              class="form-control"
              v-model="category.description"
              id="description"
              rows="3"
            ></textarea>
          </div>
        </div>
        <div class="col-md-8">
          <div class="form-group">
            <label for="articleID">Id e artikullit</label>
            <input
              type="number"
              class="form-control"
              id="articleID"
              v-model="category.article_id"
            />
          </div>
        </div>
      </div>
      <button type="submit" class="btn btn-dark">Krijo</button>
    </form>
  </div>
</template>

<script>
export default {
  name: "create-categories",
  layout: "adminPanel",
  middleware: "auth",

  data() {
    return {
      category: {}
    };
  },

  methods: {
    submitForm() {
      const url = process.env.baseUrl + "/api/categories";
      this.$axios
        .post(url, this.category)
        .then(result => {
          this.$router.push("/admin/categories/");
        })
        .catch(err => {
          console.log("not success");
        });
    }
  }
};
</script>
