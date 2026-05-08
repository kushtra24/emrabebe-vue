import App from '@/App.vue'
import BlankLayout from '@/components/layouts/BlankLayout.vue'
import HomeView from '@/views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import BlogView from '@/views/BlogView.vue'
import PrivacyPolicyView from '@/views/PrivacyPolicyView.vue'
import TermsAndConditionsView from '@/views/TermsAndConditionsView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import DefaultLayout from '@/components/layouts/DefaultLayout.vue'
import SearchMyNameView from '@/views/SearchMyNameView.vue'
import resultsView from '@/views/resultsView.vue'
import VirtualListView from '@/views/VirtualListView.vue'
import LoginView from '@/views/auth/LoginView.vue'
import Profile from '@/views/ProfileView.vue'
import RegisterView from '@/views/auth/RegisterView.vue'
import ForgotPassword from '@/views/auth/ForgotPassword.vue'
import SingleArticleView from '@/views/SingleArticleView.vue'
import { useStore } from 'vuex'
import AdminPanel from '@/components/layouts/AdminPanel.vue'
import ArticlesView from '@/views/admin/articles/ArticlesView.vue'
import DashboardView from '@/views/admin/dashboardView.vue'
import ArticleCreateView from '@/views/admin/articles/ArticleCreateView.vue'
import UserView from '@/views/admin/users/UserView.vue'
import BabyNameView from '@/views/admin/baby-names/BabyNameView.vue'
import CategoriesView from '@/views/admin/categories/CategoriesView.vue'
import MessagesView from '@/views/admin/messages/MessagesView.vue'
import SuggestNamesView from '@/views/admin/suggest-names/SuggestNamesView.vue'
import OriginView from '@/views/admin/origin/OriginView.vue'
import AdsAdmin from '@/views/admin/adsAdmin.vue'
import ArticleSingleView from '@/views/admin/articles/ArticleSingleView.vue'
import CategoryCreateView from '@/views/admin/categories/CategoryCreateView.vue'

const routes = [
  {
    path: '/',
    component: BlankLayout,
    children: [
      {
        path: '/',
        name: 'home',
        component: HomeView
      },
      {
        path: '/results',
        name: 'results',
        component: resultsView
      },
      {
        path: '/test',
        name: 'test',
        component: VirtualListView
      },
      {
        path: '/login',
        name: 'login',
        component: LoginView,
        meta: { requiresUnauth: true }
      },
      {
        path: '/register',
        name: 'register',
        component: RegisterView
      },
      {
        path: '/forgotPassword',
        name: 'forgotPassword',
        component: ForgotPassword
      }
    ]
  },
  {
    path: '/page/',
    component: DefaultLayout,
    children: [
      {
        path: '/profile',
        name: 'profile',
        component: Profile,
        meta: { requiresAuth: true }
      },
      {
        path: '/about',
        name: 'about',
        component: AboutView
      },
      {
        path: '/blog',
        name: 'blog',
        component: BlogView
      },
      {
        path: '/article/:slug',
        name: 'singleArticle',
        component: SingleArticleView
      },
      {
        path: '/searchName',
        name: 'searchName',
        component: SearchMyNameView
      },
      {
        path: '/privacy-policy',
        name: 'privacyPolicy',
        component: PrivacyPolicyView
      },
      {
        path: '/terms-and-conditions',
        name: 'TermsAndConditions.vue',
        component: TermsAndConditionsView
      }
    ]
  },
  {
    path: '/admin/',
    component: AdminPanel,
    meta: { requiresAdmin: true },
    children: [
      {
        path: 'dashboard',
        name: 'dashboard',
        component: DashboardView
      },
      {
        path: 'users',
        name: 'users',
        component: UserView
      },
      {
        path: 'articles',
        name: 'articles',
        component: ArticlesView
      },
      {
        path: 'article-create',
        name: 'articleCreate',
        component: ArticleCreateView
      },
      {
        path: 'article/:slug',
        name: 'articleSingle',
        component: ArticleSingleView
      },
      {
        path: 'article/:slug/edit',
        name: 'articleSingleEdit',
        component: ArticleCreateView
      },
      {
        path: 'baby-names',
        name: 'babyNames',
        component: BabyNameView
      },
      {
        path: 'categories',
        name: 'categories',
        component: CategoriesView
      },
      {
        path: 'category-create',
        name: 'categoryCreate',
        component: CategoryCreateView
      },
      {
        path: 'messages',
        name: 'messages',
        component: MessagesView
      },
      {
        path: 'suggest-names',
        name: 'suggestNames',
        component: SuggestNamesView
      },
      {
        path: 'origins',
        name: 'origins',
        component: OriginView
      },
      {
        path: 'ads-admin',
        name: 'adsAdmin',
        component: AdsAdmin
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to, from, next) => {
  // Check if the route requires authentication
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    // Perform the login check
    const store = useStore()
    await store.dispatch('users/CHECK_USER_AUTH')
    const user = await store.getters['users/user']

    if (user.name === '') {
      // If the user is not logged in, redirect to the login page
      next({ name: 'login' })
    } else {
      // If the user is logged in, or if the route does not require auth, proceed
      next()
    }
  } else {
    // If the route does not require authentication, proceed
    next()
  }
})

router.beforeEach(async (to, from, next) => {
  // Check if the route requires authentication
  if (to.matched.some((record) => record.meta.requiresUnauth)) {
    // Perform the login check
    const store = useStore()
    const user = store.getters['users/user']

    if (user.name !== '') {
      // If the user is not logged in, redirect to the login page
      next({ name: 'home' })
    } else {
      // If the user is logged in, or if the route does not require auth, proceed
      next()
    }
  } else {
    // If the route does not require authentication, proceed
    next()
  }
})

router.beforeEach(async (to, from, next) => {
  // Check if the route requires authentication
  if (to.matched.some((record) => record.meta.requiresAdmin)) {
    // Perform the login check
    const store = useStore()
    let user = store.getters['users/user']

    if (user.role === '') {
      await store.dispatch('users/CHECK_USER_AUTH')
      user = store.getters['users/user']
    }

    if (user.role !== 'admin') {
      // If the user is not logged in, redirect to the login page
      next({ name: 'profile' })
    } else {
      // If the user is logged in, or if the route does not require auth, proceed
      next()
    }
  } else {
    // If the route does not require authentication, proceed
    next()
  }
})

export default router
