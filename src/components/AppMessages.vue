<script setup>
import { useMessagesStore } from '../stores/messages.js'

const messagesStore = useMessagesStore()
</script>

<template>
  <div v-if="messagesStore.messages.length > 0" class="mt-3">
    <div v-for="(msg, index) in messagesStore.messages" :key="msg.id" :class="['alert', 'alert-' + (msg.type || 'info'), 'alert-dismissible']" role="alert">
      {{ msg.text }}
      <button type="button" class="btn-close" @click="messagesStore.removeMessage(index)" aria-label="Close"></button>
    </div>
  </div>
</template>
