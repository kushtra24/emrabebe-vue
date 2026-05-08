<template>
  <div class="container">
    <h1><strong>Emra Bebe</strong></h1>
    <div class="row">
      <div class="col-lg-6">
        <router-link to="/admin/baby-names/create" class="btn btn-dark"> Krijo emra </router-link>
        <span>Current page: {{ currentPage }}</span>
      </div>
      <div class="col-lg-6 mb-2">
        <form @submit.prevent="getNames()">
          <div class="form-group row">
            <input type="text" class="form-control col-10" v-model="term" placeholder="Search">
            <button type="submit" class="btn btn-primary col-2">Search</button>
          </div>
        </form>
      </div>
    </div>
    <hr>
    <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> icon="gear" class="fa-spin" />
    <p>{{ errorMessage }}</p>
    <table v-if="!loading" class="table table-striped">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">Emri</th>
          <th scope="col">Origjina</th>
          <th scope="col">DMTH-ja</th>
          <th scope="col">Pershkrimi</th>
          <th scope="col">Gjinia</th>
          <th scope="col">Krijuar</th>
        </tr>
      </thead>
      <tbody>
        <div class="tr-wrapper" v-if="babyNames || babyNames?.babyNames?.length > 0">
          <tr v-for="name in babyNames.data" :key="name.id">
            <th scope="row">{{ name.id }}</th>
            <td><router-link :to="{ path: '/admin/baby-names/' + name.id }">{{ name.name }}</router-link></td>
            <td> <span v-for="origin in name.origins" :key="origin.id">{{ origin.name }}, </span></td>
            <td>{{ name.meaning ? name.meaning.substring(0, 40) : '-' }}...</td>
            <td>{{ name.description ? name.description.substring(0, 40) : '-' }}...</td>
            <td>{{ name.gender_id === '0' ? 'Femror' : 'Mashkullor' }}</td>
            <td>{{ name.created_at }}</td>
          </tr>
        </div>
        <span v-if="babyNames?.babyNames?.length <= 0">language.t('nothingFound')</span>
      </tbody>
    </table>

    <nav aria-label="Page navigation" class="marginTop" v-if="!loading">
      <ul class="pagination">
        <li class="page-item">
          <button type="button" class="page-link" v-if="currentPage !== 1" @click="prevPage()"> Previous </button>
        </li>
        <li class="page-item">
          <button type="button" class="page-link"
            v-for="pageNumber in babyNames.links.slice(currentPage - 1, currentPage + 5)"
            @click="setPage(pageNumber.label)" :key="pageNumber.index"> {{ pageNumber.label }} </button>
        </li>
        <li class="page-item">
          <button type="button" @click="nextPage()" v-if="currentPage < babyNames.last_page" class="page-link"> Next
          </button>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from "vue";
import { useStore } from 'vuex'

const store = useStore();
const loading = ref(false)
const perPage = ref(3)
const currentPage = ref(1)
const last_page = ref('')
const limit = ref('10')
const links = ref([])
const errorMessage = ref('')
const term = ref('')
const selected = ref('');

onMounted(() => {
  loading.value = true;
  getNames();
})

const babyNames = computed(() => store.getters['babyNames/babyNames']);


function getNames() {

  let url = '';
  if (currentPage.value) {
    url += '?page=' + currentPage.value;
  } if (limit.value) {
    url += '&limit=' + limit.value;
  } if (selected.value) {
    url += '&lang=' + selected.value;
  } if (term.value) {
    url += '&search=' + term.value;
  }

  store.dispatch('babyNames/' + 'fetch_baby_names_admin', { url: url })
    .then(() => {
      // setPages.value();
      loading.value = false;
    })
    .catch(({ err }) => {

      if (err?.response?.data?.message === 'Unauthenticated.') {
        // $auth.value.logout();
      }
      if (err) {
        errorMessage.value = err;
        loading.value = false;
      }

      console.error('Dicka nuk ka shku bash qysh duhet');
    })
}

function prevPage() {
  currentPage.value--;
  getNames();
}

function nextPage() {
  currentPage.value++;
  getNames();
}

function setPage(pageNumber: number) {
  currentPage.value = pageNumber;
  getNames();
}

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
