<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBooksStore } from '../stores/books.js'
import api from '../services/api.js'
import { useForm, ErrorMessage } from 'vee-validate'
import * as yup from 'yup'

const route = useRoute()
const router = useRouter()
const booksStore = useBooksStore()

const isEdit = computed(() => !!route.params.id)

const schema = yup.object({
  idModule: yup.string().required('El módulo es obligatorio'),
  publisher: yup.string().required('La editorial es obligatoria'),
  price: yup.number()
    .typeError('El precio debe ser un número')
    .required('El precio es obligatorio')
    .min(0, 'El precio debe ser mayor o igual a 0'),
  pages: yup.number()
    .typeError('Las páginas deben ser un número')
    .required('El número de páginas es obligatorio')
    .integer('El número de páginas debe ser un entero')
    .min(0, 'El número de páginas debe ser mayor o igual a 0'),
  status: yup.string().required('El estado es obligatorio'),
  soldDate: yup.string().nullable(),
  comments: yup.string().nullable()
})

const { defineField, handleSubmit, resetForm, setValues, setErrors } = useForm({
  validationSchema: schema,
  initialValues: {
    idModule: '',
    publisher: '',
    price: 0,
    pages: 0,
    status: 'good',
    soldDate: '',
    comments: ''
  }
})

const [idModule, idModuleAttrs] = defineField('idModule')
const [publisher, publisherAttrs] = defineField('publisher')
const [price, priceAttrs] = defineField('price')
const [pages, pagesAttrs] = defineField('pages')
const [status, statusAttrs] = defineField('status')
const [soldDate, soldDateAttrs] = defineField('soldDate')
const [comments, commentsAttrs] = defineField('comments')

const submitForm = handleSubmit(async (values) => {
    // Check for duplicates
    // unique: idModule + publisher
    const isDuplicate = booksStore.books.some(book => 
        book.idModule === values.idModule && 
        book.publisher.toLowerCase() === values.publisher.toLowerCase() &&
        (!isEdit.value || book.id !== route.params.id)
    )

    if (isDuplicate) {
        setErrors({ publisher: 'Este libro ya existe (Mismo módulo y editorial)' })
        return
    }

    if (isEdit.value) {
        await booksStore.updateBook(route.params.id, values)
    } else {
        await booksStore.addBook(values)
    }
    router.push({ name: 'books' })
})


const loadBook = async () => {
    try {
        const response = await api.getBook(route.params.id)
        // Ensure numbers are numbers
        const data = { ...response.data }
        data.price = parseFloat(data.price)
        data.pages = parseInt(data.pages)
        setValues(data)
    } catch (error) {
        console.error('Error loading book:', error)
    }
}

const handleReset = () => {
    if (isEdit.value) {
        loadBook()
    } else {
        resetForm({
            values: {
                idModule: '',
                publisher: '',
                price: 0,
                pages: 0,
                status: 'good',
                soldDate: '',
                comments: ''
            }
        })
    }
}

onMounted(async () => {
    if (booksStore.modules.length === 0) {
        await booksStore.fetchModules()
    }
    
    // Ensure we have books loaded for duplication check
    if (booksStore.books.length === 0) {
        await booksStore.fetchBooks()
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
        handleReset()
    }
})
</script>

<template>
  <div>
    <h3>{{ isEdit ? 'Editar libro' : 'Añadir libro' }}</h3>
    <form @submit="submitForm">
      <div class="mb-3">
        <label for="module" class="form-label">Módulo:</label>
        <select id="module" v-model="idModule" v-bind="idModuleAttrs" class="form-select" :class="{ 'is-invalid': idModuleAttrs['aria-invalid'] }">
            <option value="" disabled>Seleccione un módulo</option>
            <option v-for="mod in booksStore.modules" :key="mod.code" :value="mod.code">
                {{ mod.cliteral }}
            </option>
        </select>
        <div class="invalid-feedback">{{ idModuleAttrs['aria-errormessage'] }}</div>
        <ErrorMessage name="idModule" class="text-danger" />
      </div>

      <div class="mb-3">
        <label for="publisher" class="form-label">Editorial:</label>
        <input type="text" id="publisher" v-model="publisher" v-bind="publisherAttrs" class="form-control" :class="{ 'is-invalid': publisherAttrs['aria-invalid'] }">
        <div class="invalid-feedback">{{ publisherAttrs['aria-errormessage'] }}</div>
        <ErrorMessage name="publisher" class="text-danger" />
      </div>

      <div class="mb-3">
        <label for="price" class="form-label">Precio:</label>
        <input type="number" id="price" v-model="price" v-bind="priceAttrs" class="form-control" :class="{ 'is-invalid': priceAttrs['aria-invalid'] }" step="0.01">
        <div class="invalid-feedback">{{ priceAttrs['aria-errormessage'] }}</div>
        <ErrorMessage name="price" class="text-danger" />
      </div>

      <div class="mb-3">
        <label for="pages" class="form-label">Páginas:</label>
        <input type="number" id="pages" v-model="pages" v-bind="pagesAttrs" class="form-control" :class="{ 'is-invalid': pagesAttrs['aria-invalid'] }">
        <div class="invalid-feedback">{{ pagesAttrs['aria-errormessage'] }}</div>
        <ErrorMessage name="pages" class="text-danger" />
      </div>

      <div class="mb-3">
        <label class="form-label">Estado:</label>
        <div>
           <div class="form-check form-check-inline">
             <input class="form-check-input" type="radio" id="new" value="new" v-model="status" v-bind="statusAttrs">
             <label class="form-check-label" for="new">Nuevo</label>
           </div>
           
           <div class="form-check form-check-inline">
             <input class="form-check-input" type="radio" id="good" value="good" v-model="status" v-bind="statusAttrs">
             <label class="form-check-label" for="good">Bueno</label>
           </div>
           
           <div class="form-check form-check-inline">
             <input class="form-check-input" type="radio" id="bad" value="bad" v-model="status" v-bind="statusAttrs">
             <label class="form-check-label" for="bad">Malo</label>
           </div>
           
           <div class="form-check form-check-inline">
             <input class="form-check-input" type="radio" id="digital" value="digital" v-model="status" v-bind="statusAttrs">
             <label class="form-check-label" for="digital">Digital</label>
           </div>
        </div>
        <ErrorMessage name="status" class="text-danger" />
      </div>

      <div class="mb-3">
        <label for="soldDate" class="form-label">Fecha de venta:</label>
        <input type="date" id="soldDate" v-model="soldDate" v-bind="soldDateAttrs" class="form-control">
      </div>

      <div class="mb-3">
        <label for="comments" class="form-label">Comentarios:</label>
        <textarea id="comments" v-model="comments" v-bind="commentsAttrs" class="form-control" rows="3"></textarea>
      </div>

      <div>
          <button type="submit" class="btn btn-primary me-2">{{ isEdit ? 'Guardar' : 'Añadir' }}</button>
          <button type="button" @click="handleReset" class="btn btn-secondary">Reset</button>
      </div>
    </form>
  </div>
</template>
