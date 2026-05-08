<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-10">
        <!--      <router-link :to="`/articles/${article.slug}`" class=" col-1"><</router-link>-->
        <h3 class="col-3">Edit Article</h3>
        <hr>
      </div>
      <div class="col-2">
        <router-link :to="`/admin/articles/${slug}`" class="btn btn-danger">back to article</router-link>
      </div>
    </div>
    <article-form></article-form>
  </div>
</template>

<script>
import ArticleForm from "~/components/ArticleForm";

export default {
  components: { ArticleForm },

  data() {
    return {
      slug: this.$route.params.slug,
    }
  }

}
</script>
