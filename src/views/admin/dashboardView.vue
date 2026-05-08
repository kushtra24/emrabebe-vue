<template>
  <div>
    <h1 class="dashboard">Dashboard</h1>
    <div class="card" title="private Dashboard">
      <p> Name: {{ user.name }}</p>
      <p>ID: {{ user.id }}</p>
      <p>Role: {{ user.role }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { useStore } from 'vuex'
const store = useStore()

const user = computed(() => store.getters['users/user'])

</script>
