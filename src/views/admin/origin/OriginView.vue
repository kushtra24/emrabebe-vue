<template>
  <div class="container admin-origin-index">
    <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> icon="gear" class="fa-spin" />
    <div v-if="!loading" class="table-content">
      <h1>
        <strong>Origins</strong>
      </h1>
      <router-link to="/admin/origin/create" class="btn btn-dark">Create Origin</router-link>
      <hr />
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Id</th>
            <th>Slug</th>
            <th>Name</th>
            <th>Name AL</th>
            <th>Name DE</th>
            <th>native</th>
            <th>Active</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="origin in origins" :key="origin.id">
            <th scope="row">{{ origin.id }}</th>
            <td>{{ origin.slug }}</td>
            <td>{{ origin.name }}</td>
            <td>{{ origin.name_al }}</td>
            <td>{{ origin.name_de }}</td>
            <td>{{ origin.native }}</td>
            <td>{{ origin.active }}</td>
            <td><router-link :to="{ path: '/admin/origin/' + origin.id }" class="btn btn-default"> Edit </router-link>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: "origin",
  layout: "adminPanel",
  middleware: "auth",

  data() {
    return {
      origins: [],
      loading: false,
    };
  },
  fetch() {
    this.loading = true;
    const url = "/api/origins";
    debugger
    this.$axios.get(url)
      .then(result => {
        this.loading = false;
        this.origins = result.data;
      })
      .catch(err => {
        this.loading = false;
        console.log('error --> ', err);
      });
  },

}
</script>

<style scoped></style>
