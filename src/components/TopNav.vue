<script lang="ts" setup>
import { ref, computed, watch, onMounted } from 'vue';
import LocaleSwitcher from './LocaleSwitcher.vue';
import NavModal from '@/components/NavModal.vue'
import LogoComponent from '@/components/LogoComponent.vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
const router = useRouter();
const showModal = ref<boolean>(false);
const store = useStore()
const user = computed(() => store.getters['users/user'])

const logoutLoading = ref<boolean>(false);

onMounted(() => {
  store.dispatch('users/' + 'CHECK_USER_AUTH');
});

async function logout() {
  logoutLoading.value = true;
  try {
    await store.dispatch('users/' + 'LOGOUT_USER');
    logoutLoading.value = false;
    // invalidate cookies also from the frontend, for good practice
    document.cookie = 'laravel_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
    router.push({ name: 'home' });
  } catch (error) {
    console.error('Logout failed:', error)
    logoutLoading.value = false;
  }
}

function toggleShowModal() {
  showModal.value = !showModal.value;
}

</script>

<template>
  <div class="top-nav">
    <NavModal v-if="showModal" @close-nav-modal="toggleShowModal" />

    <nav class="navbar navbar-expand-lg navbar-light top-navbar">
      <div class="" id="">
        <ul class="navbar-nav mr-auto mt-2 mt-lg-0">

          <li class="emrabeb-nav-item">
            <router-link :to="{ name: 'home' }">{{ $t('searchName') }}</router-link>
          </li>
          <li class="emrabeb-nav-item">
            <router-link :to="{ name: 'about' }" :key="$route.fullPath">{{ $t('about') }}</router-link>
          </li>
          <li class="emrabeb-nav-item">
            <router-link :to="{ name: 'blog' }">{{ $t('advice') }}</router-link>
          </li>
          <li class="emrabeb-nav-item">
            <router-link :to="{ name: 'searchName' }">{{ $t('SearchMyName') }}</router-link>
          </li>

          <li v-if="logoutLoading"><font-awesome-icon fas icon="spinner" class="fa-spin" title="bold" /></li>

          <li class="emrabeb-nav-item" v-if="user && user.name && !logoutLoading">
            <div class="dropdown">
              <a class="">{{ user.name }}</a>
              <div class="dropdown-content">
                <router-link :to="{ name: 'profile' }">Profile</router-link>
                <router-link v-if="user.role === 'admin'" :to="{ name: 'dashboard' }">Dashboard</router-link>
                <span class="Logout" @click="logout">Logout</span>
              </div>
            </div>
          </li>

          <li class="emrabeb-nav-item" v-else>
            <router-link :to="{ name: 'login' }">{{ $t('login') }}</router-link>
          </li>

          <div class="float-right">
            <LocaleSwitcher />
          </div>
        </ul>

      </div>
    </nav>


    <nav class="navbar-small">
      <div class="search">
        <a class="navbar-brand mx-auto" href="/">
          <font-awesome-icon fas icon="search" />
        </a>
      </div>

      <a class="navbar-brand mx-auto" href="/">
        <LogoComponent />
      </a>

      <div class="bars">
        <font-awesome-icon fas icon="bars" @click="toggleShowModal" />
      </div>
    </nav>
  </div>
</template>

<style scoped lang="scss">
.float-right {
  position: absolute;
  right: 15px;
}

.emrabeb-nav-item {
  margin: 0 15px;
  text-decoration: none;
  color: inherit;

  a {
    text-decoration: none;
  }

  &active {
    color: #8FC74A;
  }
}

/* Dropdown Button */
.dropbtn {
  background-color: #04AA6D;
  color: white;
  padding: 16px;
  font-size: 16px;
  border: none;
}

/* The container <div> - needed to position the dropdown content */
.dropdown {
  position: relative;
  display: inline-block;
}

/* Dropdown Content (Hidden by Default) */
.dropdown-content {
  display: none;
  position: absolute;
  background-color: #f1f1f1;
  min-width: 160px;
  box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
  z-index: 1;
}

/* Links inside the dropdown */
.dropdown-content a,
.dropdown-content span {
  color: black;
  padding: 12px 16px;
  text-decoration: none;
  display: block;
}

/* Change color of dropdown links on hover */
.dropdown-content a:hover,
.dropdown-content span:hover {
  background-color: #ddd;
  cursor: pointer;
}

/* Show the dropdown menu on hover */
.dropdown:hover .dropdown-content {
  display: block;
}

/* Change the background color of the dropdown button when the dropdown content is shown */
.dropdown:hover .dropbtn {
  background-color: #3e8e41;
}
</style>
