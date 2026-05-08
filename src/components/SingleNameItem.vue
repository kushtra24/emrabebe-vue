<template>
  <div class="single-name-item mr-1">
    <div class="card-body" v-if="source.id && source.id % 5 === 0">
      <h3 class="ad"></h3>
    </div>
    <div class="card-wrap">
      <div class="card-body">
        <div class="row">
          <div class="col-2 d-flex justify-content-center align-items-center">
            <font-awesome-icon icon="heart" @click="onClickName" class="fav-icon-heart" :id="`fav-icon-${source.id}`" />
          </div>
          <div class="col-8 align-items-center name-card">
            <h2 class="mb-0 name-item" @click="showDetails(source)">{{ source.name }}</h2>
            <p class="small-text mb-0">{{ $t('origin') }}: {{ source.origin }}</p>
          </div>
          <div class="col-1 d-flex align-items-center results-show-details">
            <font-awesome-icon icon="chevron-right" @click="showDetails(source)" />
          </div>
        </div>
      </div>
      <!-- <div v-if="source.id" class="details-tab phone-only">
        <div class="meaning-wrapper">
          <h6>{{ $t('meaning') }}:</h6>
          <div>
            <b>{{ source.meaning }}</b>
          </div>
          <div class="suggest-change" @click="toggleSuggestChangeModal">
            <font-awesome-icon icon="pencil" />
            <span> {{ $t('suggestChange') }}...</span>
          </div>
          <SuggestChangeName v-if="showSuggestChangeModal" @close-suggest-modal="toggleSuggestChangeModal" />
        </div>
      </div> -->
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, defineEmits } from "vue";
import { useStore } from "vuex"
// import SuggestChangeName from './SuggestChangeName.vue'
const showSuggestChangeModal = ref(false)
const store = useStore();

const props = defineProps({
  source: {
    type: Object,
    default: () => ({})
  }
})

const favored = ref(props.source.checked || false)

function onClickName() {
  // change favored heart
  store.dispatch('babyNames/ADD_TO_FAV', { id: props.source.id, checked: !favored.value });

  // add to favorites list right
  if (favored.value) {
    store.dispatch('babyNames/REMOVE_FAVORITE_NAME', { id: props.source.id, checked: false });
  } else {
    store.dispatch('babyNames/ADD_FAVORITE_NAMES', { id: props.source.id, name: props.source.name });
  }

  favored.value = props.source.checked;
}

function showDetails(name: any) {
  store.dispatch('babyNames/SHOW_NAME_DETAILS', name);
}

function toggleSuggestChangeModal() {
  showSuggestChangeModal.value = !showSuggestChangeModal.value;
}

const emit = defineEmits(['toggleSuggestModal'])
function close() {
  emit('toggleSuggestModal')
}

</script>

<style scoped>
.card-wrap {
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 15px;
}
</style>