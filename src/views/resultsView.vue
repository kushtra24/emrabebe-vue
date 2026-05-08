<template>

  <div id="results">
    <NavModal v-if="showModal" @close-nav-modal="toggleShowModal" />
    <!-- <TopNav /> -->
    <div class="results-side-bar-left">
      <div class="results-menu">
        <font-awesome-icon fas icon="bars" @click="toggleShowModal"></font-awesome-icon>
      </div>
      <LogoComponent />

      <section class="filter-arguments">
        <h4 class="mb-4 text-muted choice-text">{{ $t('youChose') }}</h4>
        <p><b>{{ $t("gender") }}</b>: {{ $t(gender) }}</p>
        <p class="commaSeperatedList"> <b>{{ $t('character') }}</b>: <span v-for="(item, index) in searchQuery.char"
            :key="index">{{ item }}</span></p>
        <!-- <p class="commaSeperatedList"> <b>{{ $t('origin') }}</b>: <span v-for="origin in searchQuery.origin" :key="origin.id"> {{ origin ?? origin.name }}</span></p> -->
      </section>

      <section class="results-articles">
        <div class="article" v-for="article in randomArticles" :key="article.id">
          <div class="row">
            <div class="col-3">
              <img v-if="article.photo === 'defaultArticle.png'" src="https://via.placeholder.com/80/"
                :alt="article.title">
              <img v-else :src="`${baseUrl}storage/articles/${article?.photo}`" :alt="article.title"
                class="img-fluid img-thumbnail">

            </div>
            <div class="col-9 ">
              <router-link :to="`blog/${article.slug}`">{{ article.title }}</router-link>
              <p class="small-date"> {{ article.created_at }}</p>
            </div>
          </div>
        </div>
      </section>
    </div>

    <section class="results-content">

      <div class="results-top-ad"></div>

      <div class="row mt-5">
        <div class="col-md-4">

          <div class="row">
            <div class=" col-5 d-flex align-items-center">
              <!-- <font-awesome-icon fas icon="angle-left" class="fa-2x fa-fw results-back-button" /> -->
              <h4 class="names text-muted fw-light">{{ $t('result') }} </h4>
            </div>
            <div class="rez-button col-7">
              <div type="button" class="btn btn-brand float-right" @click="toggleSuggestNewModal">
                <font-awesome-icon fas icon="pencil-alt"></font-awesome-icon>
                <span> {{ $t('propose') }}</span>
              </div>

            </div>
            <section v-if="typeof items !== 'string'" class="col-12">
              <span>{{ items ? items.length : 0 }} <span v-if="items.length > 1 || items.length < 1">
                  {{ $t('namesFound') }}</span> <span v-if="items.length === 1"> {{ $t('nameFound') }}</span></span>
            </section>
          </div>
        </div>
        <div class="col-md-3 ml-auto result-favorite-title">
          <h4 class="fav-names text-muted fw-light"> {{ $t('preferredNames') }}</h4>
        </div>
      </div>

      <div class="row">
        <div class="col-md-4 name-list">
          <font-awesome-icon v-if="!items.length" fas icon="cog"
            class="fa-spin fa-4x absolute-center"></font-awesome-icon>
          <div v-if="items.length <= 0">
            <p>{{ $t('nothingFound') }}</p>
          </div>
          <div v-else-if="items.length > 0">
            <RecycleScroller class="scroller" :items="items" :item-size="100" key-field="id" v-slot="{ item }">
              <SingleNameItem :source="item">
              </SingleNameItem>
            </RecycleScroller>
          </div>
        </div>

        <div class="col-4 mt-3 name-details-desktop" v-if="Object.keys(nameDetails).length !== 0">
          <div class="card">
            <div class="card-body">
              <h1>{{ nameDetails.name }}</h1>
              <div class="origin-wrapper">
                <h5>{{ $t('origin') }}:</h5>
                <p>{{ nameDetails.origin }}</p>
              </div>
              <div class="meaning-wrapper">
                <h5>{{ $t('meaning') }}</h5>
                <div>
                  {{ nameDetails.meaning }}
                </div>
              </div>
              <div class="suggest-change" @click="toggleSuggestChangeModal">
                <font-awesome-icon fas icon="pencil-alt"></font-awesome-icon>
                <span> {{ $t('suggestChange') }}</span>
                <!--                <router-link :to="{ path: '/suggest-name', query: { suggest_change: true, id: nameDetails.id }}"> {{ $t('suggestChange') }}</router-link>-->
              </div>
            </div>
          </div>
        </div>

        <div class="col-3 ml-auto results-right-bar">
          <!-- filter -->
          <div class="right-field card main-card mt-3 floating-card">
            <div class="card-body">
              <FavoritesNameList />
            </div>
          </div>
          <!-- ad -->
          <div class="main-ad card mt-4 hide">
          </div>
        </div>
      </div>
    </section>

    <div id="result-favorite-modal" :class="{ favModalActive: isActive }">
      <div class="favorites-name-phone-wrapper">
        <FavoritesNameList />
      </div>
    </div>

    <div id="result-favorite-circle" @click="toggleFavModalPhone">
      <span>{{ favNames.length }}</span>
    </div>

    <SuggestChangeName v-if="showSuggestChangeModal" @close-suggest-modal="toggleSuggestChangeModal" />
    <SuggestNewName v-if="showSuggestNewModal" @close-suggestNew-modal="toggleSuggestNewModal" />
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import SingleNameItem from '@/components/SingleNameItem.vue';
import NavModal from '@/components/NavModal.vue';
import LogoComponent from '@/components/LogoComponent.vue';
import FavoritesNameList from '@/components/FavoritesNameList.vue';
import SuggestChangeName from '@/components/SuggestChangeName.vue';
import SuggestNewName from '@/components/SuggestNewName.vue';

const baseUrl = ref(import.meta.env.VITE_BASE_URL)
const isActive = ref<boolean>(false)
const showModal = ref<boolean>(false)
const showSuggestChangeModal = ref<boolean>(false)
const showSuggestNewModal = ref<boolean>(false)
const store = useStore();
const router = useRouter();

const favNames = computed(() => store.getters['babyNames/favNames'])
const items = computed(() => store.getters['babyNames/babyNames'])
const searchQuery = computed(() => store.getters['babyNames/formData'])
const randomArticles = computed(() => store.getters['articles/randomArticles'])
const nameDetails = computed(() => store.getters['babyNames/nameDetails'])

const gender = computed(() => {
  {
    if (searchQuery.value.gender === "0") {
      return 'male'
    } else if (searchQuery.value.gender === "1") {
      return 'female'
    } else if (searchQuery.value.gender === "2") {
      return 'neutral'
    } else {
      return 'NA'
    }
  }
})
onMounted(async () => {
  await store.dispatch('articles/FETCH_RANDOM_ARTICLES')
  // if (items?.value.length < 1) {
  //   router.push('/');
  // }
});

// function dispatch(componentName: string, eventName: string, ...rest: any[]) {
//   const instance = getCurrentInstance();
//   let parent = instance?.parent || instance?.root;
//   let name = parent?.type.name;

//   while (parent && (!name || name !== componentName)) {
//     parent = parent.parent;
//     if (parent) {
//       name = parent.type.name;
//     }
//   }

//   if (parent) {
//     parent.emit(eventName, ...rest);
//   }
// };

// vue2 options api
// dispatch(componentName, eventName, ...rest) {
//   let parent = this.$parent || this.$root
//   let name = parent.$options.name

//   while (parent && (!name || name !== componentName)) {
//     parent = parent.$parent
//     if (parent) {
//       name = parent.$options.name
//     }
//   }

//   if (parent) {
//     parent.$emit.apply(parent, [eventName].concat(rest))
//   }
// },

function toggleFavModalPhone() {
  isActive.value = !isActive.value;
}

function toggleShowModal() {
  showModal.value = !showModal.value;
}

function toggleSuggestChangeModal() {
  showSuggestChangeModal.value = !showSuggestChangeModal.value;
}

function toggleSuggestNewModal() {
  showSuggestNewModal.value = !showSuggestNewModal.value;
}

</script>

<style scoped lang="scss">
.scroller {
  height: 73vh;
}

.user {
  height: 150px;
  padding: 0 12px;
  display: flex;
  align-items: center;
}

.commaSeperatedList span:not(:last-child)::after {
  content: ',';
}

.filter-arguments p {
  margin: 0;
}

@media screen and (max-width: 480px) {
  h2 {
    font-size: 1.5em;
  }
}
</style>
