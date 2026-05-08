<template>
  <div class="container">
    <h3> EDIT </h3>
    <hr/>
    <form @submit.prevent="submitForm">
      <div class="row">
        <div class="col-md-8">
          <div class="form-group">
            <input type="text" class="form-control" placeholder=" Emri" v-model="message.firstName"/>
          </div>
        </div>
        <div class="col-md-8">
          <div class="form-group">
          <input type="text" class="form-control" placeholder="Mbiemri" v-model="message.lastName"/>
          </div>
        </div>
        <div class="col-md-8">
          <div class="form-group">
           <input type="email" class="form-control" placeholder=" Email" v-model="message.email"/>
          </div>
        </div>
         <div class="col-md-8">
          <div class="form-group">
           <label for="meaning"> Mesazhi </label>
           <textarea v-model="message.message" class="form-control" id="message" rows="3" ></textarea>
          </div>
        </div>
      </div>
      <button type="submit" class="btn btn-primary" @click="back()">EDIT</button>
    </form>
  </div>

</template>

<script>
 export default {
        name: "edit-message",
        layout: "adminPanel",
        middleware: "auth",
    data() {
          return {
            id: this.$route.params.id,
            message: {},
          }
      },
      methods: {
        back(){
          this.$router.push("/admin/messages/");
        },
      submitForm() {
        const url = process.env.baseUrl + "/api/messages/";
            this.$axios.put(url + this.id, this.message)
                  .then(() => {
                  })
                  .catch((err) => {
                      console.log(err);
                  })
              }
          },

       fetch() {
          const url = process.env.baseUrl + "/api/messages/";
          this.$axios.get(url + this.id)
          .then((res) => {
              this.message = res.data;
              console.log(this.message);

            })
            .catch((err) => {

              console.log( err);
            })
      }

    }


</script>
