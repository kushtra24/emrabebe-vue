<template>
  <div class="slug slug-wrapper" @click="editSlug">
    <font-awesome-icon icon="link" />
    <span>{{ url }}/{{ subDirectory }}/</span>
    <span class="slug" v-show="title && !isEditing" style="margin-left: -3px" @click="editSlug">{{ result }}</span>
    <input type="text" ref="slugInputRef" name="slug-edit" class="input is-small slug-input" v-show="isEditing"
      :value="result" @change="saveSlug">
    <!--    <button class="btn btn-outline-dark btn-sm" v-show="!isEditing" @click.prevent="editSlug">Edit</button>-->
    <button class="btn btn-outline-dark btn-sm" v-show="isEditing" @click.prevent="saveSlug">save</button>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, watch, defineProps } from 'vue';
import { useStore } from 'vuex'
import slug from 'slug'


const store = useStore();
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  url: {
    type: String,
    required: true
  },
  subDirectory: {
    type: String,
    required: true
  },
  result: {
    type: String,
    required: true
  }
})

const isEditing = ref(false);
const slugInputRef = ref<HTMLInputElement | null>(null)

function convertTitle() {
  store.dispatch('articles/UPDATE_SLUG', slug(props.title));
}

function editSlug() {
  slugInputRef.value?.focus();
  isEditing.value = true;
}

function saveSlug(e: any) {
  isEditing.value = false;
  store.dispatch('articles/UPDATE_SLUG', slug(e.target.value));
}

const article = computed(() => store.getters['articles/article'])

watch(() => props.title, (val) => {
  // store.commit('articles/UPDATE_CONTENT', val)
  convertTitle();
})


</script>

<style scoped>
.slug-wrapper {
  display: flex;
}

svg {
  width: 17px;
}

.slug-input {
  border: 0;
  background: transparent;
  width: 100%;
}

.slug-input:focus {
  border-bottom: 1px solid;
  border-color: #ccc;
  outline: none;
}
</style>
