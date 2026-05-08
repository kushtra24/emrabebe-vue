<template>
  <div class="forgot-password">
    <div class="form-wrapper">
      <logoComponent />
      <div class="login-form-wrapper">
        <div class="login-title">
          <h4>{{ $t('forgetPassword') }}</h4>
          <div class="sep"></div>
        </div>
        <p class="alert alert-danger" v-if="errorMessage">{{ $t('wrongCredentials') }}</p>

        <form @submit.prevent="resetPassword()">
          <!-- <p class="error-message">{{  errorMessage }}</p> -->

          <div class="form-group">
            <label for="inputEmail" class="sr-only">{{ $t('email') }}</label>
            <input type="email" v-model="email" @focus="hideErrorMessage" id="inputEmail" class="form-control"
              :placeholder="$t('email')" autofocus="true">
          </div>

          <button class="btn btn-lg btn-brand btn-block" type="submit">{{ $t('send') }}
            <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" />
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import logoComponent from '@/components/LogoComponent.vue'
import { ref } from "vue";
import axiosClient from 'axiosClient';
import { useStore } from 'vuex'
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n'


const { locale } = useI18n();
const store = useStore();
const router = useRouter();

const email = ref<string>('')
const errorMessage = ref<string>('')
const loading = ref<boolean>(false)

async function resetPassword() {
  loading.value = true;

  await store.dispatch('users/' + 'SET_USER_EMAIL', email.value);
  await axiosClient.get('/sanctum/csrf-cookie');
  await axiosClient.post('api/forgot', { email: email.value, locale: locale.value })
    .then(() => {
      loading.value = false;
      router.push('resetPasswordNotice');
    })
    .catch((err) => {
      loading.value = false;
      switch (err.response.data.status) {
        case 404:
          errorMessage.value = 'Email not found';
          break;
        case 500:
          errorMessage.value = 'Server is not responding please try later';
          break;
        default:
          errorMessage.value = 'Something went wrong';
          break;
      }
    })
}
function hideErrorMessage() {
  errorMessage.value = false;
}
</script>

<style scoped>
.hide {
  display: none;
}
</style>
