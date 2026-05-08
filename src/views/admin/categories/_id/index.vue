<template>

  <div class="container">
    <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> icon="gear" class="fa-spin" />

    <div v-if="!loading" class="table-content">
      <h1>{{ category.title }}</h1>
      <table class="table">
        <tbody>
          <tr>
            <td><strong>Id</strong></td>
            <td>{{ category.id }}</td>
          </tr>
          <tr>
            <td><strong>Titulli</strong></td>
            <td>{{ category.title }}</td>
          </tr>
          <tr>
            <td><strong>Përshkrimi</strong></td>
            <td>{{ category.description }}</td>
          </tr>
          <tr>
            <td><strong>Data e krijimit</strong></td>
            <td>{{ category.created_at }}</td>
          </tr>
        </tbody>
      </table>
      <div class="buttons-btn">
        <router-link class="btn btn-dark" :to="`/admin/categories/${id}/edit`">Përditso</router-link>
        <a class="btn btn-red" @click="showDeleteModal = true">Fshij</a>
      </div>
    </div>

    <!-- delete modal -->
    <delete-modal model="categories" title="Category" :urlId="id" :showDeleteModal="showDeleteModal"></delete-modal>
  </div>
</template>

<script>
export default {
  name: "category-details",
  layout: "adminPanel",
  middleware: "auth",

  data() {
    return {
      id: this.$route.params.id,
      category: {},
      loading: false,
      showDeleteModal: false
    };
  },


  fetch() {
    this.loading = true;
    const url = "/api/categories/";
    this.$axios
      .get(url + this.id)
      .then(res => {
        this.loading = false;
        this.category = res.data;
        console.log(this.category);
      })
      .catch(err => {
        this.loading = false;
        console.log("This is an error ", err);
      });
  }
};
</script>
