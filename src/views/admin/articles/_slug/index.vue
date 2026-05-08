<template>
  <div class="container">
    <br>
    <h3> <strong>Article: </strong>{{ article.title }}</h3>
    <br>
    <font-awesome-icon v-if="loading" icon="gear" class="fa-spin" /> icon="gear" class="fa-spin" />
    <table v-if="!loading" class="table">
      <tbody>
        <tr>
          <td><strong>Id</strong></td>
          <td>{{ article.id }}</td>
        </tr>
        <tr>
          <td><strong>Title</strong></td>
          <td>{{ article.title }}</td>
        </tr>
        <tr>
          <td><strong>Content</strong></td>
          <td>{{ article.content }}</td>
        </tr>
        <tr>
          <td><strong>Public</strong></td>
          <td>{{ article.is_public == '0' ? 'Public' : 'Draft' }}</td>
        </tr>
        <tr>
          <td><strong>Language</strong></td>
          <td>{{ article.language }}</td>
        </tr>
        <tr>
          <td><strong>Created at</strong></td>
          <td>{{ article.created_at }}</td>
        </tr>
        <tr>
          <td><strong>updated at</strong></td>
          <td>{{ article.updated_at }}</td>
        </tr>
        <tr>
          <td><strong>Categories</strong></td>
          <td v-for="cat in article.category">
            {{ cat.title }}
          </td>
        </tr>
      </tbody>
      <router-link :to="`/admin/articles/${article.slug}/edit`"><a href=""
          class="btn btn-brand px-4 mr-2 mt-3 edit">Edit</a></router-link>
      <span class="btn btn-red px-3 mt-3" @click="showDeleteModal = true">Delete</span>
    </table>

    <!-- delete Modal -->
    <delete-modal model="articles" title="Article" :urlId="slug" :showDeleteModal="showDeleteModal"></delete-modal>

  </div>
</template>

<script>
export default {
  name: "article-details",
  layout: "adminPanel",
  middleware: "auth",
  props: ['article'],

  data() {
    return {
      slug: this.$route.params.slug,
      // article: {},
      loading: false,
      showDeleteModal: false,
    }
  },

  methods: {
    // deleteArticle (){
    //   const url = "/api/articles/";
    //   this.$axios.delete(url + this.slug)
    //   .then(()=>{
    //     this.$swal.fire(
    //       'Deleted Successfully',
    //       'Article Has been' + this.actionMessage,
    //       'success'
    //     );
    //     this.$router.push('/admin/articles');
    //   })
    //   .catch((err) => {
    //     this.$swal.fire(
    //       'Not deleted',
    //       'Article Has been' + err,
    //       'error'
    //     );
    //     console.log("An error has been found: ", err);
    //   })
    // }
  },

  // fetch() {
  //     this.loading = true;
  //     const url = process.env.baseUrl + "/api/articles/";
  //     this.$axios.get(url + this.id)
  //       .then((res) => {
  //         this.loading = false;
  //         this.article = res.data;
  //         console.log(this.article);
  //       })
  //       .catch((err) => {
  //         this.loading = false;
  //         console.log('An error has been found: ', err);
  //       })
  // }
}
</script>

<style scoped></style>
