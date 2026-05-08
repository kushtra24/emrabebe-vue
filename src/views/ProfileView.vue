<template>
  <div>

    <!-- content -->
    <div class="container">
      <div class="row mt-5">
        <div class="col-5 d-flex justify-content-end">
          <div class="circle-wrapper" v-if="user?.name">
            <div class="circle">
              <h3>{{ user?.name.substring(0, 2) }}</h3>
            </div>
          </div>
        </div>
        <div class="col-7">
          <h3 class="mb-0 mt-2"> {{ user?.name }} </h3>
          <p class="mb-0">{{ user?.email }}</p>
          <p class="mb-0">{{ user?.created_at }}</p>
          <!-- <a href="auth/logout" @click.prevent="logout()">Sign Out</a> -->
        </div>
      </div>

      <div class="row mt-5">
        <div class="col-md-12">
          <h3>{{ $t('preferredNames') }}</h3>
        </div>
        <div class="col-md-4">
          <div class="row mt-3">

            <div class="col-6">
              <font-awesome-icon icon="person-dress" class="fa-2x" />
              <p v-for="name in babyNames" :key="name.id">
                <span v-if="name.gender_id === 1">
                  {{ name.name }}
                </span>
              </p>
            </div>

            <div class="col-6">
              <font-awesome-icon icon="person" class="fa-2x" />
              <p v-for="name in babyNames" :key="name.id">
                <span v-if="name.gender_id === 0">
                  {{ name.name }}
                </span>
              </p>
            </div>

          </div>
        </div>
      </div>


      <h5 class="text-center mt-5">{{ $t('articlesYouMightLike') }}</h5>
      <!-- articles -->
      <!-- first article -->
      <div class="row mt-5">
        <div class="col-lg-6 col-md-10 col-sm-10" v-for="article in randomArticles" :key="article.id">
          <div class="row">
            <div class="col-3">
              <img v-if="!article.photo" src="https://via.placeholder.com/200/" :alt="article.title">
              <img v-if="article.photo" :src="`${apiBaseUrl}/storage/article/${article.photo}`" :alt="article.title">
            </div>

            <div class="col-9">
              <hr class="mt-0 mb-0 ml-0" width="30%">
              <router-link :to="`blog/${article.slug}`">{{ article.title }}</router-link>
              <p class="small mt-1"> {{ article.created_at }}</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from "vue";
import type BabyNames from '@/types/babyNames'
import axiosClient from 'axiosClient';
import { useStore } from 'vuex'
const store = useStore()

const babyNames = ref<Array<BabyNames>>([])
const randomArticles = computed(() => store.getters['articles/randomArticles']);
const apiBaseUrl = ref(import.meta.env.VITE_API_BASE_URL);
const user = computed(() => store.getters['users/user'])

onMounted(async () => {
  await axiosClient.get('/api/favorit-baby-names-of-user')
    .then((res) => {
      babyNames.value = res.data
    })
    .catch((err) => {
      console.log(err);
    });

  await store.dispatch('articles/' + 'FETCH_RANDOM_ARTICLES');
})



</script>

<style scoped>
.circle {
  width: 100px;
  height: 100px;
  background-color: lightgray;
  border-radius: 50px;
  text-align: center;

}

.circle h3 {
  margin-top: 30px;
}
</style>
