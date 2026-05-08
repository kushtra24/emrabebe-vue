<template>
  <div class="container">
    <div class="ad-top" style="display: block; background-color: #ccc; width: 100%; height: 112px"></div>

    <div class="row mt-5">

      <div class="col-12 category-phone">
        <Dropdown v-model="selectedCategory" :options="categories" optionLabel="name" placeholder="Select a City"
          checkmark :highlightOnSelect="false" class="w-full md:w-14rem" />


        <!-- <b-dropdown id="dropdown-1" text="" variant="brand" class="m-md-2 show">
          <template #button-content>
            <font-awesome-icon fas icon="th-large" title="Category"></font-awesome-icon> <span
              v-if="!selectedCategory">{{ $t('category') }}</span> <span v-if="selectedCategory">{{
                selectedCategory.name }}</span>
          </template>
<b-dropdown-item> <span @click="getArticlesOfCategory()">{{ $t('all') }}</span></b-dropdown-item>
<b-dropdown-item v-for="cat in categories" :key="cat.id"> <span @click="getArticlesOfCategory(cat.id, cat.title)"> {{
    cat.title }} </span></b-dropdown-item>
</b-dropdown> -->

      </div>

      <div class="col-md-8 articles">
        <font-awesome-icon fas icon="spinner" class="fa-spin" v-if="loading" title="bold" />
        <div class="loading" v-if="!loading">
          <div class="an-article row mt-5" v-for="article in articles" :key="article.id">
            <div class="article-image-wrapper col-md-3">
              <img v-if="article.photo === 'defaultArticle.png'" src="https://via.placeholder.com/200/"
                :alt="article.title">
              <img v-else :src="`${apiBaseUrl}storage/articles/${article?.photo}`" :alt="article.title"
                class="img-fluid img-thumbnail" width="200px">
            </div>
            <div class="article-info-wrapper col-md-9">
              <h3> <router-link :to="{ name: 'singleArticle', params: { slug: article?.slug } }">{{ article.title
                  }}</router-link></h3>
              <p v-html="article.content.slice(0, 200)"></p>
              <div class="article-header">
                <div class="date">
                  <font-awesome-icon icon="clock" title="date" />

                  {{
          article.created_at
        }}
                </div>
                <div class="article-categories" v-if="article.category.length">
                  <font-awesome-icon fas icon="th-large" title="Category"></font-awesome-icon>
                  <span v-for="(cat, key) in article.category" :key="key" @click="getArticlesOfCategory(cat.id)">{{
          cat.title
        }}
                    <span v-if="key + 1 !== article.category.length">, </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button v-if="articles?.length > 0 && !loading && page !== lastPage" class="btn btn-brand show-more-btn"
          @click="getMoreArticles()"> {{ $t('showMoreArticles') }}
          <font-awesome-icon fas icon="spinner" class="fa-spin" v-if="loadingMore" title="bold" />
        </button>
        <div v-if="articles?.length < 1 && !loading">{{ $t('nothingFound') }}</div>
      </div>

      <div class="col-md-4">
        <div class="list-of-categories">
          <ul>
            <li><span @click="getArticlesOfCategory()">{{ $t('all') }}</span></li>
            <li v-for="cat in categories" :key="cat.id" :class="{ active: selectedCategory?.id === cat.id }"><span
                @click="getArticlesOfCategory(cat.id, cat.title)"> {{ cat.title }} </span></li>
          </ul>
        </div>
        <!-- <Newsletter /> -->
        <div class="sidebar-ad" style=" background-color: #ccc; display: block; width: 243px; height: 501px"></div>
      </div>

    </div>
  </div>
</template>

<script lang="ts" setup>
// import Newsletter from "@/components/NewsletterComponent.vue";
import { ref, computed, onMounted } from "vue";
import type { CategoryType } from '@/types/CategoryType';
import { useStore } from 'vuex';
import { useI18n } from 'vue-i18n';
const apiBaseUrl = ref(import.meta.env.VITE_API_BASE_URL);

const store = useStore();
const articles = computed(() => store.getters['articles/articles']);
const categories = computed(() => store.getters['categories/categories']);
const loading = computed(() => store.getters['articles/loading']);
const lastPage = computed(() => store.getters['articles/lastPage']);

const { locale } = useI18n();
onMounted(async () => {
  await store.dispatch('articles/FETCH_PUBLISHED_ARTICLES', locale.value);
  await store.dispatch('categories/FETCH_ALL_CATEGORIES', locale.value);
});

const selectedCategory = ref<CategoryType>();
function getArticlesOfCategory(catId = null, catName = '') {
  let language = locale.value;
  selectedCategory.value = { id: catId, name: catName };
  store.dispatch('articles/' + 'FETCH_ARTICLES_BY_CATEGORY', { catId, language });
}

const page = ref<number>(1);
const loadingMore = ref<boolean>(false);
function getMoreArticles() {
  loadingMore.value = true;
  page.value++;
  store.dispatch('articles/' + 'FETCH_MORE_ARTICLES', { page: page.value, locale: locale.value })
    .then(() => {
      loadingMore.value = false;
    });
}

</script>

<style scoped>
.show-more-btn {
  margin: 50px auto;
}
</style>
@/types/Category