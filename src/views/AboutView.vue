<template>
  <div class="about contact-form-wrapper container">
    <div class="row">
      <div class="col-md-6">
        <div class="about-us-container">
          <h1 class="text-muted">{{ $t('about') }}</h1>
          <hr>
          <p>{{ $t('aboutContent') }}</p>
          <div type="button" class="btn btn-brand" @click="toggleSuggestNewModal">
            <font-awesome-icon fas icon="pencil-alt" />
            <span> {{ $t('propose') }}</span>
          </div>
          <SuggestNewName v-if="showSuggestNewModal" @close-suggestNew-modal="toggleSuggestNewModal" />
        </div>
      </div>

      <div class="col-md-6">
        <div class="conntactForm">
          <form @submit.prevent="submitForm">
            <h1 class="text-muted">{{ $t('contact') }}</h1>
            <hr>
            <div class="alert alert-danger" role="alert" v-if="errors">
              {{ errors }}
            </div>
            <div class="row">
              <div class="col-md-12">
                <div class="form-group">
                  <input type="text" class="form-control" required name="firstName" id="firstName"
                    :placeholder="$t('name')" autocomplete="on" v-model="contact.firstName">
                </div>
              </div>

              <div class="col-md-12">
                <div class="form-group">
                  <input type="text" class="form-control" :placeholder="$t('surname')" required name="lastName"
                    id="lastName" autocomplete="on" v-model="contact.lastName">
                </div>
              </div>

              <div class="col-md-12">
                <div class="form-group">
                  <input type="email" class="form-control" :placeholder="$t('email')" name="email" id="email"
                    autocomplete="on" v-model="contact.email">
                </div>
              </div>

              <div class="col-md-12">
                <div class="form-group">
                  <label for="message">{{ $t('message') }}</label>
                  <textarea class="form-control" id="message" rows="3" name="message"
                    v-model="contact.message"></textarea>
                </div>
                <button type="submit" class="btn btn-outline-success btn-block">
                  <font-awesome-icon v-if="isSending" fas icon="cog" class="fa-spin"></font-awesome-icon>
                  {{ $t('send') }}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      <div class="col-12">
        <FaqComponent />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue';
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router';
import axiosClient from 'axiosClient';
import SuggestNewName from '@/components/SuggestNewName.vue'
import FaqComponent from "@/components/FaqComponent.vue"

const contact = reactive({
  firstName: '',
  lastName: '',
  email: '',
  message: '',
});

const isSending = ref<boolean>(false);
const errors = ref<boolean>(false);
const showSuggestNewModal = ref<boolean>(false);
const router = useRouter();
function submitForm() {
  isSending.value = true;

  const url = "api/mes sages";
  axiosClient.post(url, contact)
    .then(() => {
      isSending.value = false;
      Swal.fire(
        "U dërgua!",
        'Mesazhi u dergua me sukses',
        'success'
      );
      router.push('/');
    })
    .catch((response: any) => {
      Swal.fire(
        "Gabim",
        'Ka nje Gabim ' + response.data.message,
        'error'
      );
      isSending.value = false;
    })
};
function toggleSuggestNewModal() {
  showSuggestNewModal.value = !showSuggestNewModal.value;
}
</script>

<style>
.about-us-container {
  padding: 15px 0;
}
</style>
