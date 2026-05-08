<template>
  <div class="question">
    <p>{{ item.name }}</p>
    <input type="checkbox" :id="item.id" :name="item.id" v-model="favored">
    <label :for="item.id"> {{ item.name }}</label><br>


    <p v-if="favored"> YES! </p>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useIdState } from '@/composables/useIdState'

defineProps({
  item: Object,
})

const idProp = vm => vm.item.id
const { favored } = useIdState(idProp, {
  favored: false,
})

</script>