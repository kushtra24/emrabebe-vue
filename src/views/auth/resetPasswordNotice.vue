<template>
<div class="registration-success">
  <div class="message">
    <img src="https://cdn.dribbble.com/users/1551941/screenshots/6346538/thankyoudribble.gif" alt="Email" width="300">
    <h1>{{$t('checkYourEmail')}}</h1>
    <p>{{$t('weHaveSendYouAnEmail', [EMail] )}}</p>
    <button @click="sendEmailAgain" class="btn btn-brand">{{$t('sendEmailAgain')}}</button>
  </div>
</div>
</template>

<script>
  import {mapGetters} from "vuex";

  export default {
    layout: 'blank',
    middleware: ['guest'],

    data() {
      return {
        // EMail: null,
        something: 'somthing'
      }
    },

    computed: {
      ...mapGetters({
        EMail: 'users/userEmail',
      }),
    },

    methods: {
      async sendEmailAgain() {
        await this.$axios.get('/sanctum/csrf-cookie');
        await  this.$axios.post('api/forgot', {email: this.EMail, locale: this.$i18n.locale})
      }
    }
  }
</script>
