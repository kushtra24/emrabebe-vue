<template>
  <div>
    <div v-if="items.length > 0" style="width: 300px; float: left;">
      <RecycleScroller class="scroller" :items="items" :item-size="200" key-field="id" v-slot="{ item }">
        <VirtualScrolTest :item="item" />
      </RecycleScroller>
    </div>

    <div v-for="item in items" :key="item.id" style="height: 200px;">
      <label :for="item.id" v-if="item.favored"> {{ item.name }}</label><br>
    </div>

    <!-- <textarea v-for="item in items" :key="item.id" v-model="item.name" placeholder="Type your reply" /> -->
  </div>
</template>

<script lang="ts" setup>
import SingleNameItem from '@/components/SingleNameItem.vue';
import VirtualScrolTest from '../components/VirtualScrolTest.vue';
import { ref } from 'vue';




const items = ref([
  {
    name: 'Mattia',
    surname: 'Parisi',
    email: 'mattiaparisi@gmail.com',
    id: 0,
    favored: false
  },
  {
    name: 'Alessia',
    surname: 'Ciccarello',
    email: 'alessiaciccarello@gmail.com',
    id: 1,
    favored: false
  },
  {
    name: 'Ciccio',
    surname: 'Belo',
    email: 'cicciobelo@gmail.com',
    id: 2,
    favored: false
  },
  {
    name: 'Santo',
    surname: 'Terranova',
    email: 'santoterranova@gmail.com',
    id: 3,
    favored: false
  },
  {
    name: 'Damiano',
    surname: 'Pulvirenti',
    email: 'damianopulvirenti@gmail.com',
    id: 4,
    favored: false
  },
  {
    name: 'Enrico',
    surname: 'Bruno',
    email: 'enricobruno@gmail.com',
    id: 5,
    favored: false
  },
  {
    name: 'Mattia',
    surname: 'Parisi',
    email: 'mattiaparisi@gmail.com',
    id: 7,
    favored: false
  },
  {
    name: 'Alessia',
    surname: 'Ciccarello',
    email: 'alessiaciccarello@gmail.com',
    id: 6,
    favored: false
  },
  {
    name: 'Ciccio',
    surname: 'Belo',
    email: 'cicciobelo@gmail.com',
    id: 8,
    favored: false
  },
  {
    name: 'Santo',
    surname: 'Terranova',
    email: 'santoterranova@gmail.com',
    id: 9,
    favored: false
  },
  {
    name: 'Damiano',
    surname: 'Pulvirenti',
    email: 'damianopulvirenti@gmail.com',
    id: 10,
    favored: false
  },
  {
    name: 'Enrico',
    surname: 'Bruno',
    email: 'enricobruno@gmail.com',
    id: 11,
    favored: false
  },
]);

</script>