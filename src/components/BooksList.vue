<script setup>
import { useBooksStore } from '../stores/books.js'
import BookItem from './BookItem.vue'

const props = defineProps({
    books: {
        type: Array,
        required: true,
        default: () => []
    }
})

const booksStore = useBooksStore()
// No fetching here, parent handles it.
</script>

<template>
  <div class="mb-5">
      <div v-if="props.books.length === 0">No hay libros para mostrar.</div>
      <div v-else v-for="book in props.books" :key="book.id" class="book-container">
        <BookItem 
          :book="book" 
          :moduleName="booksStore.getModuleName(book.idModule)"
        >
            <template #actions>
                <slot name="actions" :book="book"></slot>
            </template>
        </BookItem>
      </div>
  </div>
</template>

<style scoped>
.book-container {
    display: inline-block;
    margin-right: 10px;
    vertical-align: top;
}
</style>
