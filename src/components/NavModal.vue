<template>
  <div class="nav-modal-container">
    <font-awesome-icon far icon="times-circle" class="close-nav-modal" @click="close" />
    <ul>
      <li>
        <router-link :to="{ name: 'home' }">{{ $t('searchName') }}</router-link>
      </li>
      <li>
        <router-link :to="{ name: 'blog' }">{{ $t('advice') }}</router-link>
      </li>
      <li>
        <router-link :to="{ name: 'about' }">{{ $t('about') }}</router-link>
      </li>
      <li>
        <router-link :to="{ name: 'searchName' }">{{ $t('SearchMyName') }}</router-link>
      </li>

      <LocaleSwitcher />
    </ul>
  </div>
</template>

<script lang="ts" setup>
import { defineEmits } from 'vue'
import LocaleSwitcher from './LocaleSwitcher.vue';

const emit = defineEmits(['close-nav-modal'])

function close() {
  emit('close-nav-modal')
}
</script>

<style lang="scss">
.navModal {
  ul {
    li {
      a {
        color: black;
        font-weight: normal;
        text-decoration: none;
        position: unset;
        display: inline-block;
        overflow: hidden;

        &:after {
          display: none;
        }
      }
    }
  }

  .btn {
    border: 1px solid white;

    span {
      color: white;
    }
  }
}
</style>
