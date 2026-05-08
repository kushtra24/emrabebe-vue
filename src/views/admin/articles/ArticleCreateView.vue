<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-10">
        <h3 class="col-3">Create Article</h3>
        <hr>
      </div>
    </div>
    <ArticleForm />
  </div>
</template>

<script lang="ts" setup>
import { useStore } from 'vuex';
import ArticleForm from "@/components/ArticleForm.vue";
const store = useStore();
store.commit('articles/RESET_ARTICLE')
</script>

<style scoped></style>
