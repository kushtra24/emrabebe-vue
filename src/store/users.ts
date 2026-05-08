import type { UserType } from '@/types/User'
import axiosClient from 'axiosClient'
import type { promises } from 'dns'
import { reactive } from 'vue'

export const namespaced = true

interface State {
  user: UserType
  users: UserType[]
}

export const state = reactive({
  user: {
    name: '',
    email: '',
    role: '',
    created_at: '',
    updated_at: ''
  },
  users: [],
  isAdmin: false
})

export const actions = {
  async CHECK_IS_ADMIN(context: any): Promise<any> {
    let admin = context.state.isAdmin
    if (context.state.isAdmin === '') {
      await axiosClient
        .get('api/isAdmin')
        .then((response) => {
          admin = response.data
        })
        .catch(() => {})
    }
    context.commit('SET_USER', admin)
  },

  async CHECK_USER_AUTH(context: any): Promise<any> {
    let user = context.state.user
    if (context.state.user.name === '') {
      await axiosClient
        .get('api/check-auth')
        .then((response) => {
          user = response.data
        })
        .catch(() => {})
    }
    context.commit('SET_USER', user)
  },

  async LOGIN_USER(context: any, payload: any) {
    await axiosClient.get('sanctum/csrf-cookie')
    const response = await axiosClient.post('login', payload)
    context.commit('SET_USER', response.data)
  },

  async LOGOUT_USER(context: {
    state: State
    commit: (arg0: string, arg1: any) => void
  }): Promise<any> {
    const response = await axiosClient.post('logout')
    context.commit('RESET_USER', response.data)
  },

  /**
   * get all users
   * @returns {Promise<void>}
   * @constructor
   * @param context
   */
  async FETCH_ALL_USERS(context: {
    state: State
    commit: (arg0: string, arg1: any) => void
  }): Promise<any> {
    if (Object.keys(context.state.users).length !== 0) {
      return context.state.users
    } else {
      const users = await axiosClient.get('api/users')
      context.commit('SET_USERS', users?.data)
    }
  },

  /**
   * fetch a user
   * @param context
   * @param id
   * @returns {Promise<void>}
   */
  async fetch_user(
    context: {
      state: State
      commit: (arg0: string, arg1: any) => void
    },
    id: number
  ) {
    const index = context.state.users.filter((index) => index.id == id)
    context.commit('SET_USER', index[0])
    await axiosClient.get('/api/users/' + id).then((user) => {
      context.commit('SET_USER_EMAIL', user.data)
    })
  },

  SET_USER_EMAIL(
    context: {
      state: State
      commit: (arg0: string, arg1: any) => void
    },
    email: string
  ) {
    context.commit('SET_USER_EMAIL', email)
  }
} // end actions

export const mutations = {
  /**
   * set all users
   * @param state
   * @param users
   * @constructor
   */
  SET_USERS: (state: { users: any }, users: any) => {
    state.users = users
  },

  /**
   * set a user
   * @param state
   * @param user
   * @constructor
   */
  SET_USER: (state: { user: any }, user: any) => {
    state.user = user
  },

  /**
   * reset user to nothing
   * @param state
   * @param user
   */
  RESET_USER: (state: { user: any }) => {
    state.user = {
      name: '',
      email: '',
      role: '',
      created_at: '',
      updated_at: ''
    }
  },

  /**
   * set email of user
   * @param state
   * @param email
   */
  SET_USER_EMAIL: (state: { user: { email: any } }, email: any) => {
    state.user.email = email
  }
} // end mutations

export const getters = {
  users: (state: { users: any }) => {
    return state.users
  },

  user: (state: { user: any }) => {
    return state.user
  },

  userEmail: (state: { user: { email: any } }) => {
    return state.user.email
  },

  isAdmin: (state: any) => {
    return state.isAdmin
  }
}

export default {
  namespaced: true,
  state,
  actions,
  mutations,
  getters
}
