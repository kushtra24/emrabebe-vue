<template>

  <div class="mt-5">
    <form @submit.prevent="onSubmit">
      <div class="row">
        <div class="col-md-8 col-md-8 col-lg-8">
          <div class="form-group">
            <input type="text" placeholder="Title" :value="article.title" @input="updateTitle" name="title"
              class="form-control" required>
            <SlugComponent url="www.website.com" sub-directory="blog" :title="article.title" :result="article.slug">
            </SlugComponent>
          </div>
          <div class="form-group">

            <div v-if="editor">
              <button @click="editor.chain().focus().toggleBold().run()"
                :disabled="!editor.can().chain().focus().toggleBold().run()"
                :class="{ 'is-active': editor.isActive('bold') }">
                bold
              </button>
              <button @click="editor.chain().focus().toggleItalic().run()"
                :disabled="!editor.can().chain().focus().toggleItalic().run()"
                :class="{ 'is-active': editor.isActive('italic') }">
                italic
              </button>
              <button @click="editor.chain().focus().toggleStrike().run()"
                :disabled="!editor.can().chain().focus().toggleStrike().run()"
                :class="{ 'is-active': editor.isActive('strike') }">
                strike
              </button>
              <button @click="editor.chain().focus().toggleCode().run()"
                :disabled="!editor.can().chain().focus().toggleCode().run()"
                :class="{ 'is-active': editor.isActive('code') }">
                code
              </button>
              <button @click="editor.chain().focus().unsetAllMarks().run()">
                clear marks
              </button>
              <button @click="editor.chain().focus().clearNodes().run()">
                clear nodes
              </button>
              <button @click="editor.chain().focus().setParagraph().run()"
                :class="{ 'is-active': editor.isActive('paragraph') }">
                paragraph
              </button>
              <button @click="editor.chain().focus().toggleHeading({ level: 1 }).run()"
                :class="{ 'is-active': editor.isActive('heading', { level: 1 }) }">
                h1
              </button>
              <button @click="editor.chain().focus().toggleHeading({ level: 2 }).run()"
                :class="{ 'is-active': editor.isActive('heading', { level: 2 }) }">
                h2
              </button>
              <button @click="editor.chain().focus().toggleHeading({ level: 3 }).run()"
                :class="{ 'is-active': editor.isActive('heading', { level: 3 }) }">
                h3
              </button>
              <button @click="editor.chain().focus().toggleHeading({ level: 4 }).run()"
                :class="{ 'is-active': editor.isActive('heading', { level: 4 }) }">
                h4
              </button>
              <button @click="editor.chain().focus().toggleHeading({ level: 5 }).run()"
                :class="{ 'is-active': editor.isActive('heading', { level: 5 }) }">
                h5
              </button>
              <button @click="editor.chain().focus().toggleHeading({ level: 6 }).run()"
                :class="{ 'is-active': editor.isActive('heading', { level: 6 }) }">
                h6
              </button>
              <button @click="editor.chain().focus().toggleBulletList().run()"
                :class="{ 'is-active': editor.isActive('bulletList') }">
                bullet list
              </button>
              <button @click="editor.chain().focus().toggleOrderedList().run()"
                :class="{ 'is-active': editor.isActive('orderedList') }">
                ordered list
              </button>
              <button @click="editor.chain().focus().toggleCodeBlock().run()"
                :class="{ 'is-active': editor.isActive('codeBlock') }">
                code block
              </button>
              <button @click="editor.chain().focus().toggleBlockquote().run()"
                :class="{ 'is-active': editor.isActive('blockquote') }">
                blockquote
              </button>
              <button @click="editor.chain().focus().setHorizontalRule().run()">
                horizontal rule
              </button>
              <button @click="editor.chain().focus().setHardBreak().run()">
                hard break
              </button>
              <button @click="editor.chain().focus().undo().run()"
                :disabled="!editor.can().chain().focus().undo().run()">
                undo
              </button>
              <button @click="editor.chain().focus().redo().run()"
                :disabled="!editor.can().chain().focus().redo().run()">
                redo
              </button>
            </div>
            <editor-content :editor="editor" v-model="article.content" />
          </div>

        </div>

        <div class="col-sm-4 col-md-4 col-lg-4">
          <div class="published-wrapper">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="Published" :checked="article.is_public"
                :value="(article.is_public as boolean)"
                @change="updateIsPublic(($event.target as HTMLInputElement).checked)">
              <label class="form-check-label" for="Published">Public</label>
            </div>
          </div>

          <div class="article-photo">
            <div class="form-group">
              <picture v-show="article.photo">
                <img v-if="imageUrl" :src="imageUrl" width="150px" alt="article photo" />
                <!-- <img :src="`${apiBaseUrl}/storage/article/${article.photo}`" alt="article photo"
                  class="img-fluid img-thumbnail" width="150px"> -->
              </picture>
              <label for="FormControlUserPhoto">Add Article Photo</label>
              <input type="file" class="form-control-file" id="FormControlUserPhoto" @change="createArticlePhoto">
            </div>
          </div>

          <div class="form-group">
            <input type="text" placeholder="Photo Source" :value="article.photo_source" @input="updatePhotoSource"
              name="photo_source" class="form-control" required>
          </div>

          <div class="form-group">
            <div class="form-check">
              <input class="form-check-input" type="radio" name="flexRadioDefault" id="en"
                :checked="article.language === 'en'" value="en" @change="updateLanguage('en')">
              <label class="form-check-label" for="en">
                English
              </label>
            </div>
            <div class="form-check">
              <input class="form-check-input" type="radio" name="flexRadioDefault" id="al"
                :checked="article.language === 'al'" value="al" @change="updateLanguage('al')">
              <label class="form-check-label" for="al">
                Shqip
              </label>
            </div>
            <div class="form-check">
              <input class="form-check-input" type="radio" name="flexRadioDefault" id="de"
                :checked="article.language === 'de'" value="de" @change="updateLanguage('de')">
              <label class="form-check-label" for="de">
                Deutsch
              </label>
            </div>
            {{ article.language }}
          </div>

          <div class="category-wrapper">
            <label>Add category to Article</label>
            <categories :cat="article.category_id"></categories>
          </div>

          <button :disabled="inProgress" type="submit" class="btn btn-primary mt-3">Submit
            <!--            <Spinner v-if="inProgress" class="Spinner-mini Spinner-color-white" />-->
          </button>
        </div>

      </div>
    </form>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, nextTick, computed, onMounted, onBeforeUnmount } from "vue";
import { useStore } from "vuex";
import Categories from '@/components/Categories.vue';
import SlugComponent from '@/components/SlugComponent.vue';
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
// import { CodeBlockHighlight, Blockquote, BulletList, Heading, ListItem, OrderedList, Bold, Code, Italic, Link, HorizontalRule, Underline, History, } from 'tiptap-extensions';
// import CodeBlock from '@tiptap/extension-code-block'
// import javascript from 'highlight.js/lib/languages/javascript';
// import css from 'highlight.js/lib/languages/css';
import axiosClient from "axiosClient";
import Swal from 'sweetalert2'
import { useRouter, useRoute } from 'vue-router';


const router = useRouter();
const Route = useRoute();
const store = useStore();
const inProgress = ref<boolean>(false)
// const errors = ref<any>({})
// const action = ref<string>('')
const actionMessage = ref<string>('')
// const newContent = ref<string>('')
// const linkUrl = ref<any>(null)
// const linkMenuIsActive = ref<boolean>(false)
// const editor = ref<any>(null)
const apiBaseUrl = ref(import.meta.env.VITE_API_BASE_URL);
const imageUrl = ref('')
const submitResponse = ref<any>(null)

// watch(newContent, (val) => {
//   store.commit('articles/UPDATE_CONTENT', val)
// })

const article = computed(() => store.getters['articles/article']);

onBeforeUnmount(() => {
  store.commit('articles/RESET_ARTICLE');
  editor.value?.destroy()
})

const editor = useEditor({
  content: '<p>I’m running Tiptap with Vue.js. 🎉</p>',
  extensions: [
    StarterKit,
  ],
  onUpdate: () => {
    article.value.content = editor.value?.getHTML()
  }
})


onMounted(async () => {
  if (!article.value.name && Route.params.slug) {
    await store.dispatch('articles/FETCH_ARTICLE', Route.params.slug);
  }

  if (Route.params.slug) {

    editor.value?.commands.setContent(article.value.content);

    if (article.value.photo) {
      imageUrl.value = `${apiBaseUrl.value}storage/articles/${article.value.photo}`
    }
  }
})

async function createArticle(article: any) {
  submitResponse.value = await store.dispatch('articles/CREATE_ARTICLE', article)

  submitSuccess(submitResponse.value)
}

async function updateArticle(article: any) {
  submitResponse.value = await store.dispatch('articles/UPDATE_ARTICLE', article)
  submitSuccess(submitResponse.value)
}

function updateTitle(e: any) {
  store.commit('articles/UPDATE_TITLE', e.target.value);
}

function updateIsPublic(e: any) {
  store.commit('articles/UPDATE_IS_PUBLIC', e);
}

function updateLanguage(value: any) {
  store.commit('articles/UPDATE_LANGUAGE', value);
}

function updatePhotoSource(e: any) {
  store.commit('articles/UPDATE_PHOTO_SOURCE', e.target.value);
}

function submitSuccess(response: any) {
  Swal.fire(
    actionMessage.value,
    'Article Has been ' + actionMessage.value,
    'success'
  )
  router.push('/admin/articles');
}

function onSubmit() {
  if (article.value.id) {
    updateArticle(article.value)
    actionMessage.value = 'Updated'
  } else {
    createArticle(article.value)
    actionMessage.value = 'Created';
  }



  // inProgress.value = true;
  // axiosClient.post("/api/articles/", article.value)
  //   .then(() => {
  //     inProgress.value = false;

  //     router.push('/admin/articles');
  //   })
  //   .catch(({ response }) => {
  //     inProgress.value = false;
  //     Swal.fire(
  //       actionMessage.value,
  //       'Article Has been ' + response,
  //       'error'
  //     );
  //     console.log('you have an error on creating an Article: error ', response);
  //   })
}

// const linkInput = ref(null)
// function showLinkMenu(attrs: any) {
//   linkUrl.value = attrs.href;
//   linkMenuIsActive.value = true;
//   nextTick(() => {
//     if (linkInput.value) {
//       (linkInput.value as HTMLElement).focus();
//     }
//   })
// }

// function hideLinkMenu() {
//   linkUrl.value = null;
//   linkMenuIsActive.value = false
// }

// function setLinkUrl(command: any, url: string) {
//   command({ href: url });
//   hideLinkMenu();
// }



/**
 * update profile photo
 * @param event
 */
function createArticlePhoto(event: any) {
  let file = event.target.files[0];
  let reader = new FileReader();

  imageUrl.value = URL.createObjectURL(file)

  if (file['size'] < 2111776) {
    reader.onloadend = (file) => {
      store.dispatch('articles/UPDATE_ARTICLE_PHOTO', [reader.result])
    }
    reader.readAsDataURL(file);
  } else {
    Swal.fire(
      'Error!',
      'oops... file too big, make sure it is less then 2MB',
      'warning'
    )
  }
}

</script>

<style scoped lang="scss">
svg {
  width: 17px;
}

.menubar :is(svg, span) {
  margin: 0 5px;
}

.menubar :is(svg, span):hover {
  color: red;
  cursor: pointer;
}

pre {
  &::before {
    content: attr(data-language);
    text-transform: uppercase;
    display: block;
    text-align: right;
    font-weight: bold;
    font-size: 0.6rem;
  }

  code {

    .hljs-comment,
    .hljs-quote {
      color: #999999;
    }

    .hljs-variable,
    .hljs-template-variable,
    .hljs-attribute,
    .hljs-tag,
    .hljs-name,
    .hljs-regexp,
    .hljs-link,
    .hljs-name,
    .hljs-selector-id,
    .hljs-selector-class {
      color: #f2777a;
    }

    .hljs-number,
    .hljs-meta,
    .hljs-built_in,
    .hljs-builtin-name,
    .hljs-literal,
    .hljs-type,
    .hljs-params {
      color: #f99157;
    }

    .hljs-string,
    .hljs-symbol,
    .hljs-bullet {
      color: #99cc99;
    }

    .hljs-title,
    .hljs-section {
      color: #ffcc66;
    }

    .hljs-keyword,
    .hljs-selector-tag {
      color: #6699cc;
    }

    .hljs-emphasis {
      font-style: italic;
    }

    .hljs-strong {
      font-weight: 700;
    }
  }
}
</style>
