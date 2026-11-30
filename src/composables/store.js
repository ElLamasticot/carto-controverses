import { ref } from 'vue'

// Acteur ouvert dans le panneau latéral (partagé entre la grille et la carte).
export const openActorId = ref(null)

export function openActor(id) {
  openActorId.value = id
}
export function closeActor() {
  openActorId.value = null
}
