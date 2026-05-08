// import assign from "lodash.assign";

import type { AxiosResponse } from 'axios'
import axiosClient from 'axiosClient'
import type { Article } from '@/types/Article'

interface ArticleFilter {
  search: string
  category: number
}

interface State {
  article: Article
  articles: Article[]
  randomArticles: Record<string, unknown>
  currentSort: string
  currentSortDir: string
  loading: boolean
  lastPage: number
  articleFilter: ArticleFilter
}

function initialArticleState(): { article: Article } {
  return {
    article: {
      title: '',
      slug: '',
      content: '',
      category: [], // Change 'category_id' to 'category'
      is_public: 1
    }
  }
}

function initialArticleFilters(): { articleFilter: ArticleFilter } {
  return {
    articleFilter: {
      search: '',
      category: 0
    }
  }
}

export const state = (): State => ({
  ...initialArticleState(),
  articles: [],
  article: {},
  randomArticles: {},
  currentSort: 'id',
  currentSortDir: 'desc',
  loading: true,
  lastPage: 0,
  ...initialArticleFilters()
})

// -------------------------------------------------------------------------------------------------------- actions
export const actions = {
  UPDATE_SLUG(context: { commit: (arg0: string, arg1: any) => void }, slug: any) {
    context.commit('SET_SLUG', slug)
  },

  async FETCH_ALL_ARTICLES(context: any, locale: string): Promise<any> {
    if (Object.keys(context.state.articles).length !== 0) {
      return context.state.articles
    } else {
      const url = '/api/articles?lang=' + locale + '&page=1'
      const articles = await axiosClient.get(url)
      context.commit('SET_ALL_ARTICLES', articles.data)
    }
  },

  async FETCH_PUBLISHED_ARTICLES(context: any, locale: string) {
    if (Object.keys(context.state.articles).length !== 0) {
      return context.state.articles
    } else {
      const url = '/api/public-articles?lang=' + locale + '&page=1'
      const articles = await axiosClient.get(url)
      context.commit('SET_ALL_ARTICLES', articles.data)
    }
  },

  async FETCH_MORE_ARTICLES(
    context: { commit: (arg0: string, arg1: any) => void },
    payload: { locale: string; page: string }
  ) {
    const url = '/api/articles?lang=' + payload.locale + '&page=' + payload.page
    const articles = await axiosClient.get(url)
    context.commit('SET_MORE_ARTICLES', articles.data)
  },

  async FETCH_RANDOM_ARTICLES(context: {
    state: { articles: {} }
    commit: (arg0: string, arg1: any) => void
  }) {
    if (Object.keys(context.state.articles).length !== 0) {
      return context.state.articles
    } else {
      const url = '/api/random-articles'
      const articles = axiosClient.get(url)
      context.commit('SET_RANDOM_ARTICLES', (await articles).data)
    }
  },

  SORT_ARTICLES: (context: { commit: (arg0: string, arg1: any) => void }, s: any) => {
    context.commit('SET_SORT_ARTICLES', s)
  },

  /**
   * reset article filters
   * @param context
   * @constructor
   */
  CLEAR_ARTICLE_FILTERS(context: { commit: (arg0: string) => void }) {
    context.commit('RESET_ARTICLE_FILTERS')
  },

  async FETCH_ARTICLES_BY_CATEGORY(
    context: { commit: (arg0: string, arg1: boolean | AxiosResponse<any, any>) => void },
    payload: { language: string; catId: string }
  ) {
    let url = '/api/articles/?lang=' + payload.language

    if (payload.catId) {
      url = url + '&cat_id=' + payload.catId
    }
    context.commit('SET_LOADING', true)
    const articles = await axiosClient.get(url)

    context.commit('SET_ARTICLES_BY_CATEGORY', articles)
  },

  /**
   * get article detailed data
   * @param context
   * @param payload
   * @returns {Promise<void>}
   * @constructor
   */
  async FETCH_ARTICLE(context: any, payload: string) {
    try {
      const index = context.state.article.filter((index: { slug: any }) => index.slug === payload)
      context.commit('SET_ARTICLE_DATA', index[0])
    } catch (e) {
      await axiosClient.get('/api/article/' + payload).then((article) => {
        context.commit('SET_ARTICLE_DATA', article.data)
      })
    }
  },

  /**
   * create article
   * @param state
   * @returns {Promise<void>}
   * @constructor
   */
  async CREATE_ARTICLE(context: {
    commit: (arg0: string, arg1: any) => void
    state: { articles: any; article: any }
  }) {
    context.commit('reset_article', context.state.articles)
    const url = '/api/articles'
    // await axiosClient.get("/sanctum/csrf-cookie");
    const resposnse = await axiosClient.post('/api/save-article', context.state.article)
    return resposnse
  },

  /**
   * update article
   * @returns {Promise<void>}
   * @constructor
   * @param context
   */
  async UPDATE_ARTICLE(context: {
    commit: (arg0: string, arg1: any) => void
    state: { articles: any; article: { id: string } }
  }) {
    context.commit('reset_article', context.state.articles)

    const url = '/api/articles/'
    // await axiosClient.get('/sanctum/csrf-cookie');
    await axiosClient.put(url + context.state.article.id, context.state.article)
  },

  /**
   * delete article
   * @param context
   * @param slug
   * @returns {Promise<void>}
   * @constructor
   */
  async DELETE_ARTICLE({ state }: any, slug: string) {
    await axiosClient.delete('/api/article/' + slug)
    state.articleStateChanged = true
  },

  /**
   * Set content in store
   * @param state
   * @param content
   */
  SET_CONTENT_IN_STORE({ state }: any, content: any) {
    state.article.content = content
  },

  /**
   * update photo state
   * @param state
   * @constructor
   * @param context
   */
  UPDATE_ARTICLE_PHOTO(context: { commit: (arg0: string, arg1: any) => void }, [reader]: any) {
    context.commit('SET_ARTICLE_PHOTO', reader)
  },

  /**
   * reset state
   */
  RESET_ARTICLE_STATE(context: { commit: (arg0: string, arg1: any) => void }, [reader]: any) {
    context.commit('ARTICLES_RESET_STATE', reader)
  },

  UPDATE_CATEGORY_ID(
    context: { commit: (arg0: string, arg1: number) => void },
    category: { checked: any; id: string }
  ) {
    if (category.checked) {
      context.commit('UPDATE_CATEGORY', parseInt(category.id))
    } else {
      context.commit('REMOVE_CATEGORY_ID', parseInt(category.id))
    }
  }
} // end of actions

// -------------------------------------------------------------------------------------------------------- Mutations
export const mutations = {
  /**
   * rest articles state
   * @param ArticleState
   */
  reset_article: (ArticleState: { articles: never[] }) => {
    ArticleState.articles = []
  },

  /**
   * set slug
   * @param state
   * @param slug
   * @constructor
   */
  SET_SLUG: (state: { article: { slug: any } }, slug: any) => {
    state.article.slug = slug
  },

  /**
   * mutate articles state
   * @param state
   * @param articles
   * @constructor
   */
  SET_ALL_ARTICLES: (
    state: { articles: any; lastPage: any; loading: boolean },
    articles: { data: any; last_page: any }
  ) => {
    state.articles = articles.data
    state.lastPage = articles.last_page
    state.loading = false
  },

  SET_MORE_ARTICLES: (state: { articles: string | any[] }, articles: { data: any }) => {
    state.articles = state.articles.concat(articles.data)
  },

  /**
   * fetch random articles
   * @param state
   * @param articles
   * @constructor
   */
  SET_RANDOM_ARTICLES: (state: { randomArticles: any }, articles: any) => {
    state.randomArticles = articles
  },

  /**
   * sort articles
   * @param state
   * @param sortKey
   * @constructor
   */
  SET_SORT_ARTICLES: (
    state: { currentSort: string | number; currentSortDir: string; articles: any[] },
    sortKey: any
  ) => {
    //if s == current sort, reverse
    if (sortKey === state.currentSort) {
      state.currentSortDir = state.currentSortDir === 'asc' ? 'desc' : 'asc'
    }
    state.currentSort = sortKey
    state.articles.sort((a: Article, b: Article) => {
      let modifier = 1
      if (state.currentSortDir === 'desc') modifier = -1
      if (a[state.currentSort] < b[state.currentSort]) return -1 * modifier
      if (a[state.currentSort] > b[state.currentSort]) return modifier
      return 0 // return 0 when a and b are equal
    })
  },

  /**
   * update articles title
   * @param state
   * @param value
   * @constructor
   */
  UPDATE_TITLE(state: { article: { title: any } }, value: any) {
    state.article.title = value
  },

  /**
   * update articles title
   * @param state
   * @param value
   * @constructor
   */
  UPDATE_PHOTO_SOURCE(state: { article: { photo_source: any } }, value: any) {
    state.article.photo_source = value
  },

  /**
   * update category to articles
   * @param state
   * @param value
   * @constructor
   */
  UPDATE_CATEGORY(state: { article: { category_id: any[]; category: any[] } }, value: any) {
    state.article.category = state.article.category || []
    state.article.category.push(value)
  },

  /**
   * remove category it to articles
   * @param state
   * @param value
   * @constructor
   */
  REMOVE_CATEGORY_ID(state: { article: { category_id: any[]; category: any[] } }, value: any) {
    state.article.category = state.article.category_id.filter((category: any) => {
      return category !== value
    })
  },

  /**
   * update content on form
   * @param state
   * @param value
   * @constructor
   */
  UPDATE_CONTENT(state: { article: { content: any } }, value: any) {
    state.article.content = value
  },

  /**
   * update is public for article form
   * @param state
   * @param value
   * @constructor
   */
  UPDATE_IS_PUBLIC(state: { article: { is_public: any } }, value: any) {
    state.article.is_public = value
  },

  /**
   * change language (locale) state
   * @param state
   * @param value
   * @constructor
   */
  UPDATE_LANGUAGE(state: { article: { language: any } }, value: any) {
    state.article.language = value
  },

  /**
   * set article data
   * @param state
   * @param article
   * @constructor
   */
  SET_ARTICLE_DATA: (state: { article: any }, article: any) => {
    state.article = article
    // state.article.created_at = new Date().toLocaleDateString('de-DE', { weekday: 'long', year: 'numeric', month: 'numeric', day: 'numeric' })
  },

  /**
   * set user photo
   * @param state
   * @param reader
   * @constructor
   */
  SET_ARTICLE_PHOTO: (state: { article: { photo: any } }, reader: any) => {
    state.article.photo = reader
  },

  /**
   * reset user state
   * @param state
   * @constructor
   */
  ARTICLES_RESET_STATE: (state: any) => {
    Object.assign(state, initialArticleState())
  },

  RESET_ARTICLE: (state: { article: any }) => {
    Object.assign(state, initialArticleState())
  },

  RESET_ARTICLE_FILTERS: (state: any) => {
    Object.assign(state, initialArticleFilters())
  },

  SET_ARTICLES_BY_CATEGORY: (
    state: { loading: boolean; articles: any },
    article: { data: any }
  ) => {
    state.loading = false
    state.articles = article.data
  },

  SET_LOADING: (state: { loading: any }, loadingState: any) => {
    state.loading = loadingState
  }
} // end of mutations

// --------------------------------------------------------------------------------------------------------- getters
export const getters = {
  articles: (state: { articles: any }) => {
    return state.articles
  },
  article: (state: { article: any }) => {
    return state.article
  },
  articleFilter: (state: { articleFilter: any }) => {
    return state.articleFilter
  },
  randomArticles: (state: { randomArticles: any }) => {
    return state.randomArticles
  },
  loading: (state: { loading: any }) => {
    return state.loading
  },
  lastPage: (state: { lastPage: any }) => {
    return state.lastPage
  }
}

export default {
  namespaced: true,
  state,
  actions,
  mutations,
  getters
}
