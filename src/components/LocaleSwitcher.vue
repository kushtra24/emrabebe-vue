<template>
  <div class="locale-switch">
    <div @click="switchToLanguage('en')" :disabled="locale === 'en'">EN</div> |
    <div @click="switchToLanguage('de')" :disabled="locale === 'de'">DE</div>
  </div>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
const { locale } = useI18n();
// import VueTouch from 


const switchToLanguage = (lang: string) => {
  locale.value = lang;
};
</script>

<style scoped lang="scss">
.locale-switch {
  margin: 0px 5px !important;

  div {
    cursor: pointer;
    font-weight: 700;
    display: inline-block;
    margin: 0px 4px;

    &[disabled="true"] {
      color: #ccc;
      cursor: not-allowed;
    }
  }
}

// @media screen and (max-width: 600px) {
//   .locale-switch {
//     text-align: center;
//     div {
//       border: 1px solid;
//       padding: 9px 19px;
//       margin: 8px;
//     }
//   }
// }</style>