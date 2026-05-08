<template>
  <div class="container">
    <p> {{ error }}</p>
    <form @submit.prevent="submitForm">
      <div class="row">

        <div class="col-md-8">
          <div class="form-group">
            <input type="text" class="form-control" placeholder="Emri" v-model="babyName.name">
          </div>

          <div class="form-group">
            <div class="form-check">
              <input v-model="babyName.gender_id" type="radio" value="0" id="gender-m">
              <label class="form-check-label" for="gender-m">{{$t('male')}}</label>

              <input v-model="babyName.gender_id" type="radio" value="1" id="gender-fm">
              <label class="form-check-label" for="gender-fm">{{$t('female')}}</label>

              <input v-model="babyName.gender_id" type="radio" value="2" id="gender-m">
              <label class="form-check-label" for="gender-m">{{$t('neutral')}}</label>
            </div>
          </div>


          <div class="form-group">
            <label for="description"> Description </label>
            <textarea v-model="babyName.description" class="form-control" id="description" rows="3"></textarea>
          </div>

          <div class="form-group">
            <label for="meaning"> Meaning </label>
            <textarea v-model="babyName.meaning" class="form-control" id="meaning" rows="3" ></textarea>
          </div>
          <button type="submit" class="btn btn-brand"><font-awesome-icon v-if="inProgress" fas icon="cog" class="fa-spin"></font-awesome-icon>{{$t('submit')}}</button>
        </div>
        <div class="col-md-4">
          <hr>
          <div class="form-check" v-for="origin in origins" :key="origin.id">
            <input class="form-check-input" type="checkbox" :value="origin.id" :id="origin.id" v-model="babyName.origin_id">
            <label class="form-check-label" :for="origin.id">
              {{ origin.name }}
            </label>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script>
  import {mapGetters} from "vuex";

  export default {
    name: 'create-baby-names',
    layout: 'adminPanel',
    middleware: "auth",

    data() {
      return {
        id: this.$route.params.id,
        babyName: {
          origin_id: []
        },
        error: '',
        inProgress: false,
        loading: false,
        selectedOrigins: []
      }
    },

    computed: {
      ...mapGetters({
        origins: 'babyNames/origins',
      }),
    },

    fetch() {
      this.getOrigins();
      if(!this.id) { return }

      const url = "/api/baby-names/";
      this.$axios.get(url + this.id)
      .then((res) => {
        this.babyName = res.data;
        this.babyName.origin_id = res.data.origins.map((origin) => { return origin.id });
      })
      .catch((err) => {
        this.error = err;
        console.log('error---> ', err);
      })
    },

    methods: {
      submitForm() {
        this.inProgress = true;
        let here;
        let createdOrUpdated;
        const url = "/api/baby-names/";
        if(this.id) {
         here = this.$axios.put(url + this.id, this.babyName);
          createdOrUpdated = 'Updated';
        } else {
          here = this.$axios.post(url, this.babyName);
          createdOrUpdated = 'Created'
        }

        here.then( () => {
          this.inProgress = false;
          this.$swal.fire(
            createdOrUpdated,
            'baby name Has been created/updated',
            'success'
          );
          this.$router.push('/admin/baby-names');
        })
          .catch(({ response }) => {
            this.inProgress = false;
            this.$swal.fire(
              createdOrUpdated,
              'Article Has been' + response,
              'error'
            );
            console.log('you have an error on creating an baby name');
          })

      },

      getOrigins() {
        if (this.origins?.length > 0) {
          return
        }
        this.loading = true;
        this.$store.dispatch('babyNames/' + 'FETCH_ORIGINS')
          .then( (res) => {
            this.loading = false;
          })
          .catch((err) => {
            console.log('err --> ', err);
          });
      },

    }

  }
</script>
