<template>
  <div class="registration-success">
    <div class="message">
      <h1>{{ $t('resetPasswordSuccess') }}</h1>
      <div><router-link v-if="!user" class="btn btn-brand" :to="localePath('/auth/login')">{{ $t('goToLogin')
          }}</router-link></div>
      <!--    <p>{{$t('weHaveSendYouAnEmail')}}</p>-->
    </div>
  </div>
</template>

<script>
export default {
  layout: 'blank',
  middleware: ['guest'],
}
</script>
