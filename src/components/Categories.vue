<template>
  <div class="categories">
    <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" />
    <div v-if="allCategories.length">
      <div class="form-check" v-for="category in allCategories" :key="category.id">
        <input class="form-check-input" type="checkbox" :value="category.name" :id="category.id"
          @change="updateCategoryId">
        <label class="form-check-label" :for="category.id">
          {{ category.title }}
        </label>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue';
import { useStore } from 'vuex'

const store = useStore();
const loading = ref(false)
const allCategories = computed(() => store.getters['categories/categories']);

onMounted(() => {
  fetch();
});

/**
* fetch all users
*/
function fetch() {
  loading.value = true;
  const response = store.dispatch('categories/FETCH_ALL_CATEGORIES')

  if (response.status === 200) {
    loading.value = false;
  } else {
    loading.value = false;
    console.log('Fetching categories failed', response);
  }
}

function updateCategoryId(e) {
  store.dispatch('articles/UPDATE_CATEGORY_ID', e.target);
}
</script>
