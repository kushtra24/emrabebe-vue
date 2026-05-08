<script lang="ts" setup>
defineProps({
  as: {
    type: [String, Object],
    default: "Button"
  },
  link: {
    type: Boolean,
    default: false
  },
  linkTo: {
    type: String,
  },
  variant: {
    type: String,
    validator: (value: string) => {
      const allowedVariants = ['primary', 'default', 'danger', 'success', 'white'];
      return allowedVariants.includes(value);
    },
  },
  icon: {
    type: Array
  },
  loading: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  outlineColor: {
    type: String,
    default: 'default',
  }
})

</script>

<template>
  <component :is="as" class="no-left-margin" :class="'btn btn-' + variant"
    :style="{ border: '1px solid ' + outlineColor }" :disabled="disabled">

    <font-awesome-icon fas icon="spinner" class="fa-spin" v-if="loading" title="bold" />
    <font-awesome-icon v-if="icon" :icon="icon" class="padding-left-right"></font-awesome-icon>

    <slot />
  </component>
</template>

<style scoped lang="scss">
@import "./src/assets/css/_colors.scss";

.outlined {
  border: 1px solid;
}

.padding-left-right {
  padding: 0 5px;
  color: white;
}

.btn-primary {
  background-color: $base-color !important;
  color: white;
}

.btn-default {
  background-color: $brand-default !important;
  color: white;
}

.btn-danger {
  background-color: $dark-red !important;
  color: white;
}

.btn-success {
  background-color: $base-dark !important;
  color: white;
}

.btn-white {
  background-color: white !important;
  color: $base-color;
}
</style>
