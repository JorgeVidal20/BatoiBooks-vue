<script setup>
import { ref } from 'vue'

const props = defineProps({
  modules: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['add-book'])

const form = ref({
  idModule: '',
  publisher: '',
  price: 0,
  pages: 0,
  status: 'good',
  soldDate: '',
  comments: ''
})

const submitForm = () => {
    // Validate if needed
    if(!form.value.idModule || !form.value.publisher) return;

    emit('add-book', { ...form.value })

    resetForm()
}

const resetForm = () => {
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
</script>

<template>
  <div>
    <h3>Añadir libro:</h3>
    <form @submit.prevent="submitForm">
      <div>
        <label for="module">Módulo:</label>
        <select id="module" v-model="form.idModule" required>
            <option v-for="mod in modules" :key="mod.code" :value="mod.code">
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
        <input type="number" id="price" v-model="form.price" required min="0">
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
        </div>
        <div>
          <input type="radio" id="good" value="good" v-model="form.status">
          <label for="good">Bueno</label>
        </div>
        <div>
          <input type="radio" id="bad" value="bad" v-model="form.status">
          <label for="bad">Malo</label>
        </div>
        <div>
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
        <textarea id="comments" v-model="form.comments"></textarea>
      </div>
      <button type="submit">Guardar</button>
      <button type="button" @click="resetForm">Reset</button>
    </form>
  </div>
</template>
