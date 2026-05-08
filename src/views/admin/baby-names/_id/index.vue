<template>
  <div class="container">
    <h1>Name {{ babyName.name }}</h1>

    <table class="table">
      <tbody>
        <tr>
          <td>Id</td>
          <td>{{ babyName.id }}</td>
        </tr>
        <tr>
          <td>name</td>
          <td>{{ babyName.name }}</td>
        </tr>
        <tr>
          <td>Gender</td>
          <td>{{ babyName.gender_id }}</td>
        </tr>
        <tr>
          <td>Origin</td>
          <td v-for="origin in babyName.origins">{{ origin.name || "Nuk u gjet" }}</td>
        </tr>
        <tr>
          <td>Meaning</td>
          <td>{{ babyName.meaning }}</td>
        </tr>
        <tr>
          <td>Description</td>
          <td>{{ babyName.description }}</td>
        </tr>
        <tr>
          <td>Created at</td>
          <td>{{ babyName.created_at }}</td>
        </tr>
        <tr>
          <td>Updated at</td>
          <td>{{ babyName.updated_at }}</td>
        </tr>
      </tbody>
    </table>
    <router-link class="btn btn-blue" :to="`/admin/baby-names/${id}/edit`">Edit User</router-link>
    <a class="btn btn-red" @click="showDeleteModal = true">Delete Name</a>

    <delete-modal model="baby-names" title="Babay Name" :urlId="id" :showDeleteModal="showDeleteModal"></delete-modal>
  </div>
</template>

<script>
export default {
  name: "baby-name-details",
  layout: "adminPanel",
  middleware: "auth",

  data() {
    return {
      id: this.$route.params.id,
      babyName: {
        origins: {}
      },
      showDeleteModal: false,
    }
  },

  fetch() {
    const url = "/api/baby-names/";
    this.$axios.get(url + this.id)
      .then((res) => {
        this.babyName = res.data;
      })
      .catch((err) => {
        console.log('sharra: ', err);
      })
  },


}
</script>

<style scoped></style>
