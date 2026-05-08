<template>
  <router-view />
  <!-- <CookieBox /> -->
</template>

<script lang="ts" setup>
import { onMounted, watch } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'

const route = useRoute();

watch(() => route.params, () => {
  useHead({
    title: route.params.title as string,
    meta: [
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'description', content: "The only online source for baby names, meanings, origin, gender and more, unique baby names and trends." },
      { name: 'keywords', content: 'baby names, names, first name, last name, unique, girl names, boy names, non binary names, neutral names, name meanings, meaning of a name, name origin, personal names' },
      // OpenGraph data (Most widely used)
      { property: 'og:title', content: 'emrabebe.com - baby names, gender, meaning and letter specific names' },
      { property: 'og:site_name', content: 'emrabebe.com' },
      // The list of types is available here: http://ogp.me/#types
      { property: 'og:type', content: 'website' },
      // Should the the same as your canonical link, see below.
      { property: 'og:url', content: 'https://www.emrabebe.com/' },
      { property: 'og:image', content: 'https://www.emrabebe.com/images/emrabebe-social.png' },
      // Often the same as your meta description, but not always.
      { property: 'og:description', content: 'The only online source for baby names, meanings, origin, gender and more, unique baby names and trends.' },
      // Twitter card
      { name: 'twitter:card', content: 'emrabebe.com - baby names' },
      { name: 'twitter:site', content: 'https://www.emrabebe.com/' },
      { name: 'twitter:title', content: 'emrabebe.com - baby names, gender, meaning and letter specific names' },
      { name: 'twitter:description', content: 'The only online source for baby names, meanings, origin, gender and more, unique baby names and trends.' },
      // Your twitter handle, if you have one.
      { name: 'twitter:creator', content: '@emrabebe.com' },
      { name: 'twitter:image:src', content: 'https://www.emrabebe.com/images/emrabebe-social.png' }
    ],
    link: [{ rel: 'canonical', href: 'https://www.emrabebe.com' + route.path }]
  })
});

</script>
