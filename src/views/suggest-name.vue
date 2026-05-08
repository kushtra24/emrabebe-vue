<template>
  <div id="suggest-name">
    <top-nav />
    <div class="login-container">
      <div class="form-signin">
        <!-- <p class="error-message">{{  errorMessage }}</p> -->
        <logo />
        <div> <font-awesome-icon v-if="pageLoading" fas icon="cog" class="fa-spin"></font-awesome-icon></div>
        <div class="login-form-wrapper" v-if="!pageLoading">
          <div>
            <div class="login-title">
              <h4 v-if="suggest_change">{{ $t('suggestChange') }}</h4>
              <h4 v-else>{{ $t('suggestName') }}</h4>
              <div class="sep"></div>
            </div>

            <p class="alert alert-danger" v-if="errorMessage">{{ errorMessage }}</p>
            <div class="name-details">
              <p>{{ $t('name') }}: {{ form.name }}</p>
              <p>{{ $t('gender') }} <span>{{ $t(gender) }}</span></p>
              <p>{{ $t('origin') }} <span v-for="origin in form.origins" :key="origin.id"> {{ origin.name }}</span></p>
              <p>{{ $t('meaning') }} {{ form.meaning }}</p>
            </div>
          </div>
          <div>
            <form @submit.prevent="submitName">
              <div class="form-group">

                <label for="inputMeaning" class="">{{ $t('WhatDoYouWantToChange') }}</label>
                <textarea v-model="form.meaning" id="inputMeaning" class="form-control"> </textarea>
              </div>
              <button class="btn btn-lg btn-success btn-block" type="submit">
                <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> fas icon="cog"
                class="fa-spin"></font-awesome-icon>
                {{ $t('suggestName') }}
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "suggestName",
  layout: 'blank',

  data() {
    return {
      form: {
        name: '',
        gender_id: '',
        origin_id: '',
        meaning: '',
      },
      id: this.$route.query.id,
      suggest_change: false,
      errorMessage: '',
      loading: false,
      originChosen: true,
      pageLoading: true,
    }
  },

  created() {
    this.suggest_change = this.$route.query.suggest_change;
  },

  computed: {
    ...mapGetters({
      origins: 'babyNames/origins',
    }),

    gender() {
      if (this.form.gender_id === 0) {
        return 'male'
      } else if (this.form.gender_id === 1) {
        return 'female'
      } else if (this.form.gender_id === 2) {
        return 'neutral'
      } else {
        return 'NA'
      }
    }
  },

  fetch() {
    // suggest a change
    if (this.id) {
      const url = "/api/baby-names/";
      this.$axios.get(url + this.id)
        .then((res) => {
          this.form = res.data;
          this.pageLoading = false;
          console.log(this.form);
        })
        .catch((err) => {
          console.error('Local error: ', err);
        })
    } else {
      // suggest a new name
      this.pageLoading = false;
    }
  },

  methods: {
    submitName() {
      this.loading = true;
      const url = "/api/suggest-names";
      this.$axios.get('/sanctum/csrf-cookie');
      this.$axios.post(url, { name: this.form.name, gender: this.form.gender_id, origin_id: this.form.origin_id, meaning: this.form.meaning, suggest_change: this.suggest_change })
        .then(() => {
          this.$router.push('/suggest-thanks');
        })
        .catch((err) => {
          switch (err.response?.status) {
            case 422:
              this.errorMessage = 'Name Already Exists';
              this.loading = false;
              break;
            case 500:
              this.errorMessage = 'Ky Emer Ekziston Provo tjeter';
              this.loading = false;
              break;
            case 403:
              this.errorMessage = 'User not verified, please check you email';
              this.loading = false;
              break;
            default:
              this.errorMessage = `Something went wrong, try again later ${err}`;
              this.loading = false;
              break;
          }
        })
    },

    hideErrorMessage() {
      this.errorMessage = false;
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

    updateOrigin(e) {
      if (this.form.origin === 'other') {
        this.form.origin = '';
        this.originChosen = false;
      } else {
        this.originChosen = true;
      }
    },

  } // end of methods

}
</script>

<style scoped></style>
