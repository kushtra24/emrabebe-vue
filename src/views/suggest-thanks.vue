<template>
  <div id="suggest-name">
    <div class="absolute-center">
      <logo />
      <h1>{{ $t('thanks') }}</h1>
      <router-link to="/" class="btn btn-brand">{{ $t('searchName') }}</router-link>
      <router-link to="/suggest-name" class="btn btn-default">{{ $t('suggestAnother') }}</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: "suggest-thanks",
  layout: 'blank',
}
</script>

<style scoped></style>
