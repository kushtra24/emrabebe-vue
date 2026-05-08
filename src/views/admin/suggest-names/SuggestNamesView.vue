<template>
  <div class="container">
    <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> icon="gear" class="fa-spin" />
    <div class="alert alert-danger" role="alert" v-if="errorMessage">
      {{ errorMessage }}
    </div>
    <div v-if="!loading" class="table-content">
      <h1>
        <strong>Name Suggested</strong>
      </h1>
      <hr />
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>gender</th>
            <th>Origin</th>
            <th>Meaning</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="name in names" :key="name.id">
            <th scope="row">{{ name.id }}</th>
            <td>{{ name.name }}</td>
            <td>{{ name.gender }}</td>
            <td>{{ name.origin }} <font-awesome-icon v-if="name.origin.length > 2" fas icon="exclamation-triangle"
                title="Needs editing"></font-awesome-icon></td>
            <td>{{ name.meaning }}</td>
            <td>
              <button class="btn btn-success" :disabled="name.origin.length > 2" v-if="name.approved === 0"
                @click.prevent="approve(name, name.id)">Approve</button>
              <font-awesome-icon v-if="name.approved === 1" fas icon="clipboard-check"
                title="approved"></font-awesome-icon>
              <button class="btn btn-red" @click="destroy(name.id)">Delete</button>
              <router-link :to="`/admin/suggest-names/${name.id}/edit`" class="btn btn-blue">EDIT</router-link>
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
      names: [],
      loading: false,
      errorMessage: ''
    };
  },
  fetch() {
    this.loading = true;
    const url = "/api/suggest-names";
    this.$axios.get(url)
      .then(result => {
        this.loading = false;
        this.names = result.data;
      })
      .catch(err => {
        this.loading = false;
        console.log('error --> ', err);
      });
  },

  methods: {
    async approve(payload, id) {

      let newPayload = {
        name: payload.name,
        gender_id: payload.gender,
        origin_id: payload.origin,
        meaning: payload.meaning,
        approved: 1
      };

      const url = "/api/suggest-names/";
      await this.$axios.post(url + id, newPayload)
        .then(() => {
          console.log('success');
        })
        .catch((err) => {
          switch (err.response.status) {
            case 422:
              this.errorMessage = `Name Already Exists ${err.response.data.message}`;
              this.loading = false;
              break;
            case 500:
              this.errorMessage = `Server is not responding please try later ${err.response.data.message}`;
              this.loading = false;
              break;
            case 403:
              this.errorMessage = 'User not verified, please check you email';
              this.loading = false;
              break;
            default:
              this.errorMessage = 'Something went wrong, try again later';
              this.loading = false;
              break;
          }
        })
    },

    async destroy(id) {
      const url = "/api/suggest-names/";

      await this.$axios.delete(url + id)
        .then((id) => {
          const projectIndex = this.names.findIndex(p => p.id === id);
          this.names.splice(projectIndex, 1)
        })
        .catch((err) => {
          console.log('error -->', err);
        });
    }
  } // end of methods

}
</script>

<style scoped></style>
