import axiosClient from 'axiosClient'

function initialCategoryState() {
  return {
    articles: []
  }
}

export const state = () => ({
  ...initialCategoryState(),
  categories: [],
  category: {}
})

export const actions = {
  /**
   * get all categories
   * @param context
   * @returns {Promise<void>}
   * @constructor
   */
  async FETCH_ALL_CATEGORIES(context: any) {
    const url = '/api/categories'
    const categories = await axiosClient.get(url)
    context.commit('SET_ALL_CATEGORIES', categories.data.data)
  }
}

export const mutations = {
  /**
   * mutate categories list
   * @param state
   * @param categories
   * @constructor
   */
  SET_ALL_CATEGORIES: (state: any, categories: any) => {
    state.categories = categories
  },

  /**
   * reset Categories
   * @constructor
   */
  RESET_CATEGORIES: (state: any) => {
    Object.assign(state, initialCategoryState())
  }
}

export const getters = {
  /**
   * get categories list
   * @param state
   * @returns {any}
   */
  categories: (state: any) => {
    return state.categories
  },

  /**
   * set one category
   * @param state
   * @returns {any}
   */
  category(state: any) {
    return state.category
  }
}

export default {
  namespaced: true,
  state,
  actions,
  mutations,
  getters
}
