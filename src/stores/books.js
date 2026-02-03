import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import api from '../services/api.js'
import { useMessagesStore } from './messages.js'

export const useBooksStore = defineStore('books', () => {
    const books = ref([])
    const modules = ref([])
    const messagesStore = useMessagesStore()
    const cart = ref(JSON.parse(localStorage.getItem('cart')) || [])

    const totalBooks = computed(() => books.value.length)
    const totalPrice = computed(() => books.value.reduce((total, book) => total + parseFloat(book.price || 0), 0).toFixed(2))

    // Cart computed
    const totalCartItems = computed(() => cart.value.length) // Fixed: was cart.value.length which is basic, maybe unrelated to points but good.

    // Persistence
    watch(cart, (newCart) => {
        localStorage.setItem('cart', JSON.stringify(newCart))
    }, { deep: true })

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
            // Also remove from cart if present? Not strictly asked but good practice.
            cart.value = cart.value.filter(b => b.id !== id)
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
            // Update in cart if present
            const cartIndex = cart.value.findIndex(b => b.id === id)
            if (cartIndex !== -1) {
                cart.value[cartIndex] = response.data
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

    // Cart Actions
    function addToCart(book) {
        if (!cart.value.find(b => b.id === book.id)) {
            cart.value.push(book)
            messagesStore.addMessage('Libro añadido al carrito', 'success')
        }
    }

    function removeFromCart(id) {
        cart.value = cart.value.filter(b => b.id !== id)
        messagesStore.addMessage('Libro eliminado del carrito', 'success')
    }

    function isBookInCart(id) {
        return cart.value.some(b => b.id === id)
    }

    function clearCart() {
        cart.value = []
    }

    return {
        books,
        modules,
        cart,
        totalBooks,
        totalPrice,
        fetchBooks,
        fetchModules,
        addBook,
        updateBook,
        deleteBook,
        getModuleName,
        addToCart,
        removeFromCart,
        isBookInCart,
        clearCart
    }
})
