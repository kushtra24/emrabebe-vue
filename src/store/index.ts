import { createStore } from 'vuex'
import users from './users'
import babyNames from './babyNames'
import articles from './articles'
import categories from './categories'

export const store = createStore({
  modules: {
    articles,
    users,
    babyNames,
    categories
  }
})
