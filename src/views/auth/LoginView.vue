<template>
  <div id="login">
    <div class="login-container">
      <div class="form-signin">
        <logoComponent />
        <p class="alert alert-danger" v-if="errorMessage">{{ errorMessage }}</p>

        <div class="login-form-wrapper">
          <div class="login-title">
            <h4>{{ locale.t('login') }}</h4>
            <div class="sep"></div>
          </div>

          <form @submit.prevent="login">
            <div class="form-group">
              <label for="inputEmail" class="sr-only">{{ locale.t('email') }}</label>
              <input type="email" v-model="loginForm.email" @focus="hideErrorMessage" id="inputEmail"
                class="form-control" :placeholder="locale.t('email')" required="true" autofocus="true">
            </div>
            <div class="form-group">
              <label for="inputPassword" class="sr-only">{{ locale.t('password') }}</label>
              <input type="password" v-model="loginForm.password" @focus="hideErrorMessage" id="inputPassword"
                class="form-control" :placeholder="locale.t('password')" required="true">
            </div>

            <button class="btn btn-lg btn-success btn-block" type="submit">
              <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" />
              {{ locale.t('login') }}
            </button>

            <router-link :to="{ name: 'register' }" class="btn btn-lg btn-outline-success btn-block">{{
          locale.t('register') }}</router-link>
            <router-link :to="{ name: 'forgotPassword' }">{{ locale.t('forgetPassword') }}?</router-link>
          </form>
        </div>

      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from "vue";
import { useI18n } from 'vue-i18n'
import LogoComponent from '@/components/LogoComponent.vue'
import axiosClient from 'axiosClient';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex'
const store = useStore();

const router = useRouter();

const locale = useI18n();
const loginForm = ref<any>({
  email: '',
  password: ''
})
const errorMessage = ref<string>('')
const loading = ref<boolean>(false)
const loginError = ref<boolean>(false)

async function login() {
  loading.value = true
  try {
    await store.dispatch('users/LOGIN_USER', {
      email: loginForm.value.email,
      password: loginForm.value.password //bcrypt.hashSync(, 12)
    });
    loading.value = false;
    router.push({ name: 'profile' });
  } catch (error) {
    console.error('Login failed:', error)
    loading.value = false;
  }
}

const hideErrorMessage = () => {
  errorMessage.value = false;
}
</script>

<style scoped lang="scss">
.emra-bebe-logo {
  width: 300px;
  display: block;
  margin: auto auto 35px;
}
</style>
