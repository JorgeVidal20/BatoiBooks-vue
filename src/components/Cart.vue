<script setup>
import { useBooksStore } from '../stores/books.js'
import BooksList from './BooksList.vue'
import DeleteIcon from 'vue-material-design-icons/TrashCanOutline.vue'

const booksStore = useBooksStore()
</script>

<template>
  <div class="cart mt-4">
    <h2>Tu Carrito</h2>
    <div v-if="booksStore.cart.length === 0">
        <p>El carrito está vacío.</p>
    </div>
    <div v-else>
        <BooksList :books="booksStore.cart">
             <template #actions="{ book }">
                <button class="btn btn-danger btn-sm" @click="booksStore.removeFromCart(book.id)">
                    <DeleteIcon /> Eliminar
                </button>
             </template>
        </BooksList>
    </div>
  </div>
</template>

<style scoped>
</style>
