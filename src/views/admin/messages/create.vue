<template>
  <div class="container">
    <form @submit.prevent="submitForm">

      <div class="row">

        <div class="col-md-8">
          <div class="form-group">
            <input type="text" class="form-control" placeholder="Emri" v-model="message.firstName">
          </div>
        </div>

        <div class="col-md-8">
          <div class="form-group">
            <input type="text" class="form-control" placeholder="Mbiemri" v-model="message.lastName">
          </div>
        </div>

        <div class="col-md-8">
          <div class="form-group">
            <label for="description"> Email </label>
            <input type="email" class="form-control" placeholder="Email" v-model="message.email">
          </div>
        </div>

        <div class="col-md-8">
          <div class="form-group">
            <label for="meaning"> Mesazhi </label>
            <textarea v-model="message.message" class="form-control" id="message" rows="3" ></textarea>
          </div>
        </div>
      </div>
          <button type="submit" class="btn btn-primary">Create</button>
    </form>
    <hr>


  </div>
</template>

<script>
export default {
  name: "create-messages",
  layout: "adminPanel",
  middleware: "auth",

  data() {
    return {
      message: {}
    };
  },

  methods: {

    submitForm() {
      const url = process.env.baseUrl + "/api/messages";
      this.$axios
        .post(url, this.message)
        .then(result => {
          this.$router.push("/admin/messages/");
        })
        .catch(err => {
          console.log("not success");
        });
    }
  }
};
</script>
