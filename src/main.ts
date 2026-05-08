/* eslint-disable vue/multi-word-component-names */
import './assets/css/adminlte.min.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import './assets/css/main.scss'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import VueSweetalert2 from 'vue-sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'
import PrimeVue from 'primevue/config'
import InputText from 'primevue/inputtext'
import Dropdown from 'primevue/dropdown'
import FileUpload from 'primevue/fileupload'
import Message from 'primevue/message'
import { i18n } from './locales'
import { store } from './store'
import { RecycleScroller } from 'vue-virtual-scroller'
import { createHead } from '@unhead/vue'

// import 'primevue/resources/themes/md-light-indigo/theme.css'
// import 'primevue/resources/primevue.min.css'
// import 'primeicons/primeicons.css'

/* import the fontawesome core */
import { library } from '@fortawesome/fontawesome-svg-core'
/* import font awesome icon component */
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
/* import specific icons */
import {
  faMagnifyingGlass,
  faComments,
  faUserTie,
  faSpinner,
  faCircleXmark,
  faBars,
  faPencil,
  faGear,
  faHeart,
  faChevronRight,
  faFloppyDisk,
  faFileExport,
  faEyeSlash,
  faPersonDress,
  faPerson,
  faClock,
  faLink
} from '@fortawesome/free-solid-svg-icons'
/* add icons to the library */
library.add(
  faMagnifyingGlass,
  faComments,
  faUserTie,
  faSpinner,
  faCircleXmark,
  faBars,
  faPencil,
  faGear,
  faHeart,
  faChevronRight,
  faFloppyDisk,
  faFileExport,
  faEyeSlash,
  faPersonDress,
  faPerson,
  faClock,
  faLink
)
import 'vue-virtual-scroller/dist/vue-virtual-scroller.css'

const app = createApp(App)
app.use(router)
app.use(PrimeVue)
app.use(i18n)
app.use(VueSweetalert2)
app.use(store)
app.use(createHead())
app.component('RecycleScroller', RecycleScroller)
app.component('InputText', InputText)
app.component('Dropdown', Dropdown)
app.component('FileUpload', FileUpload)
app.component('Message', Message)
app.component('font-awesome-icon', FontAwesomeIcon)
app.mount('#app')
