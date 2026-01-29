<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBooksStore } from '../stores/books.js'
import api from '../services/api.js'

const route = useRoute()
const router = useRouter()
const booksStore = useBooksStore()

const form = ref({
  idModule: '',
  publisher: '',
  price: 0,
  pages: 0,
  status: 'good',
  soldDate: '',
  comments: ''
})

const isEdit = computed(() => !!route.params.id)

const submitForm = async () => {
    // Validate if needed
    if(!form.value.idModule || !form.value.publisher) return;

    if (isEdit.value) {
        await booksStore.updateBook(route.params.id, form.value)
    } else {
        await booksStore.addBook({ ...form.value })
    }
    router.push({ name: 'books' })
}

const resetForm = () => {
    if (isEdit.value) {
        loadBook()
    } else {
        form.value = {
            idModule: '',
            publisher: '',
            price: 0,
            pages: 0,
            status: 'good',
            soldDate: '',
            comments: ''
        }
    }
}

const loadBook = async () => {
    try {
        const response = await api.getBook(route.params.id)
        form.value = response.data
    } catch (error) {
        console.error('Error loading book:', error)
    }
}

onMounted(async () => {
    if (booksStore.modules.length === 0) {
        await booksStore.fetchModules()
    }
    
    if (isEdit.value) {
        loadBook()
    }
})

// Optional: watch for route changes if component is reused
watch(() => route.params.id, (newId) => {
    if (newId) {
        loadBook()
    } else {
        resetForm()
    }
})
</script>

<template>
  <div>
    <h3>{{ isEdit ? 'Editar libro' : 'Añadir libro' }}</h3>
    <form @submit.prevent="submitForm">
      <div>
        <label for="module">Módulo:</label>
        <select id="module" v-model="form.idModule" required>
            <option value="" disabled>Seleccione un módulo</option>
            <option v-for="mod in booksStore.modules" :key="mod.code" :value="mod.code">
                {{ mod.cliteral }}
            </option>
        </select>
      </div>
      <div>
        <label for="publisher">Editorial:</label>
        <input type="text" id="publisher" v-model="form.publisher" required>
      </div>
      <div>
        <label for="price">Precio:</label>
        <input type="number" id="price" v-model="form.price" required min="0" step="0.01">
      </div>
      <div>
        <label for="pages">Páginas:</label>
        <input type="number" id="pages" v-model="form.pages" required min="1">
      </div>
      <div>
        <label>Estado:</label>
        <div>
           <input type="radio" id="new" value="new" v-model="form.status">
           <label for="new">Nuevo</label>
           
           <input type="radio" id="good" value="good" v-model="form.status">
           <label for="good">Bueno</label>
           
           <input type="radio" id="bad" value="bad" v-model="form.status">
           <label for="bad">Malo</label>
           
           <input type="radio" id="digital" value="digital" v-model="form.status">
           <label for="digital">Digital</label>
        </div>
      </div>
      <div>
        <label for="soldDate">Fecha de venta:</label>
        <input type="date" id="soldDate" v-model="form.soldDate">
      </div>
      <div>
        <label for="comments">Comentarios:</label>
        <textarea id="comments" v-model="form.comments" rows="3"></textarea>
      </div>
      <div>
          <button type="submit">{{ isEdit ? 'Guardar' : 'Añadir' }}</button>
          <button type="button" @click="resetForm">Reset</button>
      </div>
    </form>
  </div>
</template>
