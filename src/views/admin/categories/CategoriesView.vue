<template>
  <div class="container">
    <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> icon="gear" class="fa-spin" />
    <div v-if="!loading" class="table-content">
      <h1>
        <strong>Categories</strong>
      </h1>
      <router-link :to="{ name: 'categoryCreate' }" class="btn btn-dark">Krijo kategori të re</router-link>
      <hr />
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Id</th>
            <th>Titulli</th>
            <th>Përshkrimi</th>
            <th>Data e krijimit</th>
          </tr>
        </thead>
        <tbody v-if="categories.length > 0">
          <tr v-for="category in categories" :key="category.id">
            <th scope="row">{{ category.id }}</th>
            <td>
              {{ category.title }}
              <!-- <router-link :to="{{ path: '/admin/categories/' + category.id }}"> {{ category.title }} </router-link> -->
            </td>
            <td>{{ category.description?.substring(0, 40) }}...</td>
            <td>{{ category.created_at }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";
import axiosClient from 'axiosClient';
import { useRouter } from 'vue-router';

const router = useRouter();
const categories = ref([])
const loading = ref(false)

onMounted(() => {
  fetch()
})

function fetch() {
  loading.value = true;
  axiosClient.get("/api/categories")
    .then(result => {
      loading.value = false;
      categories.value = result.data.data;
    })
    .catch(err => {
      loading.value = false;
      console.log(err);
      if (err.response.data.message === "Unauthenticated.") {
        router.push({ name: "login" });
      }
    });
}
</script>

<style scoped></style>
