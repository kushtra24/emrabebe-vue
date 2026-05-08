<template>
  <div class="container">
    <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" />
    <div v-if="!loading">
      <h1><strong>Articles</strong></h1>
      <router-link :to="{ name: 'articleCreate' }" class="btn btn-dark px-3">Create New Articles</router-link>
      <hr>

      <div class="col-2">
        <!-- <b-form-select v-model="selected" :options="localeOptions" @change="$fetch"></b-form-select> -->
      </div>

    </div>
    <table v-if="!loading" class="table table-striped">
      <thead>
        <tr>
          <th scope="col">Id</th>
          <th scope="col">Title</th>
          <th scope="col">Description</th>
          <th scope="col">Status</th>
          <th scope="col">locale</th>
          <th scope="col">Created at</th>
          <th scope="col">Updated at</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="article in articles" :key="article.id">
          <td>{{ article?.id }}</td>
          <td><router-link :to="{ name: 'articleSingle', params: { slug: article?.slug } }">{{
      article?.title?.substring(0, 15)
    }}...</router-link></td>
          <td v-html="article?.content?.substring(0, 40)"></td>
          <td>{{ article?.is_public === 1 ? 'Public' : 'Draft' }}</td>
          <td>{{ article?.language }}</td>
          <td>{{ article?.created_at }}</td>
          <td>{{ article?.updated_at?.substring(0, 10) }}</td>
        </tr>
      </tbody>
    </table>
    <nav aria-label="Page navigation" class="marginTop" v-if="!loading">
      <ul class="pagination">
        <li class="page-item">
          <button type="button" class="page-link" v-if="currentPage !== 1" @click="currentPage -= 1"> Previous </button>
        </li>
        <li class="page-item">
          <button type="button" class="page-link" v-for="pageNumber in links.slice(currentPage - 1, currentPage + 5)"
            :key="pageNumber.label" @click="currentPage = pageNumber.label">
            <span v-html="pageNumber?.label"></span>
          </button>
        </li>
        <li class="page-item">
          <button type="button" @click="currentPage += 1" v-if="currentPage < last_page" class="page-link"> Next
          </button>
        </li>
      </ul>
    </nav>

  </div>
</template>

<script lang="ts" setup>
import { ref, watch, onMounted } from 'vue'
import type { Article } from '@/types/Article';
import { computed } from 'vue'
import axiosClient from 'axiosClient';

const articles = ref<Article[]>([])
const loading = ref<boolean>(false)
const perPage = ref<number>(3)
const currentPage = ref<number>(1)
const last_page = ref<number>(3)
const limit = ref<string>('10')
const selected = ref<string>('en')
const links = ref([])
const localeOptions = ref([
  { value: 'en', text: 'English' },
  { value: 'de', text: 'Deutsch' },
  { value: 'al', text: 'Shqip', }
])

const rows = computed(() => { return articles.value.length });
watch(currentPage, () => {
  fetch()
})

onMounted(() => {
  fetch()
});


const fetch = () => {
  loading.value = true;
  let url = '/api/get-all-articles';
  if (currentPage.value) {
    url += '?page=' + currentPage.value;
  } if (limit.value) {
    url += '&limit=' + limit.value;
  } if (selected.value) {
    url += '&lang=' + selected.value;
  }
  axiosClient.get(url)
    .then((result) => {
      articles.value = result.data.data;
      currentPage.value = result.data.current_page;
      limit.value = result.data.per_page;
      last_page.value = result.data.last_page;
      links.value = result.data.links;
      loading.value = false;
    })
    .catch((error) => {
      console.log('An error has been found: ', error);
      if (error.response.data.message === 'Unauthenticated.') {
        // auth.value.logout();
        loading.value = false;
      }
    })
};

</script>

<style scoped>
button.page-link {
  display: inline-block;
}

button.page-link {
  font-size: 20px;
  color: #29b3ed;
  font-weight: 500;
}

.marginTop {
  margin-top: 50px;
}
</style>
