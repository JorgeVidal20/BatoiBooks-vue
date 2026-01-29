import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api.js'
import { useMessagesStore } from './messages.js'

export const useBooksStore = defineStore('books', () => {
    const books = ref([])
    const modules = ref([])
    const messagesStore = useMessagesStore()

    const totalBooks = computed(() => books.value.length)
    const totalPrice = computed(() => books.value.reduce((total, book) => total + parseFloat(book.price || 0), 0).toFixed(2))

    async function fetchBooks() {
        try {
            const response = await api.getBooks()
            books.value = response.data
        } catch (error) {
            messagesStore.addMessage('Error al cargar los libros: ' + error.message, 'danger')
        }
    }

    async function fetchModules() {
        try {
            const response = await api.getModules()
            modules.value = response.data
        } catch (error) {
            messagesStore.addMessage('Error al cargar los módulos: ' + error.message, 'danger')
        }
    }

    async function addBook(book) {
        try {
            const response = await api.addBook(book)
            books.value.push(response.data)
            messagesStore.addMessage('Libro añadido correctamente', 'success')
        } catch (error) {
            messagesStore.addMessage('Error al añadir el libro: ' + error.message, 'danger')
        }
    }

    async function deleteBook(id) {
        try {
            await api.deleteBook(id)
            books.value = books.value.filter(b => b.id !== id)
            messagesStore.addMessage('Libro eliminado correctamente', 'success')
        } catch (error) {
            messagesStore.addMessage('Error al eliminar el libro: ' + error.message, 'danger')
        }
    }

    async function updateBook(id, book) {
        try {
            const response = await api.updateBook(id, book)
            const index = books.value.findIndex(b => b.id === id)
            if (index !== -1) {
                books.value[index] = response.data
            }
            messagesStore.addMessage('Libro actualizado correctamente', 'success')
        } catch (error) {
            messagesStore.addMessage('Error al actualizar el libro: ' + error.message, 'danger')
        }
    }

    function getModuleName(idModule) {
        const mod = modules.value.find(m => m.code === idModule)
        return mod ? mod.cliteral : idModule
    }

    return {
        books,
        modules,
        totalBooks,
        totalPrice,
        fetchBooks,
        fetchModules,
        addBook,
        updateBook,
        deleteBook,
        getModuleName
    }
})
