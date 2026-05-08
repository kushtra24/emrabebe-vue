<template>
  <div class="reset-password">
    <div class="form-wrapper">

      <logo />
      <div class="login-form-wrapper">
        <div class="login-title">
          <h4>{{$t('resetPassword')}}</h4>
          <div class="sep"></div>
        </div>

        <p class="alert alert-danger" v-if="errorMessage">{{ errorMessage }}</p>
<!--        <p class="alert alert-danger" v-if="errorMessage">{{$t('wrongCredentials')}}</p>-->

      <form @submit.prevent="resetPassword">
        <div class="input-group mb-3">
          <label for="inputPassword" class="sr-only">{{$t('password')}}</label>
          <input type="password" v-model="reset.password" @focus="hideErrorMessage" :type="[showPassword ? 'text' : 'password']" :class="{'is-invalid': isValid }" id="inputPassword" class="form-control" :placeholder="$t('newPassword')" required="true">
          <div class="input-group-append">
                  <span class="input-group-text" @click="showPassword = !showPassword" :text="$t('showPassword')">
                    <font-awesome-icon far :icon="showPassword ? 'eye' : 'eye-slash'" />
                  </span>
          </div>
        </div>

        <div class="input-group mb-3">
          <label for="inputConfirmation" class="sr-only">{{$t('password')}}</label>
          <input type="password" v-model="reset.password_confirmation" @focus="hideErrorMessage" :type="[showPassword ? 'text' : 'password']" :class="{'is-invalid': isValid }" id="inputConfirmation" class="form-control" :placeholder="$t('passwordAgain')" required="true">
          <div class="input-group-append">
                  <span class="input-group-text" @click="showPassword = !showPassword" :text="$t('showPassword')">
                    <font-awesome-icon far :icon="showPassword ? 'eye' : 'eye-slash'" />
                  </span>
          </div>
        </div>

        <button class="btn btn-lg btn-primary btn-block" type="submit">{{$t('reset')}}
          <font-awesome-icon fas icon="spinner" class="fa-spin" :class="{ 'hide': !loading }" title="bold"/>
        </button>
      </form>
    </div>
    </div>
  </div>
</template>

<script>
    export default {
        layout: 'blank',
        name: "resetPassword",
        middleware: ['guest'],
      data() {
        return {
          reset: {
            password: '',
            password_confirmation: '',
          },
          showPassword: false,
          isValid: false,
          errorMessage: '',
          token: this.$route.query.reset,
          loading: false
        }
      },

      methods: {
        resetPassword() {
          this.loading = true;
            if (!this.reset.password.match(/^.{6,}$/)) {
              this.errorMessage = 'password must be 6 characters or longer';
              this.isValid = true;
            }
            if(this.reset.password !== this.reset.password_confirmation) {
              this.errorMessage = 'Password and password confirmation does not match';
            } else {
              this.$axios.get('/sanctum/csrf-cookie');
              this.$axios.post('api/reset', {password: this.reset.password, token: this.token})
              .then( () => {
                this.loading = false;
                this.$router.push('resetPasswordThanks');
              })
              .catch((err) => {
                this.loading = false;
                switch (err.response.data.status) {
                  case 401:
                    this.errorMessage = 'incorrect credentials';
                    break;
                  case 500:
                    this.errorMessage = 'Server is not responding please try later';
                    break;
                  default:
                    this.errorMessage = 'Something went wrong';
                    break;
                }
              })
            }
        },
        hideErrorMessage() {
          this.errorMessage = false;
        }
      }
    }
</script>

<style scoped>
  .hide {
    display: none;
  }
</style>
