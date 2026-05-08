<template>
  <div class="container">
    <div class="results-top-ad">ad</div>

    <div class="row">
      <div class="col-12 article-single-title">
        <div class="row">
          <div class="col-md-9">
            <h1> <font-awesome-icon fas icon="spinner" class="fa-spin" v-if="!article?.title" title="bold" /></h1>
            <h1> {{ article.title }}</h1>
            <div class="article-header" v-if="article?.title">
              <div class="date"> <font-awesome-icon icon="clock" title="date" /> {{ article.created_at }}</div>
              <div class="article-categories" v-if="article?.category?.length">
                <font-awesome-icon fas icon="th-large" title="Category"></font-awesome-icon>
                <span v-for="(cat, key) in article.category" :key="key">{{ cat.title }}
                  <span v-if="key + 1 !== article.category.length">, </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-md-9" v-if="article.photo">
        <h3 v-if="!article">{{ $t('nothingFound') }}</h3>
        <div class="article-single-foto">
          <img v-if="article.photo" :src="`${apiBaseUrl}storage/articles/${article.photo}`" :alt="article.title"
            class="img-fluid">
          <p>{{ $t('source') }}: {{ article.photo_source }}</p>
        </div>

        <div class="blog-single-content">
          <div v-html="article.content"></div>
        </div>
      </div>
      <div class="col-md-3">
        <div class="sidebar-ad" style=" background-color: #ccc; display: block; width: 100%; height: 501px"></div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router';
import { useStore } from 'vuex'

const store = useStore()
const Route = useRoute();
const article = computed(() => store.getters['articles/article']);
const apiBaseUrl = ref(import.meta.env.VITE_API_BASE_URL);

onMounted(async () => {
  await store.dispatch('articles/FETCH_ARTICLE', Route.params.slug);
})

</script>

<style scoped></style>
