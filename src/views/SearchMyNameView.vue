<template>
  <div class="container myName">
    <div class="results-top-ad">ad</div>
    <div class="search-own-name">
      <h1>{{ $t('searchYourOwnName') }}</h1>
      <p>{{ $t('searchYourOwnNameDescription') }}</p>
      <div class="search-own-name-form" v-if="!errorMessage">
        <hr class="divider mt-2 mb-5">
        <form @submit.prevent="getName()">
          <div class="form-group">
            <input type="text" :placeholder="$t('name')" v-model="searchTerm" @focus="activated = false" name="name"
              class="form-control">
          </div>
          <div class="d-grid gap-2 mt-4">
            <button type="submit" class="btn btn-brand btn-block">
              <!-- <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> fas icon="cog" ></font-awesome-icon> -->
              <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> icon="gear" class="fa-spin" />
              {{ $t('search') }}
            </button>
          </div>
        </form>
      </div>

      <div class="search-own-name-error-message" v-if="errorMessage">
        <Message severity="error" :sticky="sticky" :life="4000">{{ errorMessage }}</Message>
        <div class="row">
          <div class="col-6">
            <button type="submit" class="btn btn-default btn-block" @click="errorMessage = ''">{{
        $t('searchAnotherNAme') }}</button>
          </div>
          <div class="col-6">

            <div type="button" class="btn btn-default float-right" @click="toggleSuggestNewModal">
              <font-awesome-icon fas icon="pencil-alt"></font-awesome-icon>
              <span> {{ $t('addThisName') }}</span>
            </div>

          </div>
        </div>
      </div>
    </div>
    <SuggestNewName v-if="showSuggestNewModal" @close-suggestNew-modal="toggleSuggestNewModal" />

    <div class="modal my-name-result-modal" v-if="resultModal">
      <div class="modal-content">
        <span class="close" @click="toggleResultModal">&times;</span>

        <div class="card-body">
          <h1>{{ name.name }}</h1>
          <div class="origin-wrapper">
            <span class="bold grey-text">{{ $t('gender') }}: </span>
            <span v-if="name.gender_id === 0">{{ $t('male') }}</span>
            <span v-if="name.gender_id === 1">{{ $t('female') }}</span>
            <span v-if="name.gender_id === 2">{{ $t('neutral') }}</span>
          </div>
          <br>
          <div class="origin-wrapper">
            <span class="bold grey-text">{{ $t('origin') }}: </span>
            <span v-for="origin in name.origins" :key="origin.id" class="usages"> {{ origin.name }} </span>
          </div>
          <br>
          <div class="meaning-wrapper">
            <p class="bold grey-text">{{ $t('meaning') }}</p>
            <div>{{ nameMeaning }} </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import type { BabyName } from '@/types/BabyName';
import { useI18n } from 'vue-i18n';
import axiosClient from 'axiosClient';
import SuggestNewName from '@/components/SuggestNewName.vue';

const resultModal = ref<boolean>(false)
const errorMessage = ref<string>('')
const name = ref<BabyName>({})
const searchTerm = ref<string>('')
const loading = ref<boolean>(false)
const showSuggestNewModal = ref<boolean>(false)
const { locale } = useI18n();
const translate = useI18n();
const activated = ref<boolean>();
let sticky = ref(true);

const nameMeaning = computed(() => {
  if (name.value) {
    if (locale.value == 'de') {
      return name.value.meaning_de;
    } else if (locale.value == 'al') {
      return name.value.meaning_al
    } else {
      return name.value.meaning
    }
  }
  return {};
})

function getName() {
  loading.value = true;
  const url = '/api/get-single-name?search=';
  if (!searchTerm.value) {
    errorMessage.value = translate.t('pleaseWriteYourName');
    return
  }
  axiosClient.get(url + searchTerm.value)
    .then((result) => {
      name.value = result.data;
      resultModal.value = true;
      loading.value = false;
    })
    .catch((error) => {
      switch (error.response.status) {
        case 404:
          errorMessage.value = translate.t('nothingFound');
          break;
        case 500:
          errorMessage.value = translate.t('serverNotResponding');
          break;
        case 403:
          errorMessage.value = translate.t('ForbiddenError');
          break;
        default:
          errorMessage.value = translate.t('SomethingWentWrong');
          break;
      }
      activated.value = false;
      loading.value = false;
    })
}

// function showSearch() {
//   errorMessage.value = '';
//   activated.value = false;
// }

function toggleResultModal() {
  resultModal.value = !resultModal.value;
}

function toggleSuggestNewModal() {
  showSuggestNewModal.value = !showSuggestNewModal.value;
}
</script>

<style scoped>
.usages~.usages::before {
  content: ',';
}
</style>
