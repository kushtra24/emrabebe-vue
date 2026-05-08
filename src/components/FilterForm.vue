<template>
    <form @submit.prevent="onSubmit">
        <p>{{ errors }}</p>
        <div class="d-flex justify-content-center mt-3 mx-auto">
            <div class="form-check form-check-inline">
            <input :value="searchQuery.gender" :checked="searchQuery.gender === 1" @change="updateGender(0)" class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1" value="0" >
            <label class="form-check-label" for="inlineRadio1">{{$t('female')}}</label>
            </div>
            <div class="form-check form-check-inline">
            <input :value="searchQuery.gender" :checked="searchQuery.gender === 0" @change="updateGender(1)" class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2" value="1" >
            <label class="form-check-label" for="inlineRadio2">{{$t('male')}}</label>
            </div>
            <div class="form-check form-check-inline">
            <input :value="searchQuery.gender" :checked="searchQuery.gender === 2" @change="updateGender(1)" class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2" value="1" >
            <label class="form-check-label" for="inlineRadio2">{{$t('male')}}</label>
            </div>
        </div>
        <div class="mt-3">
          <div class="form-group">
<!--                <characters :value="searchQuery.char"/>-->
            <select class="form-select form-control" aria-label="Default select example" :value="searchQuery.char"  @change="updateChar($event)">
              <option value="">{{$t('character')}}</option>
              <option value="a">a</option>
              <option value="b">b</option>
              <option value="c">c</option>
              <option value="c" v-if="$i18n.locale === 'al'">ç</option>
              <option value="d">d</option>
              <option value="e">e</option>
              <option value="c" v-if="$i18n.locale === 'al'">ë</option>
              <option value="f">f</option>
              <option value="g">g</option>
              <option value="h">h</option>
              <option value="i">i</option>
              <option value="j">j</option>
              <option value="k">k</option>
              <option value="l">l</option>
              <option value="m">m</option>
              <option value="n">n</option>
              <option value="o">o</option>
              <option value="p">p</option>
              <option value="q">q</option>
              <option value="r">r</option>
              <option value="s">s</option>
              <option value="t">t</option>
              <option value="u">u</option>
              <option value="v">v</option>
              <option value="w">w</option>
              <option value="x">x</option>
              <option value="y">y</option>
              <option value="z">z</option>
            </select>
          </div>
          <div class="form-group">

<!--            <div id="app">-->
<!--              <div style="max-width: 400px; margin: 0 auto;">-->
<!--                <p>Selected: {{selectedValue}}</p>-->
<!--                <FilterableDropdown-->
<!--                  v-model="selectedValue"-->
<!--                  :items="origins"-->
<!--                  :showEmptyItem="true"-->
<!--                  :disabled="false"-->
<!--                  :ignoreCase="true"-->
<!--                  :getQuery="'babyNames/FETCH_ORIGINS'"-->
<!--                  emptyItemValue="SAMPLE_EMPTY_VALUE"-->
<!--                  emptyItemText=""-->
<!--                  placeholder="Please select..."-->
<!--                  name="origin"-->
<!--                  idKey="id"-->
<!--                  valueKey="name"-->
<!--                  textKey="name"-->
<!--                  filterTargetKey="name"-->
<!--                />-->
<!--              </div>-->
<!--            </div>-->

            <select @click="getOrigins" :value="searchQuery.origin" class="form-select form-control" @change="updateOrigin($event)">
              <option v-if="loading">{{$t('loading')}}</option>
              <option value="">{{$t('origin')}}</option>

              <option value="2" v-if="$i18n.locale === 'al'" >Shqiptari</option>
              <option value="2" v-if="$i18n.locale === 'al'" >Muslimane</option>
              <option value="2" v-if="$i18n.locale === 'al'" >Krishtere</option>
              <option value="2" v-if="$i18n.locale === 'de'" >Deutsch</option>
              <option value="2" v-if="$i18n.locale === 'de'" >Österreich</option>
              <option value="2" v-if="$i18n.locale === 'de'" >Kristentum</option>
              <option value="2" v-if="$i18n.locale === 'de'" >Jüdisch</option>
              <option value="2" v-if="$i18n.locale === 'de'" >Islam</option>
              <option value="2" v-if="$i18n.locale === 'en'" >Englisch</option>

              <option v-if="origins && item.active" v-for="(item, index) in origins" :key="index" :value="item.id">
                  <template v-if="$i18n.locale">{{ item.native }} ({{item.name}})</template>
<!--                  <template v-if="$i18n.locale.de">{{item.name_de}} Deutsch</template>-->
<!--                  <template v-if="$i18n.locale === 'al'">{{item.name_al}} Shqip man</template>-->
              </option>
            </select>

          </div>
            <div class="d-grid gap-2 mt-4">
                <button type="submit" class="btn btn-brand btn-block">{{$t('search')}}
                  <font-awesome-icon fas icon="spinner" class="fa-spin" :class="{ 'hide': !loading }" title="bold"/>
                </button>
            </div>
<!--          <a @click="onSubmit" class="search-all-names small text-muted mt-1">Shiko te gjitha pa filter</a>-->
        </div>
    </form>
</template>
<script>
import {mapGetters} from "vuex";
import FilterableDropdown from "~/components/FilterableSelect";

export default {
  name: "filterForm",
  components: {
    FilterableDropdown
  },
  data() {
    return {
      selectedValue: null,
      loading: false,
      // origins: '',
      // searchQuery: {},
      errors: ''
    }
  },

  computed: {
    ...mapGetters({
      searchQuery: 'babyNames/formData',
      origins: 'babyNames/origins',
    }),
  },

  methods: {
    
    updateGender (e) {
      this.$store.commit('babyNames/UPDATE_GENDER', e);
    },
    updateChar(e) {
      this.$store.commit('babyNames/UPDATE_CHAR', e.target.value);
    },
    updateOrigin(e) {
      this.$store.commit('babyNames/UPDATE_ORIGIN', e.target.value);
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

    onSubmit() {
      this.loading = true;
      this.$store.dispatch('babyNames/' + 'fetch_baby_names', this.searchQuery)
        .then(() => {
          this.loading = false;
          this.$router.push(this.localePath('/results'));
        })
        .catch(({ response }) => {
          this.loading = false;
          if (response?.data?.errors) {
            this.errors = response?.data?.errors
          } else {
            this.errors = response?.data
          }
        })
    },

  },



}
</script>

<style scoped lang="scss">
  .hide {
   display: none;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  body {
    font-size: 10px;
    font-family: Arial, Helvetica, sans-serif;
    * {
      font-size: 1rem;
    }
    input[type="text"] {
      padding: 4px;
    }
  }
</style>
