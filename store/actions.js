import { callLocalApi } from '~/data'

// Stesso ritardo che usava l'interceptor axios prima di togliere il loading screen
const loadingDelayMs = 1000

const actions = {

  async nuxtServerInit ({ commit }) {
    const mainNav = await callLocalApi({ action: 'get_main_navigation', isSsr: true })
    commit('UPDATE_NAVIGATION', mainNav)
  },

  /**
   * Prima chiamava il middleware PHP; ora legge i contenuti da ~/data.
   * Il parametro isSsr determina se far apparire il loading screen.
   */
  callApi ({ commit }, payload) {
    if (!payload.isSsr) {
      payload.isSsr = false
      commit('SET_LOADING_STATUS', true)
    }

    return callLocalApi(payload)
      .then(data => {
        setTimeout(() => {
          commit('SET_LOADING_STATUS', false)
          if (data && data.error && data.message) {
            commit('SET_INFO_MODAL', { content: data.message || data.error, show: true })
          }
        }, loadingDelayMs)
        return data
      })
      .catch(e => {
        setTimeout(() => commit('SET_LOADING_STATUS', false), loadingDelayMs)
        throw e
      })
  }

}

export default actions
