<script setup>
import Pusher from 'pusher-js'
import { Send, User as UserIcon, ChevronLeft } from 'lucide-vue-next'

const messages = ref([])
const newMessage = ref('')
const myId = ref(null)
const activeChatId = ref(3) // ID 3 ያለው ሰው ዳታቤዝ ውስጥ መኖሩን አረጋግጥ!
const config = useRuntimeConfig()

const fetchMessages = async () => {
  if (!myId.value) return
  try {
    const data = await $fetch(`/api/messages/${activeChatId.value}`, {
      query: { senderId: myId.value }
    })
    messages.value = data
    scrollToBottom()
  } catch (err) {
    console.error("Fetch error:", err)
  }
}

const scrollToBottom = () => {
  nextTick(() => {
    const container = document.querySelector('.chat-container')
    if (container) container.scrollTop = container.scrollHeight
  })
}

const sendMessage = async () => {
  if (!newMessage.value.trim()) return
  const textToSend = newMessage.value
  newMessage.value = ''
  try {
    await $fetch('/api/messages/send', {
      method: 'POST',
      body: {
        text: textToSend,
        senderId: myId.value,
        receiverId: activeChatId.value
      }
    })
  } catch (err) {
    alert("ሜሴጁ አልተላከም! ዳታቤዝህ መበራቱን አረጋግጥ።")
    newMessage.value = textToSend
  }
}

onMounted(async () => {
  if (import.meta.client) {
    myId.value = localStorage.getItem('userId')
    await fetchMessages()

    const pusher = new Pusher(config.public.pusherKey, {
      cluster: 'mt1'
    })
    const channel = pusher.subscribe('chat-channel')
    channel.bind('new-message', (data) => {
  const msg = data.message
  console.log("New message received from Pusher:", msg) // ለመፈተሽ ይረዳሃል

  // ሜሴጁ ለእኔ የተላከ መሆኑን ወይም እኔ የላክሁት መሆኑን አረጋግጥ
  if (msg.receiverId == myId.value || msg.senderId == myId.value) {
    // ሜሴጁ ቀድሞውኑ ሊስቱ ውስጥ ከሌለ ብቻ ጨምረው
    const exists = messages.value.some(m => m.id === msg.id)
    if (!exists) {
      messages.value.push(msg)
      scrollToBottom()
    }
  }
})
  }
})
</script>

<template>
  <div class="flex h-screen bg-slate-50 overflow-hidden">
    <!-- Sidebar እዚህ ጋር አለ... -->
    
    <div class="flex-1 flex flex-col h-full">
      <header class="bg-white p-6 border-b border-slate-100 flex items-center justify-between">
        <h3 class="font-black uppercase tracking-tight text-slate-800">Chat with Buyer</h3>
      </header>

      <div class="chat-container flex-1 overflow-y-auto p-6 space-y-4 bg-[#f8fafc]">
        <div v-if="messages.length === 0" class="text-center py-20 text-slate-300 text-xs font-bold uppercase">
          No messages yet.
        </div>
        
        <!-- ማሳሰቢያ፡ እዚህ ጋር msg.content ነው መጠቀም ያለብህ! -->
        <div v-for="msg in messages" :key="msg.id" 
          :class="['max-w-[75%] p-4 rounded-[24px] text-sm font-medium shadow-sm', 
          msg.senderId == myId ? 'ml-auto bg-emerald-600 text-white rounded-br-none' : 'bg-white text-slate-700 rounded-bl-none border border-slate-100']">
          {{ msg.content }} 
          <p class="text-[8px] mt-2 opacity-70 font-bold">
            {{ new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }}
          </p>
        </div>
      </div>

      <div class="p-6 bg-white border-t border-slate-100">
        <div class="max-w-4xl mx-auto flex gap-4">
          <input v-model="newMessage" @keyup.enter="sendMessage" placeholder="Type here..." class="flex-1 p-4 bg-slate-50 rounded-2xl outline-none border-2 border-transparent focus:border-emerald-500/20 font-bold text-sm" />
          <button @click="sendMessage" class="bg-emerald-600 text-white p-4 rounded-2xl hover:scale-105 active:scale-95 transition-all">
            <Send :size="20" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>