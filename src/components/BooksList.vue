<script setup>
import { onMounted } from 'vue'
import { useBooksStore } from '../stores/books.js'
import BookItem from './BookItem.vue'
import BookForm from './BookForm.vue'

const booksStore = useBooksStore()

onMounted(() => {
  booksStore.fetchModules()
  booksStore.fetchBooks()
})

const handleDeleteBook = (book) => {
    const moduleName = booksStore.getModuleName(book.idModule)
    if (confirm(`¿Estás seguro de que quieres borrar el libro con ID ${book.id} del módulo ${moduleName}?`)) {
        booksStore.deleteBook(book.id)
    }
}

const handleAddBook = (book) => {
    booksStore.addBook(book)
}
</script>

<template>
  <div class="mt-4">
    <div class="mb-4">
        <div>
            <h2>Libros Disponibles</h2>
        </div>
    </div>
    
    <div class="mb-5">
      <div v-for="book in booksStore.books" :key="book.id" style="display: inline-block; margin-right: 10px; vertical-align: top;">
        <BookItem 
          :book="book" 
          :moduleName="booksStore.getModuleName(book.idModule)" 
          @add-to-cart="$emit('add-to-cart', $event)"
          @delete-book="handleDeleteBook"
        />
      </div>
    </div>
    
    <div class="mt-4 mb-4">
      <div>
             <p>Total de libros: {{ booksStore.totalBooks }} <br>
             Importe total: {{ booksStore.totalPrice }} €</p>
      </div>
    </div>

    <div>
        <div>
            <BookForm :modules="booksStore.modules" @add-book="handleAddBook" />
        </div>
    </div>
  </div>
</template>
