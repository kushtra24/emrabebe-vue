<template>
  <div class="container">
    <h1>First Name {{ message.firstName }}</h1>
    <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> icon="gear" class="fa-spin" />
    <div class="table">
      <tbody>
        <tr>
          <td>Id</td>
          <td>{{ message.id }}</td>
        </tr>
        <tr>
          <td>First Name</td>
          <td>{{ message.firstName }}</td>
        </tr>
        <tr>
          <td>Last Name</td>
          <td>{{ message.lastName }}</td>
        </tr>
        <tr>
          <td>Email</td>
          <td>{{ message.email }}</td>
        </tr>
        <tr>
          <td>Message</td>
          <td>{{ message.message }}</td>
        </tr>
        <tr>
          <td>Created At</td>
          <td>{{ message.created_at }}</td>
        </tr>
        <tr>
          <td>Updated At</td>
          <td>{{ message.updated_at }}</td>
        </tr>
        <tr>
          <td>
            <router-link :to="`/admin/messages/${id}/edit`" class="btn btn-blue">EDIT</router-link>
          </td>
          <td>
            <a class="btn btn-dark" @click="showDeleteModal = true">Delete </a>
          </td>
        </tr>
      </tbody>
    </div>
    <delete-modal model="messages" title="Message" :urlId="id" :showDeleteModal="showDeleteModal"></delete-modal>
  </div>
</template>

<script>
export default {
  name: "message-details",
  layout: "adminPanel",
  middleware: "auth",
  data() {
    return {
      id: this.$route.params.id,
      message: {},
      loading: false,
      showDeleteModal: false
    }
  },

  fetch() {
    this.loading = true;
    const url = process.env.baseUrl + "/api/messages/";
    this.$axios.get(url + this.id)
      .then((res) => {
        this.loading = false;
        this.message = res.data;
        console.log(this.message);
      })
      .catch((err) => {
        this.loading = false;
        console.log(err);
      })
  }


}
</script>
