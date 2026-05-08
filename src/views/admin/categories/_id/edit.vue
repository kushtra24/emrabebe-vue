<template>
  <div class="container">
    <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> icon="gear" class="fa-spin" />
    <div v-if="!loading" class="table-content">
      <div class="alert alert-success" v-if="editmsg"> Category Edited Successfully</div>
      <h1>
        <strong>Edit Category</strong>
      </h1>
      <hr />
      <form @submit.prevent="editCategory">
        <div class="row">
          <div class="col-md-8">
            <div class="form-group">
              <input type="text" class="form-control" placeholder="Titulli i kategorisë" v-model="category.title" />
            </div>
          </div>
          <div class="col-md-8">
            <div class="form-group">
              <input type="text" class="form-control" placeholder="Përshkrimi" v-model="category.description" />
            </div>
          </div>
          <div class="col-md-8">
            <div class="form-group">
              <input type="number" class="form-control" placeholder="Article Id" v-model="category.article_id" />
            </div>
          </div>
        </div>
        <button type="submit" class="btn btn-dark">Save</button>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: "edit-category",
  layout: "adminPanel",
  middleware: "auth",

  data() {
    return {
      id: this.$route.params.id,
      category: {},
      editmsg: false,
      loading: false
    };
  },
  methods: {
    editCategory() {
      const url = process.env.baseUrl + "/api/categories/";
      this.$axios
        .put(url + this.id, this.category)
        .then(() => {
          this.editmsg = true;
        })
        .catch(err => {
          console.log("not success");
        });
    }
  },
  fetch() {
    this.loading = true;
    const url = process.env.baseUrl + "/api/categories/";
    this.$axios
      .get(url + this.id)
      .then(rez => {
        this.loading = false;
        this.category = rez.data;
      })
      .catch(err => {
        this.loading = false;
        console.log(err);
      });
  }
};
</script>
