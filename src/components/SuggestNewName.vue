<template>
  <!-- The Modal -->
  <div id="" class="modal SuggestNewName">

    <!-- Modal content -->
    <div class="modal-content">
      <span class="close" @click="close">&times;</span>

      <div class="login-form-wrapper">
        <div class="col-12">
          <form @submit.prevent="submitName">
            <div class="login-title">
              <h4>{{ $t('suggestName') }}</h4>
              <div class="sep"></div>
            </div>

            <p class="alert alert-danger" v-if="errorMessage">{{ errorMessage }}</p>
            <div class="name-details">
              <div class="form-group">
                <input type="text" key="" :placeholder="$t('name')" v-model="form.name" class="form-control">
              </div>
              <div class="form-group">
                <select class="form-select form-control" v-model="form.gender">
                  <option value="null">{{ $t('gender') }}</option>
                  <option value="0">{{ $t('boy') }}</option>
                  <option value="1">{{ $t('girl') }}</option>
                  <option value="2">{{ $t('neutral') }}</option>
                </select>
              </div>

              <div class="form-group">
                <select class="form-select form-control" v-model="form.origin" @click="fetchOrigins">
                  <option v-if="loadOriginsIndicator">{{ $t('loading') }}</option>
                  <option value="null" v-if="!loadOriginsIndicator">{{ $t('origin') }}</option>
                  <option v-for="origin in origins" :key="origin.id" :value="origin.id">{{ origin.name }}</option>
                </select>
              </div>
              <div class="form-group">
                <textarea v-model="form.meaning" id="inputMeaning" class="form-control"
                  :placeholder="$t('WhatDoYouWantToChange')"> </textarea>
              </div>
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
import { ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useStore } from "vuex";
import axiosClient from 'axiosClient';
import Swal from 'sweetalert2'

const store = useStore();
const form = ref({
  name: '',
  gender: 'null',
  origin: 'null',
  meaning: '',
});
const errorMessage = ref('');
const loadOriginsIndicator = ref(false);
const loading = ref(false);

const nameDetails = computed(() => store.getters['babyNames/nameDetails']);
const origins = computed(() => store.getters['babyNames/origin']);

const { locale } = useI18n();
const language = useI18n();
const emit = defineEmits(['close-suggestNew-modal']);

function fetchOrigins() {
  if (origins.value?.length > 0) {
    return;
  }

  loadOriginsIndicator.value = true;
  store.dispatch('babyNames/FETCH_ORIGINS', locale.value).then((res: any) => {
    loadOriginsIndicator.value = false;
  })
    .catch((err: any) => {
      console.log('err --> ', err);
    });
}
function submitName() {
  loading.value = true;
  const url = "/api/suggest-new-name";
  axiosClient.get('/sanctum/csrf-cookie');
  axiosClient.post(url, { nameid: nameDetails.value.id, suggestion: form.value })
    .then(() => {
      loading.value = false;
      return Swal.fire(
        language.t('success'),
        language.t('thanks')
      );

    })
    .catch((err) => {
      switch (err.response?.status) {
        case 422:
          loading.value = false;
          emit('close-suggestNew-modal');
          return Swal.fire(
            language.t('error'),
            language.t('nameAlreadyExists'),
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
  emit('close-suggestNew-modal');
}
</script>