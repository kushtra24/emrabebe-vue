<template>
<div class="registration-success">
  <div class="message">
    <h1>{{$t('successfullyRegistered')}}</h1>
    <p>{{$t('emailRegistrationSend', [EMail])}}</p>
  </div>
</div>
</template>

<script>
  import {mapGetters} from "vuex";

  export default {
    layout: 'blank',
    middleware: ['guest'],

    computed: {
      ...mapGetters({
        EMail: 'users/userEmail',
      }),
    },

  }
</script>
