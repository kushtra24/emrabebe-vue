<template>
  <div id="home">
    <TopNav />
    <img src="../assets/images/beba.jpg" alt="baby" class="baby" width="100%" height="100%">

    <!-- content -->
    <div class="search-names-form">
      <LogoComponent />
      <br>
      <h4 class="text-center">{{ $t('howDoYouWantYourNameToBe') }}</h4>
      <hr class="divider mt-2 mb-5">
      <div class="d-grid gap-2 mt-4">
        <button type="submit" class="btn btn-brand btn-block" @click="showSearchNameModal = true">{{ $t('search')
          }}</button>
      </div>
      <!-- <filter-form /> -->
    </div>

    <!-- mobile content -->
    <section id="content-mob">
      <h1 class="text-muted">{{ $t('searchBabyNames') }}</h1>
      <p class="small text-muted">{{ $t('biggestResource') }}</p>
    </section>


    <p class="copyright small text-muted "> © {{ year }} emrabebe.com
      <span>
        <router-link to="privacy-policy">Privacy
          Policy</router-link>
      </span> | <span> <router-link to="terms-and-conditions">Terms & Conditions</router-link></span>
    </p>
    <Transition name="tray">
      <SearchNameModal v-if="showSearchNameModal" @close-modal="showSearchNameModal = false"></SearchNameModal>
    </Transition><!-- delete Modal -->
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import TopNav from '@/components/TopNav.vue'
import LogoComponent from "@/components/LogoComponent.vue"
import SearchNameModal from "@/components/SearchNameModal.vue"

const showSearchNameModal = ref<boolean>(false)
const year = computed(() => {
  return new Date().getFullYear();
})

</script>

<style scoped lang="scss">
.emra-bebe-logo {
  width: 310px;
  display: block;
  margin: auto;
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
</style>
