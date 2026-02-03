<script setup>
import { onMounted } from 'vue'
import { useBooksStore } from '../stores/books.js'
import BooksList from '../components/BooksList.vue'
import PencilIcon from 'vue-material-design-icons/Pencil.vue'
import DeleteIcon from 'vue-material-design-icons/TrashCanOutline.vue'
import CartPlusIcon from 'vue-material-design-icons/CartPlus.vue'

const booksStore = useBooksStore()

onMounted(() => {
  if (booksStore.modules.length === 0) booksStore.fetchModules()
  booksStore.fetchBooks()
})

const handleAddToCart = (book) => {
    booksStore.addToCart(book)
}

const handleDeleteBook = (book) => {
    const moduleName = booksStore.getModuleName(book.idModule)
    if (confirm(`¿Estás seguro de que quieres borrar el libro con ID ${book.id} del módulo ${moduleName}?`)) {
        booksStore.deleteBook(book.id)
    }
}
</script>

<template>
  <div class="mt-4">
    <div class="mb-4">
        <h2>Libros Disponibles</h2>
    </div>
    
    <BooksList :books="booksStore.books">
        <template #actions="{ book }">
            <button 
                class="btn btn-light btn-sm border" 
                @click="handleAddToCart(book)"
                :disabled="booksStore.isBookInCart(book.id)"
            >
                <CartPlusIcon />
            </button>
            <RouterLink :to="{ name: 'edit-book', params: { id: book.id }}" class="btn btn-light btn-sm border">
                <PencilIcon />
            </RouterLink>
            <button class="btn btn-light btn-sm border" @click="handleDeleteBook(book)">
                <DeleteIcon />
            </button>
        </template>
    </BooksList>
    
    <div class="mt-4 mb-4">
      <div>
             <p>Total de libros: {{ booksStore.totalBooks }} <br>
             Importe total: {{ booksStore.totalPrice }} €</p>
      </div>
    </div>
  </div>
</template>
