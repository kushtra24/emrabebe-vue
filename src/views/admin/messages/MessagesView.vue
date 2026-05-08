<template>
  <div class="container">
    <div>
      <h1>Messages</h1>
      <router-link to="/admin/messages/create" class="btn btn-dark"> Create Message </router-link>
      <hr>
      <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> icon="gear" class="fa-spin" />
      <table v-if="!loading" class="table table-striped">
        <thead>
          <tr>
            <th>Id</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Message</th>
            <th>Created At</th>
            <th>Updated at</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="message in mesazhet" :key="message.id">
            <td>{{ message.id }}</td>
            <td><router-link :to="{ path: '/admin/messages/' + message.id }">{{ message.firstName }}</router-link></td>
            <td>{{ message.lastName }}</td>
            <td>{{ message.email }}</td>
            <td>{{ message.message.substring(0, 40) }}...</td>
            <td>{{ message.created_at }}</td>
            <td>{{ message.updated_at }}</td>

          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: "message",
  layout: "adminPanel",
  middleware: "auth",

  data() {
    return {
      mesazhet: [],
      loading: false
    }
  },

  methods: {
    deleteItem(index) {
      this.message.delete(index, 1);
    }
  },


  fetch() {
    this.loading = true;
    const url = process.env.baseUrl + "/api/messages";
    this.$axios.get(url)
      .then((result) => {
        this.loading = false;
        this.mesazhet = result.data;
      })
      .catch((err) => {

        this.loading = false;
        if (err.response.data.message === 'Unauthenticated.') {
          this.$auth.logout();
        }
      })


  },



}

</script>
