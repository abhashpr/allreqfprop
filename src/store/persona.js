export default {
  state: () => ({ persona: 'default' }),
  getters: {},
  mutations: {},
  actions: {},
}
// simple placeholder store module
export const persona = {
  state: () => ({ current: null }),
  setCurrent(p) { this.state().current = p }
}

export default persona
