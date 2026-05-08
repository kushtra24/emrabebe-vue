<template>
  <div id="search-name-modal">
    <div class="modal-body">
      <font-awesome-icon icon="circle-xmark" class="close-nav-modal" @click="$emit('close-modal')" />

      <LoadingNames v-if="loadingSubmit" />

      <div id="tabs" v-if="!loadingSubmit">

        <div class="tab gender" v-if="tabIndex == 0">
          <div class="tab-header">
            <h3 class="title">{{ language.t('howShouldTheNamesLookLike') }}</h3>
            <h6 class="subtitle">{{ language.t('chooseGender') }}</h6>
          </div>
          <div class="tab-body">
            <div class="gender-card" :class="{ 'active': gender === '0' }" @click="gender = '0'">
              <svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="1.29519in" height="1.04548in"
                version="1.1"
                style="shape-rendering:geometricPrecision; text-rendering:geometricPrecision; image-rendering:optimizeQuality; fill-rule:evenodd; clip-rule:evenodd"
                viewBox="0 0 736.62 594.6" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:xodm="">
                <defs>
                </defs>
                <g id="Layer_x0020_1">
                  <metadata id="CorelCorpID_0Corel-Layer" />
                  <g id="_2361949933504">
                    <path class="fil0"
                      d="M432.76 32.58c24.21,3.04 60.78,20.52 78.66,31.03 57.87,34.01 100.54,88.63 120.51,152.91 2.77,8.9 6.96,36.81 11.93,41.75 7.93,7.89 26.88,-4.11 45.73,4.69 42.14,19.66 20.17,88.91 -28.49,76.56 -25.26,-6.41 -18.45,5.21 -28.22,35.67 -14.56,45.36 -28.46,69.75 -58.55,105.06 -27.91,32.76 -78.23,67.33 -136.53,81.63 -148.04,36.31 -296.15,-50.48 -333.14,-196.65 -3.91,-15.45 -2.74,-35.56 -24.2,-27.18 -13.71,5.35 -30.94,2.55 -41.59,-6.3 -22.69,-18.87 -18.35,-59.69 11.69,-70.3 26.29,-9.29 35.45,9.51 46.03,-1.98 9.1,-9.88 6.39,-95.03 99.41,-172.76 38.54,-32.2 93.61,-57.35 157.21,-60.84 37.52,-2.06 60.8,10.54 70.45,39.33 11.49,34.29 -3.95,62.51 -32.17,69.85 -39.22,10.2 -61.22,-26.99 -48.22,-52.94 3.22,-6.44 7.46,-10.33 14.9,-13.13 24.22,-9.13 31.59,12.3 25.93,21.27 -3.47,5.49 -10.42,6.48 -16.13,10.79 -10.51,7.94 -3.27,31.98 20.47,16.93 25.89,-16.42 31.09,-49.91 3.01,-68.75 -12.48,-8.37 -27.19,-9.69 -41.85,-2.91 -64.12,29.67 -30.29,119.84 34.11,114.91 42.91,-3.29 76.93,-45.64 66.55,-92.47 -4.44,-20.01 -12.88,-26.52 -17.48,-36.17zm-355 202.22c-72.27,-7.03 -102.72,74.46 -54.18,114.55 16.78,13.86 28.06,16.62 54.89,15.29 2.32,5.07 5.09,17.57 7.23,24.18 17.86,55.23 49.91,98.91 92.99,136.04 108.76,93.75 274.11,91.99 382.4,0.59 22.64,-19.11 42.35,-39.87 60.98,-68.68 32.76,-50.66 33.66,-79.73 39.6,-91.16 17.07,-1.8 32.21,1.07 51.97,-17.1 30.73,-28.24 30.04,-69.82 1.42,-96 -16.71,-15.29 -25.83,-17.11 -52.22,-18.52 -6.31,-12.27 -4.72,-36.14 -38.45,-91.81 -18.19,-30.03 -38.9,-50.92 -61.31,-70.68 -51.29,-45.23 -121.37,-69.62 -192.35,-71.43 -102.27,-2.62 -203.79,59.76 -254.35,141.45 -15.63,25.26 -33.8,64.25 -38.63,93.27z" />
                    <path class="fil0"
                      d="M275.38 358.47c9.51,83.28 105.03,114.89 158.13,55.71 6.52,-7.27 13.15,-16.46 17.9,-27.85 22.45,-53.78 -17.14,-55.03 -18.47,-31.39 -0.8,14.24 -4.19,25.69 -10.28,35.5 -10.73,17.29 -32.18,31.37 -62.44,29.1 -33.81,-2.54 -56.96,-29.47 -58.93,-56.4 -0.45,-6.18 -0.15,-13.53 -3.65,-17.96 -7.82,-9.89 -24.22,-3.9 -22.26,13.28z" />
                    <path class="fil0"
                      d="M245.38 205.75c-37.64,9.63 -49.13,46.93 -40.71,58.28 4.01,5.41 12.67,7.18 18.56,1.74 5.96,-5.51 2.87,-12.09 5.74,-20.02 7.53,-20.85 38.56,-21.99 48.81,-3.45 4.29,7.76 1.83,15.23 4.94,20.8 5.84,10.44 28.09,9.34 21.98,-17.25 -5.04,-21.9 -30.75,-47.42 -59.31,-40.11z" />
                    <path class="fil0"
                      d="M470.77 205.66c-38.13,8.61 -49,48.05 -40.83,58.63 4.06,5.26 13.21,6.72 18.63,1.37 5.48,-5.4 2.79,-12.42 5.55,-20.13 7.2,-20.13 39.38,-22.16 48.9,-2.92 3.71,7.51 2.11,15.51 5.05,20.57 6.67,11.47 27.73,7.4 21.9,-17.19 -5.23,-22.06 -30.19,-46.89 -59.21,-40.34z" />
                  </g>
                </g>
              </svg>
              <span>{{ language.t('boy') }}</span>
            </div>
            <div class="gender-card" :class="{ 'active': gender === '2' }" @click="gender = '2'"><span>{{
              language.t('neutral') }}</span></div>
            <div class="gender-card" :class="{ 'active': gender === '1' }" @click="gender = '1'">
              <svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" width="1.29843in" height="1.12172in"
                version="1.1"
                style="shape-rendering:geometricPrecision; text-rendering:geometricPrecision; image-rendering:optimizeQuality; fill-rule:evenodd; clip-rule:evenodd"
                viewBox="0 0 267.33 230.95" xmlns:xlink="http://www.w3.org/1999/xlink"
                xmlns:xodm="http://www.corel.com/coreldraw/odm/2003">
                <defs>
                </defs>
                <g id="Layer_x0020_1">
                  <metadata id="CorelCorpID_0Corel-Layer" />
                  <g id="_2360492922272">
                    <path class="fil0"
                      d="M149.18 54.18c2.59,0.74 37.06,34.56 51.03,6.41 1.16,-2.34 2,-6.3 3.12,-8.33 2.17,0.97 8.87,9.13 10.74,11.63 8.56,11.47 14.39,23.9 17.39,38.08 0.55,2.58 0.8,6.47 3.24,7.64 3.43,1.64 10.65,-3.55 18.14,2.41 9.08,7.21 6.91,24.09 -6.43,26.49 -7.75,1.4 -12.63,-5.26 -14.75,4.83 -9.27,44.12 -47.02,78.56 -98.02,78.45 -49.9,-0.1 -88.95,-36.08 -96.8,-79.75 -1.67,-9.26 -7.91,-2.38 -15.52,-3.47 -5.93,-0.85 -10.24,-4.74 -11.72,-10.01 -2.75,-9.81 3.2,-19.01 13.22,-19.49 8.2,-0.4 11.85,6.24 13.97,-4.91 2.67,-14.05 8.69,-27.09 16.59,-38.41 1.63,-2.34 8.21,-10.73 10.15,-11.65 2.43,4.38 1.96,8.01 7.95,13.41 4.26,3.84 9.96,5.2 16.59,3.59 13.83,-3.36 20.72,-11.76 27.09,-15.47 2.56,0.98 7.1,6.68 18.06,6.06 7.61,-0.43 11.1,-3.77 15.94,-7.49zm-20.69 -29.74c2.97,-0.24 11.78,-0.77 14.07,0.53 1.68,0.95 4.63,7.31 4.78,10.18 0.96,18.76 -20.89,22.82 -28.35,11.32 -3.64,-5.62 -4.89,-11.8 -0.99,-17.73 3.21,-4.88 3.62,-3.73 10.49,-4.29zm25.79 1.48c6.09,-5.94 15.77,-13.75 25.54,-16.34 15.47,-4.1 15.57,13.37 15.75,25.57 0.16,11.01 -0.16,30.27 -14.61,27.09 -9.44,-2.08 -21.01,-10.95 -25.88,-15.75 0.13,-1.72 0.74,-3.88 1.66,-5.04 4.7,-0.16 9.56,-0.05 14.27,-0.06 4.42,-0 9.29,0.4 9.18,-4.56 -0.11,-4.87 -4.74,-4.54 -9.18,-4.54 -4.62,0 -9.24,-0 -13.85,-0 -1.44,-0.63 -0.41,0.39 -1.19,-1.43l-1.68 -4.95zm-45.29 22.87c-3.42,1.7 -31.19,27.7 -36.53,3.87 -1.26,-5.61 -1.83,-11.77 -1.71,-17.93 0.21,-11.49 0.24,-27.53 14.12,-25.49 7.91,1.16 20.49,10.11 25.08,14.62 -0.42,1.38 -1.23,2.56 -1.75,3.94 -0.54,1.45 -1,2.8 -1.36,4.49 -4.91,0 -9.84,-0.05 -14.76,-0.04 -4.35,0 -10.06,-0.74 -10.07,4.57 -0.01,5.42 5.59,4.53 10.07,4.59 4.87,0.07 9.86,0 14.67,-0.01l2.24 7.37zm-80.49 51.31c-9.73,0.08 -13.75,0.4 -20.27,6.12 -10.82,9.49 -11.24,25.28 0.32,35.57 7.19,6.41 12.76,5.67 20.2,5.74 1.8,10.5 8.72,24.85 14.21,33.29 6.31,9.72 14.3,18.6 22.09,24.98 17.29,14.17 40.9,25.14 69.45,25.17 37.75,0.04 73.72,-21.23 91.59,-50.48 2.98,-4.88 5.72,-9.89 8.13,-15.35 2.06,-4.65 5.76,-16.94 6.08,-17.42 4.13,-0.22 8,0.14 11.5,-1.53 17.36,-8.26 20.64,-27.73 7.51,-39.76 -5.54,-5.08 -9.75,-6.11 -18.59,-6.45 -0.07,-0.1 -0.14,-0.24 -0.18,-0.32l-2.74 -9c-1.08,-3.26 -1.98,-5.72 -3.17,-8.67 -5.49,-13.66 -19.64,-34.3 -29.99,-40.93 -0.66,-12.46 0.52,-18.56 -4.35,-29.31 -3.27,-7.22 -10.42,-13.54 -21.14,-11.24 -8.3,1.78 -16.07,6.84 -22.17,11.4 -4.63,3.46 -4.47,5.23 -11.88,3.83 -2.52,-0.48 -13.24,-8.26 -25.99,-0.18 -3.93,2.49 -3.56,0.75 -10.34,-4.19 -6.33,-4.61 -14.23,-9.66 -22.74,-11.01 -27.87,-4.43 -24.1,42.1 -24.21,42.37 -1.38,1.69 -4.01,4.06 -5.63,5.65 -5.21,5.13 -10.74,12.8 -14.72,19.28 -5.27,8.58 -11.12,21.58 -12.95,32.46z" />
                    <path class="fil0"
                      d="M103.89 137.96c-7.93,2.06 -0.94,17.7 2.85,23.2 4.16,6.03 10.87,11.07 19.71,13.36 9.94,2.58 19.73,-0.85 26.09,-5.4 14.07,-10.08 18.51,-31.07 10.07,-31.3 -5.93,-0.16 -4.41,6.32 -5.59,10.99 -5.93,23.46 -41.55,23.51 -47.01,-1.06 -0.4,-1.79 0.62,-11.53 -6.12,-9.78z" />
                    <path class="fil0"
                      d="M91.62 89.15c-13.75,3.28 -18.21,16.99 -14.83,21.33 1.35,1.74 4.69,2.27 6.63,0.4 2.11,-2.04 0.94,-4.08 2.07,-7.18 2.82,-7.72 14.29,-7.6 17.7,-1.53 1.5,2.68 0.83,5.2 1.84,7.4 1.99,4.32 10.19,3.43 8.22,-5.27 -1.83,-8.12 -10.85,-17.73 -21.63,-15.16z" />
                    <path class="fil0"
                      d="M169.67 89.12c-13.81,3.18 -17.84,16.88 -15.21,20.93 1.44,2.21 4.68,2.58 6.53,1.13 2.46,-1.93 1.37,-3.7 2.24,-7.01 1.21,-4.58 6.08,-7.33 12.14,-6.06 2.57,0.54 4.16,1.89 5.41,3.66 2.14,3.04 0.99,4.47 1.92,7.41 1.28,4.04 10.2,5.04 8.46,-4.69 -1.52,-8.51 -11.27,-17.71 -21.49,-15.36z" />
                  </g>
                </g>
              </svg>
              <span>{{ language.t('girl') }}</span>
            </div>
          </div>
        </div>

        <div class="tab character" v-if="tabIndex == 1">
          <div class="tab-header">
            <h3 class="title">{{ language.t('howShouldTheNamesLookLike') }}</h3>
            <h6 class="subtitle">{{ language.t('chooseLetter') }}</h6>
          </div>
          <div class="tab-body">
            <span class="char-card" @click="chosenCharacter('')"
              :class="{ 'active': char.length == 0, 'al-cards': locale === 'al' }">All</span>
            <span class="char-card" v-for="character in alphabet" :key="character" @click="chosenCharacter(character)"
              :class="{ 'active': char.includes(character), 'al-cards': locale === 'al' }">
              {{ character }}
            </span>
          </div>
        </div>

        <div class="tab origin" v-if="tabIndex == 2">
          <div class="tab-header">
            <h3 class="title">{{ language.t('howShouldTheNamesLookLike') }}</h3>
            <h6 class="subtitle">{{ language.t('chooseOrigin') }}</h6>
          </div>
          <input type="text" name="search" id="search-origin" :placeholder="language.t('searchOrigin')"
            v-model="searchTerm">
          <div class="tab-body">
            <font-awesome-icon fas icon="spinner" id="loadingOrigins" class="fa-spin" v-if="loading" title="bold" />
            <span class="origin-card" v-for="anOrigin in filterOrigins" :key="anOrigin.id"
              @click="chosenOrigin(anOrigin)" :class="{ 'active': origin.includes(anOrigin) }">
              {{ anOrigin.name }}
            </span>
          </div>
        </div>

      </div>

      <div id="modal-tab-navoigation-wrapper">
        <ButtonComponent id="modal-nav-back-btn" class="modal-navigation btn " @click="tabIndex--"
          v-if="tabIndex > 0 && origin.length == 0">back</ButtonComponent>
        <div class="text-muted modal-navigation" v-if="origin.length == 0">{{ tabIndex + 1 }} / 3 </div>
        <ButtonComponent id="modal-next-back-btn" class="modal-navigation btn btn-brand" @click="incrementTabIndex()"
          v-if="tabIndex < 2 && gender != ''">Next</ButtonComponent>

        <transition name="tray">
          <ButtonComponent id="search-names-button" @click="onSubmit" v-if="tabIndex == 2 && origin.length > 0">{{
            language.t('search') }}</ButtonComponent>
        </transition>
      </div>

    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, computed } from 'vue';
import { useStore } from "vuex";
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import LoadingNames from '@/components/LoadingNames.vue'
import ButtonComponent from '@/components/ButtonComponent.vue'
import type { OriginType } from '@/types/OriginType';

const { locale } = useI18n();
const language = useI18n();

const selectedIndex = ref<number>(0);
const tabIndex = ref<number>(0);
const loading = ref<boolean>(false);
const gender = ref<string>('');
const char = ref<any>([]);
const origin = ref<Array<OriginType>>([]);
const searchTerm = ref<string>('');
const loadingSubmit = ref<boolean>(false);
const characters = ref<Array<string>>(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'x', 'y', 'z']);
const characters_sq = ref<Array<string>>(['a', 'b', 'c', 'ç', 'd', 'dh', 'e', 'ë', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'll', 'm', 'n', 'nj', 'o', 'p', 'q', 'r', 'rr', 's', 'sh', 't', 'u', 'v', 'x', 'xh', 'y', 'z', 'zh']);
const store = useStore();

onMounted(() => {
  // this.tabs = this.$children;
  origin.value = [];
});

const alphabet = computed(() => {
  if (locale.value === 'al') {
    return characters_sq.value;
  } else {
    return characters.value;
  }
})

const filterOrigins = computed(() => {
  return origins.value?.filter((origin: any) => {
    return origin.name.toLowerCase().includes(searchTerm.value.toLowerCase())
  });
})


const origins = computed(() => store.getters['babyNames/origins']);

function incrementTabIndex() {
  tabIndex.value++;
  if (tabIndex.value === 2) {
    fetchOrigins();
  }
}

function chosenCharacter(character: string) {
  if (char.value.includes(character)) {
    const index = char.value.indexOf(character);
    char.value.splice(index, 1);
  } else {
    char.value.push(character);
  }
}

function chosenOrigin(originObject: OriginType) {
  // if more then 3 selected remove first of three chosen origins
  if (origin.value.length > 2) {
    origin.value.shift();
  }

  // if the same is chosen remove from chosen origins, othervice add it
  if (origin.value.includes(originObject)) {
    const index = origin.value.indexOf(originObject);
    origin.value.splice(index, 1);
  } else {
    origin.value.push(originObject);
  }
}

function fetchOrigins() {

  if (origins.value?.length > 0) {
    return;
  }

  loading.value = true;
  store.dispatch('babyNames/FETCH_ORIGINS', { language: locale.value })
    .then((res: any) => {
      loading.value = false;
    })
    .catch((err: any) => {
      console.log('err --> ', err);
    });
}


function updateSearchQuery(gender: string, char: any, origin: any) {
  store.commit('babyNames/UPDATE_GENDER', gender);
  store.commit('babyNames/UPDATE_CHAR', char);
  store.commit('babyNames/UPDATE_ORIGIN', origin);
}

const router = useRouter();
const onSubmit = (async () => {
  loadingSubmit.value = true;

  const genderValue = gender.value;
  const charValue = char.value;
  const originValue = origin.value;

  updateSearchQuery(genderValue, charValue, originValue);
  await store.dispatch('babyNames/' + 'fetch_baby_names', { gender: genderValue, char: charValue, origin: originValue, locale: locale.value })
  await router.push({ name: 'results' })
})

</script>

<style scoped lang="scss">
#search-name-modal {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.6);
  overflow: scroll;
}

@media (min-width: 720px) {
  .modal-body {
    margin: 0;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}

.modal-body {
  background-color: white;
  width: 80%;
  border-radius: 5px;
  margin: 0 auto;
  padding-bottom: 55px;

  .close-nav-modal {
    font-size: 40px;
    color: #000;
    position: absolute;
    top: -12px;
    left: -12px;

    &:hover {
      color: red;
      cursor: pointer;
    }
  }

  >svg {
    width: 30px;
  }
}

#next-tab-button {
  width: 126px;
  position: absolute;
  top: 7px;
  right: 20px;
}

.title {
  font-size: 20px;
  font-weight: bold;
  text-align: center;
  color: #8fc74a;
}

.subtitle {
  font-size: 0.8em;
  text-align: center;
  width: 50%;
  margin: 0 auto;
}

.nav-tabs .nav-link.active {
  color: #8fc74a !important;
}

.nav-tabs {
  .nav-link.active {
    color: #8fc74a;
  }
}

#modal-tab-navoigation-wrapper {
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translate(-50%, -50%);
}

.modal-navigation {
  display: inline-block;
  // margin: 0 33px;
}

#modal-nav-back-btn {
  color: white;
  position: absolute;
  bottom: 0;
  left: -93px;
}

#modal-next-back-btn {
  position: absolute;
  bottom: 0;
  left: 72px;
}

// .tab.origin {
//   height: 50vh;
// }

// .modal-name-content {
//   display: flex;
//   flex-direction: row;
//   flex-wrap: wrap;
//   align-content: center;
//   align-items: center;
//   justify-content: space-around;
// }

#tabs {
  font-family: 'Raleway', sans-serif;
  padding: 15px;
}

.tab {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.tab-body {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;

}

.origin {
  &.tab {
    align-items: center;
  }

  .tab-body {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    width: 94%;
    overflow: auto;
  }
}

.gender-card {
  border: 3px solid #ccc;
  border-radius: 10px;
  display: flex;
  width: 23%;
  height: 296px;
  justify-content: space-around;
  margin-top: 33px;
  flex-direction: column;
  flex-wrap: nowrap;
  align-items: center;

  &:hover {
    border-color: #8fc74a;
    cursor: pointer;

    img {
      color: #8fc74a;
    }

    svg {
      fill: #8fc74a;
    }

    span {
      color: #8fc74a;
    }
  }

  &.active {
    border-color: #8fc74a;

    img {
      color: #8fc74a;
    }

    svg {
      fill: #8fc74a;
    }

    span {
      color: #8fc74a;
    }
  }

  span {
    text-align: center;
  }
}

.char-card {
  border: 2px solid #ccc;
  width: 140px;
  height: 80px;
  border-radius: 5px;
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  align-content: center;
  justify-content: center;
  align-items: center;
  margin: 5px;
  font-size: 25px;
  text-transform: uppercase;

  &:hover {
    border-color: #8fc74a;
    cursor: pointer;
    color: #8fc74a;
  }

  &.active {
    border-color: #8fc74a;
    background: #8fc74a;
    color: white;

    img {
      color: white;
    }

    &:hover {
      border-color: #8fc74a;
      background: white;
      cursor: pointer;
      color: #8fc74a;
    }
  }

  &.al-cards {
    height: 60px;
  }
}

#loadingOrigins {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
}

.mdoal-content-wrapper {
  overflow: auto;
  height: 48vh;
  width: 95%;
  overflow-x: hidden;
}

.origin-card {
  border: 2px solid #ccc;
  margin: 5px;
  padding: 5px;
  border-radius: 7px;
  display: inline-block;

  &.active {
    border-color: #8fc74a;
    background: #8fc74a;
    color: white;

    &:hover {
      border-color: #8fc74a;
      background: white;
      cursor: pointer;
      color: #8fc74a;
    }
  }

  &:hover {
    border-color: #8fc74a;
    cursor: pointer;
    color: #8fc74a;
  }
}

#search-origin {
  display: block;
  width: 94%;
  margin: 6px auto;
  border-radius: 4px;
  padding: 5px 8px;
}

#search-names-button {
  width: 226px;
  margin-top: -18px;
  background: #8fc74a;
}

.tray-enter,
.tray-leave-to {
  opacity: 0
}

.tray-leave,
.tray-enter-to {
  opacity: 1
}

.tray-enter-active,
.tray-leave-active {
  transition: opacity 900ms
}

@media screen and (max-width: 480px) {

  .gender {
    .tab-body {
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      flex: 1;
    }
  }

  .character {
    .tab-body {
      display: flex;
      flex-wrap: wrap;
      align-items: stretch;
      justify-content: space-around;
      overflow: auto;
      flex: 1;
    }
  }

  .origin {
    .tab-body {
      display: flex;
      flex-wrap: wrap;
      overflow: auto;
      flex: 1;
      justify-content: flex-start;
    }
  }


  .gender-card {
    width: 100%;
    height: calc(100% / 4);
    margin-top: inherit;
    flex-direction: row;
    flex-wrap: nowrap;

    svg {
      width: 49px;
    }
  }

  .subtitle {
    width: inherit;
  }

  .char-card {
    width: 42px;
    height: inherit;
    font-size: 21px;
  }

  /* width */
  ::-webkit-scrollbar {
    width: 10px;
  }

  /* Track */
  ::-webkit-scrollbar-track {
    background: #f1f1f1;
  }

  /* Handle */
  ::-webkit-scrollbar-thumb {
    background: #8fc74a;
    transition: all 0.5s ease-in-out;
  }

  /* Handle on hover */
  ::-webkit-scrollbar-thumb:hover {
    background: #8fc74a;
  }


}
</style>@/types/Origin