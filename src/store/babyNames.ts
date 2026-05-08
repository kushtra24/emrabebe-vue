import axiosClient from 'axiosClient'
import { reactive } from 'vue'
import Swal from 'sweetalert2'

export const namespaced = true

export const state = reactive({
  babyNames: [],
  origins: [],
  favoriteNames: [],
  formData: {
    gender: '',
    char: '',
    origin: ''
  },
  alreadyFavored: [],
  totalPages: null,
  payloadChanged: '',
  details: {},
  chosenOrigins: {}
})

//------------------------------------------------------------------------------------------------ actions
export const actions = {
  /**
   * show name details
   * @param context
   * @param payload
   * @constructor
   */
  SHOW_NAME_DETAILS(context: any, payload: any) {
    context.commit('SHOW_DETAILS', payload)
  },

  ADD_TO_FAV(context: any, value: any) {
    const url = '/api/increment-favored'

    if (!context.state.alreadyFavored.includes(value.id)) {
      axiosClient.get('sanctum/csrf-cookie')
      axiosClient.post(url, { id: value.id })
      value.alreadyFavored = false
    } else {
      value.alreadyFavored = true
    }

    context.commit('ADD_TO_FAV', value)
    context.commit('UPDATE_BABY_BANE_FAVORED', value)
  },

  /**
   * get all names
   * @param context
   * @param payload
   */
  async fetch_baby_names_admin(context: any, payload: any) {
    // if (context.state.babyNames.data.length !== 0 && payload.payloadChanged === payload) {
    //   return;
    // }
    // context.state.payloadChanged = payload;

    let url
    if (payload?.url) {
      url = '/api/baby-names-admin' + payload.url
    } else {
      url = `/api/baby-names-admin?page=1`
    }

    if (payload?.sort) {
      url = url + `&sort=${payload.sort}`
    } else {
      url = url + `&sort=desc`
    }

    const babyNames = await axiosClient.get(url)

    context.commit('SET_ALL_BABY_NAMES_ADMIN', babyNames.data)
  },

  /**
   * get all names
   * @param context
   * @param payload
   */
  async fetch_baby_names(context: any, payload: any) {
    let url
    url = payload?.url ? '/api/baby-names' + payload.url : (url = `/api/baby-names?page=1`)
    url = payload?.sort ? url + `&sort=${payload.sort}` : url + `&sort=asc`
    url = payload?.gender ? url + `&gender=${payload?.gender}` : url + `&gender=${0}`
    url = payload?.char ? url + `&char=${payload?.char}` : url
    const originids: string[] = payload.origin.map((item: any) => item.id)

    url = payload?.origin ? url + `&origin=${originids}` : url
    url = payload?.locale ? url + `&locale=${payload?.locale}` : url

    const babyNames = await axiosClient.get(url)

    context.commit('SET_ALL_BABY_NAMES', {
      babyNames: babyNames.data,
      origins: payload.origin
    })
  },

  ADD_FAVORITE_NAMES(context: any, payload: any) {
    context.commit('SET_NEW_FAVORITE_NAME', payload)
    context.commit('UPDATE_FAV_NAMES_LOCAL_STORAGE')
  },

  REMOVE_FAVORITE_NAME(context: any, payload: object) {
    context.commit('REMOVE_FAVORITE_STATE_NAME', payload)
    context.commit('UPDATE_FAV_NAMES_LOCAL_STORAGE')
    context.commit('UPDATE_BABY_BANE_FAVORED', payload)
  },

  /**
   * GET ORIGINSnu
   * @constructor
   */
  async FETCH_ORIGINS(context: any, payload: any) {
    const url = '/api/origins?locale=' + payload.language
    const origins = await axiosClient.get(url)
    context.commit('SET_ORIGINS', origins.data)
  },

  GET_FAV_NAMES(context: any) {
    context.commit('GET_FAV_STATE')
  }
} // END OF ACTIONS\

// --------------------------------------------------------------------------------------------- Mutations
export const mutations = {
  /**
   * add to favors
   * @param state
   * @param value
   * @constructor
   */
  ADD_TO_FAV(state: any, value: any) {
    if (typeof value.checked === 'undefined') {
      value.checked = true
    }

    if (value.alreadyFavored === false) {
      state.alreadyFavored.push(value.id)
      state.babyNames = state.babyNames.filter((item: any) => item.id !== value.id)
    }
  },
  /**
   * show details of this name
   * @param state
   * @param babyName
   * @constructor
   */
  SHOW_DETAILS: (state: any, babyName: any) => {
    state.details = babyName
  },

  /**
   * set all names
   * @param state
   * @param babyNames, origins, originids
   * @constructor
   */
  SET_ALL_BABY_NAMES: (state: any, { babyNames, origins }: any) => {
    // if no data where found

    const babyNamesWithOrigin = babyNames.map((name: any) => {
      const origin = origins.find((or: any) => or.id === name.origin_id)
      return { ...name, origin: origin.name }
    })

    const favNames = window.localStorage.getItem('favNames')
    if (favNames !== null) {
      state.favoriteNames = JSON.parse(favNames)
    } else {
      // Handle the case where there is no data in localStorage
      state.favoriteNames = [] // or some default value
    }

    if (state.favoriteNames?.length) {
      state.favoriteNames.forEach((favName: any) => {
        const targetItem = babyNamesWithOrigin.find((item: any) => item.id === favName.id)
        if (targetItem) {
          targetItem.checked = true
        }
      })
    }

    if (!babyNamesWithOrigin.length) {
      state.babyNames = []
    } else {
      // else show data
      state.babyNames = babyNamesWithOrigin
      // state.totalPages = babyNames.last_page;
    }
  },

  /**
   * set all names
   * @param state
   * @param babyNames
   * @constructor
   */
  SET_ALL_BABY_NAMES_ADMIN: (state: any, babyNames: any) => {
    // if no data where found
    if (!babyNames.data.length) {
      state.babyNames = []
    } else {
      // else show data
      state.babyNames = babyNames
      // state.totalPages = babyNames.last_page;
    }
  },

  // PUSH__NAMES: (state: any, babyNames: anys) => {
  //   const babyNamesWithOrigin = babyNames.map((name: any) => {
  //     const origin = origins.find((or) => or.id === name.origin_id)
  //     return { ...name, origin: origin.name }
  //   })

  //   state.babyNames.push(...babyNamesWithOrigin.data)
  //   state.totalPages = babyNamesWithOrigin.last_page
  // },

  // FORM_DATA: (state: any, payload) => {
  //   state.formData = payload;
  // },

  SET_NEW_FAVORITE_NAME(state: any, payload: any) {
    if (state.favoriteNames?.length >= 10) {
      return Swal
        .fire
        // translate.t('notAllowed'),
        // translate.t('youCannotAddMoreThenTwenty'),
        // 'warning'
        ()
    } else {
      if (!state.favoriteNames) {
        state.favoriteNames = []
      }
      state.favoriteNames.push(payload)
    }
  },

  REMOVE_FAVORITE_STATE_NAME(state: any, name: object) {
    state.favoriteNames = state.favoriteNames.filter((item: any) => item.id !== name.id)
  },

  UPDATE_GENDER(state: any, value: any) {
    state.formData.gender = value
  },

  UPDATE_CHAR(state: any, value: any) {
    state.formData.char = value
  },

  UPDATE_ORIGIN(state: any, value: any) {
    state.formData.origin = value
  },

  SET_ORIGINS(state: any, value: any) {
    state.origins = value
  },

  UPDATE_FAV_NAMES_LOCAL_STORAGE(state: any) {
    window.localStorage.setItem('favNames', JSON.stringify(state.favoriteNames))
  },

  UPDATE_BABY_BANE_FAVORED(state: any, value: object) {
    const targetItem = state.babyNames.find((item: any) => item.id === value.id)

    if (targetItem) {
      targetItem.checked = value.checked
    }
  },

  GET_FAV_STATE(state: any) {
    const names = window.localStorage.getItem('favNames')
    if (names) {
      state.favoriteNames = JSON.parse(names)
    }
  }
} // END OF MUTATIONS

export const getters = {
  /**
   * show details
   * @param state
   * @returns {{}|any}
   */
  nameDetails: (state: any) => {
    return state.details
  },

  /**
   * get all names
   * @param state
   * @returns {any}
   */
  babyNames: (state: any) => {
    return state.babyNames
  },

  /**
   * get last page
   * @param state
   * @returns {null|string}
   */
  lastPage: (state: any) => {
    return state.babyNames.last_page
  },

  /**
   * get favorite names
   * @param state
   * @returns {string}
   */
  favNames: (state: any) => {
    return state.favoriteNames
  },

  /**
   * get form data
   * @param state
   * @returns {any}
   */
  formData: (state: any) => {
    return state.formData
  },

  /**
   * get origins
   * @param state
   * @returns {any}
   */
  origins: (state: any) => {
    return state.origins
  }
} // END OF GETTERS

export default {
  namespaced: true,
  state,
  actions,
  mutations,
  getters
}
