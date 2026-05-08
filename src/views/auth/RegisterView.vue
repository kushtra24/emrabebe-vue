<template>
  <div id="login">
    <div class="login-container">
      <div class="form-signin">
        <logoComponent />
        <p class="error-message" v-if="errorMessage"> {{ errorMessage }}</p>

        <div class="login-form-wrapper">
          <div class="login-title">
            <h4>{{ $t('register') }}</h4>
            <div class="sep"></div>
          </div>
          <form @submit.prevent="createAccount()">

            <div class="form-group">
              <label for="inputName" class="sr-only">{{ $t('name') }}</label>
              <input type="text" v-model="createAccountForm.name" @focus="hideErrorMessage" id="inputName"
                class="form-control" :placeholder="$t('name')" required="true" autofocus="true">
            </div>
            <div class="form-group">
              <label for="inputEmail" class="sr-only">{{ $t('email') }}</label>
              <input type="email" v-model="createAccountForm.email" @focus="hideErrorMessage" id="inputEmail"
                class="form-control" :placeholder="$t('email')" required="true">
            </div>

            <div class="input-group mb-3">
              <label for="inputPassword" class="sr-only">{{ $t('password') }}</label>
              <input v-model="createAccountForm.password" @focus="hideErrorMessage"
                :type="[showPassword === true ? 'text' : 'password']" :class="{ 'is-invalid': isValid }"
                id="inputPassword" class="form-control" :placeholder="$t('password')" required="true">
              <div class="input-group-append">
                <span class="input-group-text" @click="toggleShowPassword" :text="$t('showPassword')">
                  <font-awesome-icon icon="eye-slash" />
                </span>
              </div>
            </div>

            <div class="input-group mb-3">
              <label for="inputRetypePassword" class="sr-only">{{ $t('retypePassword') }}</label>
              <input v-model="createAccountForm.retypePassword" @focus="hideErrorMessage"
                :type="[showPassword ? 'text' : 'password']" :class="{ 'is-invalid': isValid }" id="inputRetypePassword"
                class="form-control" :placeholder="$t('retypePassword')" required="">
            </div>

            <button class="btn btn-lg btn-success btn-block" type="submit">
              {{ $t('register') }}
              <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" />
            </button>
          </form>
        </div>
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
const createAccountForm = ref<any>({
  name: '',
  email: '',
  password: '',
  retypePassword: '',
  locale: locale.value
})
const loading = ref<boolean>(false)
const errorMessage = ref<string>('')
const isValid = ref<boolean>(false)
const showPassword = ref<boolean>(false)
const focused = ref<boolean>(false)

async function createAccount() {
  loading.value = true;
  if (!createAccountForm.value.password.match(/^.{6,}$/)) {
    errorMessage.value = 'password must be 6 characters or longer';
    isValid.value = true;
  }
  if (createAccountForm.value.password !== createAccountForm.value.retypePassword) {
    errorMessage.value = 'Passwords do not match';
    isValid.value = true;
  } else {
    await store.dispatch('users/' + 'SET_USER_EMAIL', createAccountForm.value.email);
    await axiosClient.get('sanctum/csrf-cookie');
    await axiosClient.post('register', createAccountForm.value)
      .then(() => {
        loading.value = false;
        router.push("registrationSuccess");
      })
      .catch(err => {
        loading.value = false;
        switch (err.response.data.status) {
          case 422:
            errorMessage.value = 'incorrect credentials';
            break;
          case 500:
            errorMessage.value = 'Server is not responding please try later';
            break;
          case 403:
            errorMessage.value = 'User not verified, please check your email';
            break;
          default:
            errorMessage.value = 'Something went wrong, this user could be already registered';
            break;
        }
      });
  }
}
function hideErrorMessage() {
  errorMessage.value = '';
  focused.value = true;
}

function toggleShowPassword() {
  showPassword.value = !showPassword.value;
}
</script>

<style scoped lang="scss">
.emra-bebe-logo {
  width: 300px;
  display: block;
  margin: auto auto 35px;
}

.hide {
  display: none;
}
</style>
