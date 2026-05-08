<template>
  <div class="container">
    <h3> EDIT </h3>
    <hr />
    <form @submit.prevent="submitForm">
      <div class="form-group">
        <label for="name" class="">Emri</label>
        <input type="text" v-model="form.name" id="name" class="form-control" placeholder="Emri" required=""
          autofocus="true">
      </div>

      <div class="d-flex justify-content-center mt-3 mx-auto">
        <div class="form-check form-check-inline">
          <input v-model="form.gender" class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1"
            value="1" required>
          <label class="form-check-label" for="inlineRadio1">Vajzë</label>
        </div>
        <div class="form-check form-check-inline">
          <input v-model="form.gender" class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2"
            value="2" required>
          <label class="form-check-label" for="inlineRadio2">Djalë</label>
        </div>
      </div>

      <div class="form-group">
        <label for="name" class="">Origin - </label>
        <span> {{ form.origin }}</span>
        <select @click="getOrigins" v-model="form.origin" class="form-select form-control">
          <option v-if="origins">Trojet Shqiptare</option>
          <option v-if="origins" v-for="(item, index) in origins" :key="index" :value="item.id">
            {{ item.native }} ({{ item.name }})
          </option>
          <option v-if="origins" value="other">Tjerë</option>
        </select>
      </div>

      <div class="form-group">
        <label for="inputMeaning" class="">Dëmëthenja</label>
        <textarea v-model="form.meaning" id="inputMeaning" class="form-control"> </textarea>
      </div>
      <button class="btn btn-lg btn-success btn-block" type="submit">
        <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> fas icon="cog"
        class="fa-spin"></font-awesome-icon>
        Update
      </button>
    </form>

  </div>

</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "edit-message",
  layout: "adminPanel",
  middleware: "auth",
  data() {
    return {
      id: this.$route.params.id,
      form: {
        name: '',
        gender: '',
        origin: '',
        meaning: '',
      },
      // origins: {},
      loading: false
    }
  },

  computed: {
    ...mapGetters({
      origins: 'babyNames/origins',
    }),
  },

  methods: {
    back() {
      this.$router.push("/admin/messages/");
    },
    submitForm() {
      const url = "api/suggest-names/";
      this.$axios.put(url + this.id, this.form)
        .then(() => {
        })
        .catch((err) => {
          console.log(err);
        })
    },

    getOrigins() {
      if (this.origins?.length > 0) {
        return
      }

      this.loading = true;
      this.$store.dispatch('babyNames/' + 'FETCH_ORIGINS')
        .then(() => {
          this.loading = false;
        })
        .catch((err) => {
          console.log('err --> ', err);
        });

    },

  }, // methods end

  fetch() {
    this.loading = true;
    const url = "/api/suggest-names/";
    this.$axios.get(url + this.id)
      .then(result => {
        this.loading = false;
        console.log('resutls id --> ', result.data);
        this.form = result.data;
      })
      .catch(err => {
        this.loading = false;
        console.log('error --> ', err);
      });
  },

}


</script>
