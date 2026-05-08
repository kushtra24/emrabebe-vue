<template>
  <div class="fav-list">
    <div class="form-group">
      <input type="text" :placeholder="$t('surname')" v-model="surname" name="surname" class="form-control">
    </div>
    <div class="favorites-list" @drop="onDrop($event)" @dragenter.prevent @dragover.prevent>
      <ul>
        <li v-for="item in items" :key="item.id" draggable="true" @dragstart="startDrag($event, item)">
          <font-awesome-icon icon="circle-xmark" @click="removeItem(item)" v-model="item.id" class="remove-fav-name" />
          <h2 class="mb-0">{{ item.name }} {{ surname }}</h2>
        </li>
      </ul>
    </div>
    <div class="sav-list-actions">
      <span @click="saveFavList" class="pointer" :class="{ disabled: !user }">
        <font-awesome-icon icon="floppy-disk" />{{ locale.t('save') }}
      </span>
      <span @click="exportPdf" class="pointer" :class="{ disabled: !user }">
        <font-awesome-icon icon="file-export" />{{ locale.t('exportList') }}
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue';
import { useStore } from 'vuex'
import Swal from 'sweetalert2'
import { useI18n } from 'vue-i18n'
import axiosClient from 'axiosClient';
import { jsPDF } from "jspdf";

const user = computed(() => store.getters['users/user'])

const locale = useI18n()

const surname = ref<string>('')
const pageWidth = ref<number>(595)
const pageHeight = ref<number>(842)
const pageMargin = ref<number>(50)
const cellPadding = ref<number>(10)
const cellWidth = ref<number>(180)
const cellHeight = ref<number>(30)
const lineHeight = ref<number>(2)
const startX = ref<number>(20)
const startY = ref<number>(20)
const doc = ref<any>(null)
const store = useStore();

const items = computed(() => store.getters['babyNames/favNames'])

onMounted(() => {
  store.dispatch('babyNames/GET_FAV_NAMES');
  pageWidth.value -= pageMargin.value * 2;
  pageHeight.value -= pageMargin.value * 2;
  startX.value = pageMargin.value;
  startY.value = pageMargin.value;
});

function startDrag(event: any, item: any) {
  event.dataTransfer.dropEffect = 'move';
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('itemID', item.id);
}

function onDrop(event: any) {
  const itemID = event.dataTransfer.getData('itemID');
}

function removeItem(item: any) {
  store.dispatch('babyNames/REMOVE_FAVORITE_NAME', { id: item?.id, checked: false });
}

function exportPdf() {

  if (!user.value) {
    return Swal.fire(
      locale.t('notAllowed'),
      locale.t('LoginBeforeYouCanDoThis'),
      'error'
    );
  }

  // if (process.browser) {
  doc.value = new jsPDF('p', 'pt', 'a4');

  // doc.value.addImage(logo, 'JPEG', 10, 30, 150, 76);
  doc.value.text('EmraBebe.com', 30, 30);

  for (let i = 0; i < items.value.length; i++) {
    createCard(items.value[i]);
  }

  startX.value = 20;
  startY.value = 2;

  doc.value.save('EmraBebe.pdf');
  // }

}

function createCard(item: any) {
  //cell projection
  let requiredWidth = startX.value + cellWidth.value + (cellPadding.value * 2);
  // let requiredHeight = startY.value + cellHeight.value + (cellPadding.value * 2);
  let requiredHeight = startY.value + cellHeight.value;

  if (requiredWidth <= pageWidth.value) {
    textWriter(item, startX.value + cellPadding.value, startY.value + cellPadding.value);
    startX.value = requiredWidth;
    //  startY += cellHeight + cellPadding;
  } else {
    if (requiredHeight > pageHeight.value) {
      doc.value.addPage();
      startY.value = pageMargin.value;
    } else {
      startY.value = requiredHeight;
    }

    startX.value = pageMargin.value;

    textWriter(item, startX.value + cellPadding.value, startY.value + cellPadding.value);

    startX.value = startX.value + cellWidth.value + (cellPadding.value * 2);
  }
}

function textWriter(item: any, xAxis: any, yAxis: any) {
  // let check = `<font-awesome-icon far icon="square">`;
  doc.value.text(item.name + '___________', xAxis, yAxis);
}

function saveFavList() {

  if (!user.value) {
    return Swal.fire(
      locale.t('notAllowed'),
      locale.t('LoginBeforeYouCanDoThis'),
      'error'
    );
  }
  const url = '/api/save-fav-names';
  axiosClient.post(url, { favNames: items.value })
    .then(() => {
      Swal.fire(
        // actionMessage.value,
        'Favorite list Saved',
        'success'
      );
    })
    .catch((response) => {
      Swal.fire(
        // actionMessage.value,
        'Favorite list' + response,
        'error'
      );
    })
}
</script>

<style>
.floating-card {
  position: absolute;
  bottom: 15px;
  right: 15px;
}
</style>
