<template>
  <div class="container faq-component">
    <h2>{{ locale.t('frequentlyAskedQuestions') }}</h2>
    <div class="accordion">
      <div class="accordion-item" v-for="(item, i) in items" :key="i">
        <button @click="activeItem = i" id="accordion-button-1" :aria-expanded="item.active"
          :class="{ active: i == activeItem }">
          <span class="accordion-title">{{ item.label }}</span>
          <span class="icon" :aria-hidden="!item.active"></span></button>
        <div class="accordion-content">
          <p>{{ item.content }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';

const locale = useI18n();

const items = ref<any>();
const activeItem = ref<number | null>(null);

onMounted(async () => {
  items.value = locale.tm('faqItems');
});

</script>

<style scoped lang="scss">
$bg: #fff;
$text: #7288a2;
$gray: #4d5974;
$lightgray: #e5e5e5;
$blue: #03b5d2;

@mixin phone() {
  @media (max-width: 767px) {
    @content
  }
}

.container {
  margin: 0 auto;
  padding: 4rem;
  width: 48rem;

  @include phone {
    margin: 33px auto;
    padding: inherit;
    width: inherit;
  }
}

.accordion {
  .accordion-item {
    border-bottom: 1px solid $lightgray;

    button.active {
      border-bottom: 1px solid $blue;
    }
  }

  button {
    position: relative;
    display: block;
    text-align: left;
    width: 100%;
    padding: 1em 0;
    color: $text;
    font-size: 1.15rem;
    font-weight: 400;
    border: none;
    background: none;
    outline: none;

    &:hover,
    &:focus {
      cursor: pointer;
      color: $blue;

      &::after {
        cursor: pointer;
        color: $blue;
        border: 1px solid $blue;
      }
    }

    .accordion-title {
      padding: 1em 1.5em 1em 1em;
    }

    .icon {
      display: inline-block;
      position: absolute;
      top: 18px;
      right: 14px;
      width: 22px;
      height: 22px;
      border: 1px solid;
      border-radius: 22px;

      @include phone {
        position: relative;
      }

      &::before {
        display: block;
        position: absolute;
        content: '';
        top: 9px;
        left: 5px;
        width: 10px;
        height: 2px;
        background: currentColor;
      }

      &::after {
        display: block;
        position: absolute;
        content: '';
        top: 5px;
        left: 9px;
        width: 2px;
        height: 10px;
        background: currentColor;
      }
    }
  }

  button.active {
    color: $blue;

    .icon {
      &::after {
        width: 0;
      }
    }

    +.accordion-content {
      opacity: 1;
      max-height: 9em;
      transition: all 200ms linear;
      will-change: opacity, max-height;
      padding: 15px;
    }
  }

  .accordion-content {
    opacity: 0;
    max-height: 0;
    overflow: hidden;
    transition: opacity 200ms linear, max-height 200ms linear;
    will-change: opacity, max-height;

    p {
      font-size: 1rem;
      font-weight: 300;
      margin: 2em 0;
    }
  }
}
</style>