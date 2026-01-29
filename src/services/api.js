import axios from 'axios'

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
})

// Interceptores para autenticación futura
apiClient.interceptors.request.use(config => {
    // Aquí podremos añadir el token cuando lo tengamos
    // const token = localStorage.getItem('token')
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }
    return config
})

export default {
    getBooks() {
        return apiClient.get('/books')
    },
    getModules() {
        return apiClient.get('/modules')
    },
    addBook(book) {
        return apiClient.post('/books', book)
    },
    updateBook(id, book) {
        return apiClient.put(`/books/${id}`, book)
    },
    getBook(id) {
        return apiClient.get(`/books/${id}`)
    },
    deleteBook(id) {
        return apiClient.delete(`/books/${id}`)
    }
}
