import { ref } from 'vue'

export function useIdState(idProp) {
  const favored = ref('')

  return {
    favored
  }
}
