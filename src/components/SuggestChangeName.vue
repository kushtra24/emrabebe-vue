<template>
  <!-- The Modal -->
  <div id="myModal" class="modal suggestChangeNameModal">

    <!-- Modal content -->
    <div class="modal-content">
      <span class="close" @click="close">&times;</span>

      <div class="login-form-wrapper">
        <div class="col-12">
          <div class="login-title">
            <!--            <h4 v-if="suggest_change">{{$t('suggestChange')}}</h4>-->
            <!--            <h4 v-else>{{$t('suggestName')}}</h4>-->
            <div class="sep"></div>
          </div>

          <p class="alert alert-danger" v-if="errorMessage">{{ errorMessage }}</p>
          <div class="name-details">
            <p>{{ $t('name') }}: <b>{{ nameDetails.name }}</b></p>
            <p>{{ $t('gender') }}
              <span v-if="nameDetails.gender == '0'">{{ $t('male') }}</span>
              <span v-if="nameDetails.gender == '1'">{{ $t('female') }}</span>
              <span v-if="nameDetails.gender == '2'">{{ $t('neutral') }}</span>
            </p>
            <p>{{ $t('origin') }} <span> {{ nameDetails.origin }}</span></p>
            <p>{{ $t('meaning') }} {{ nameDetails.meaning }}</p>
          </div>
        </div>
        <div class="col-12">
          <form @submit.prevent="submitName">
            <div class="form-group">

              <label for="inputMeaning" class="">{{ $t('WhatDoYouWantToChange') }}</label>
              <textarea v-model="form" id="inputMeaning" class="form-control"> </textarea>
            </div>
            <button class="btn btn-lg btn-success btn-block" type="submit">
              <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" />
              {{ $t('suggestchange') }}
            </button>
          </form>
        </div>
      </div>

    </div>

  </div>
</template>

<script lang="ts" setup>
import axiosClient from "axiosClient";
import { ref, computed } from "vue";
import Swal from 'sweetalert2'
import { useI18n } from 'vue-i18n'
import { defineEmits } from 'vue'

const locale = useI18n()
const form = ref('');
const errorMessage = ref('');
const loading = ref(false);

const nameDetails = computed((): any => ['babyNames/nameDetails']);

const emit = defineEmits([
  'close-nav-modal',
  'close-suggest-modal'
])

function submitName() {
  loading.value = true;
  const url = "/api/suggest-names-change";
  axiosClient.get('/sanctum/csrf-cookie');
  axiosClient.post(url, { nameid: nameDetails.value.id, suggestion: form.value })
    .then(() => {
      loading.value = false;
      return Swal.fire(
        locale.t('success'),
        locale.t('thanks')
      );

    })
    .catch((err) => {
      switch (err.response?.status) {
        case 422:
          loading.value = false;
          emit('close-nav-modal');
          return Swal.fire(
            locale.t('error'),
            locale.t('nameAlreadyExists'),
            'error'
          );
        case 500:
          errorMessage.value = 'Ky Emer Ekziston Provo tjeter';
          loading.value = false;
          break;
        case 403:
          errorMessage.value = 'User not verified, please check you email';
          loading.value = false;
          break;
        default:
          errorMessage.value = `Something went wrong, try again later ${err}`;
          loading.value = false;
          break;
      }
    })
}
function close() {
  emit('close-suggest-modal');
}
</script>

<style scoped>
/* The Modal (background) */
.modal {
  display: block;
  /* Hidden by default */
  position: fixed;
  /* Stay in place */
  z-index: 1;
  /* Sit on top */
  padding-top: 100px;
  /* Location of the box */
  left: 0;
  top: 0;
  width: 100%;
  /* Full width */
  height: 100%;
  /* Full height */
  overflow: auto;
  /* Enable scroll if needed */
  background-color: rgb(0, 0, 0);
  /* Fallback color */
  background-color: rgba(0, 0, 0, 0.4);
  /* Black w/ opacity */
}

/* Modal Content */
.modal-content {
  background-color: #fefefe;
  margin: auto;
  padding: 20px;
  border: 1px solid #888;
  width: 34%;
}

/* The Close Button */
.close {
  color: #aaaaaa;
  float: right;
  font-size: 28px;
  font-weight: bold;
}

.close:hover,
.close:focus {
  color: #000;
  text-decoration: none;
  cursor: pointer;
}

@media screen and (max-width: 480px) {
  .modal-content {
    width: 95%;
  }
}
</style>
