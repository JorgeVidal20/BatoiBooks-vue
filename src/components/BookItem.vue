<script setup>
import PencilIcon from 'vue-material-design-icons/Pencil.vue'
import DeleteIcon from 'vue-material-design-icons/TrashCanOutline.vue'
import CartPlusIcon from 'vue-material-design-icons/CartPlus.vue'

defineProps({
  book: {
    type: Object,
    required: true
  },
  moduleName: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['delete-book'])
</script>

<template>
  <div class="card h-100" style="background-color: lightpink; border: none;">
    <div class="card-body">
      <h6 class="card-subtitle mb-2 text-muted">Libro: {{ book.id }}</h6>
      <h5 class="card-title fw-bold">{{ moduleName }} ({{ book.id }})</h5>
      <p class="card-text mb-1"><strong>{{ book.publisher }}</strong></p>
      <p class="card-text mb-1">{{ book.pages }} páginas</p>
      <p class="card-text mb-1">Estado: {{ book.status }}</p>
      <p class="card-text mb-1" v-if="book.soldDate">Vendido el {{ book.soldDate }}</p>
      <p class="card-text mb-1" v-else>No vendido aún</p>
      <p class="card-text mb-3 fs-5 fw-bold">{{ book.price }} €</p>
      
      <div class="d-flex gap-2">
        <button class="btn btn-light btn-sm border">
          <CartPlusIcon />
        </button>
        <RouterLink :to="{ name: 'edit-book', params: { id: book.id }}" class="btn btn-light btn-sm border">
          <PencilIcon />
        </RouterLink>
        <button class="btn btn-light btn-sm border" @click="emit('delete-book', book)">
           <DeleteIcon />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
