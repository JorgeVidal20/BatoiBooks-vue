import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMessagesStore = defineStore('messages', () => {
    const messages = ref([])

    function addMessage(text, type = 'info') {
        const id = Date.now()
        messages.value.push({ id, text, type })
        setTimeout(() => {
            removeMessage(messages.value.findIndex(m => m.id === id))
        }, 5000)
    }

    function removeMessage(index) {
        if (index !== -1) {
            messages.value.splice(index, 1)
        }
    }

    return { messages, addMessage, removeMessage }
})
