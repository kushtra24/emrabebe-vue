<template>
  <div class="container">
    <br>
    <h3> <strong>Article: </strong>{{ article?.title }}</h3>
    <br>
    <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> icon="gear" class="fa-spin" />
    <table v-if="!loading" class="table">
      <tbody>
        <tr>
          <td><strong>Id</strong></td>
          <td>{{ article?.id }}</td>
        </tr>
        <tr>
          <td><strong>Title</strong></td>
          <td>{{ article?.title }}</td>
        </tr>
        <tr>
          <td><strong>Content</strong></td>
          <td><span v-html="article?.content"></span></td>
        </tr>
        <tr>
          <td><strong>Content</strong></td>
          <td>
            <img :src="`${apiBaseUrl}storage/articles/${article?.photo}`" alt="article photo"
              class="img-fluid img-thumbnail" width="150px">
          </td>
        </tr>
        <tr>
          <td><strong>Public</strong></td>
          <td>{{ article?.is_public == 1 ? 'Public' : 'Draft' }}</td>
        </tr>
        <tr>
          <td><strong>Language</strong></td>
          <td>{{ article?.language }}</td>
        </tr>
        <tr>
          <td><strong>Created at</strong></td>
          <td>{{ article?.created_at }}</td>
        </tr>
        <tr>
          <td><strong>updated at</strong></td>
          <td>{{ article?.updated_at }}</td>
        </tr>
        <tr>
          <td><strong>Categories</strong></td>
          <td v-for="cat in article?.category" :key="cat?.id">
            {{ cat?.title }}
          </td>
        </tr>
      </tbody>

      <router-link :to="{ name: 'articleSingleEdit', params: { slug: slug } }"><a href=""
          class="btn btn-brand px-4 mr-2 mt-3 edit">Edit</a></router-link>

      <span class="btn btn-red px-3 mt-3" @click="deleteArticle">Delete</span>
    </table>

    <!-- delete Modal -->
    <!-- <delete-modal model="articles" title="Article" :urlId="slug" :showDeleteModal="showDeleteModal"></delete-modal> -->

  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axiosClient from 'axiosClient';
import Swal from 'sweetalert2'
import { useStore } from 'vuex'
// import DeleteModal from '@/components/DeleteModal.vue'

const Store = useStore()
const Route = useRoute();
const router = useRouter();
const apiBaseUrl = ref(import.meta.env.VITE_API_BASE_URL);
// const article = ref<Article | null>(null);
const loading = ref(false)
// const showDeleteModal = ref(false)

const article = computed(() => Store.getters['articles/article']);
const slug = computed(() => Route.params.slug || '');

onMounted(async () => {
  await Store.dispatch('articles/FETCH_ARTICLE', Route.params.slug);
})

// onMounted(async () => {
//   if(article.value) return;

//   loading.value = true;
//   const url = "api/article/";
//   axiosClient.get(url + slug.value)
//     .then((res) => {
//       loading.value = false;
//       article.value = res.data;
//       console.log(article.value);
//     })
//     .catch((err) => {
//       loading.value = false;
//       console.log('An error has been found: ', err);
//     })

// });

function deleteArticle() {
  const url = "/api/articles/";
  axiosClient.delete(url + Route.params.slug)
    .then(() => {
      Swal.fire(
        'Deleted Successfully',
        'Article Has been',
        'success'
      );
      router.push('/admin/articles');
    })
    .catch((err) => {
      Swal.fire(
        'Not deleted',
        'Article Has been' + err,
        'error'
      );
      console.log("An error has been found: ", err);
    })
}

</script>

<style scoped>
/* Add your component styles here */
</style>