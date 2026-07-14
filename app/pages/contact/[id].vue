<script setup>
import Pusher from 'pusher-js'
import { Send, ChevronLeft, Loader2 } from 'lucide-vue-next'
import { ref, onMounted, nextTick, computed } from 'vue' // computed ተጨምሯል

const route = useRoute()
const router = useRouter()
const config = useRuntimeConfig()

// መታወቂያዎች
const listingId = route.params.id
const buyerIdFromUrl = route.query.otherId // ሻጭ ከሆንክ ገዢውን ለማወቅ

const messages = ref([])
const newMessage = ref('')
const myId = ref(null)
const isSending = ref(false)
const item = ref(null)

// 1. የቁሱን መረጃ ማምጣት
const fetchListingDetails = async () => {
  try {
    const data = await $fetch(`/api/listings/${listingId}`)
    item.value = data
  } catch (err) {
    console.error("Listing detail error:", err)
  }
}

// 2. ተቀባዩን መለየት (ገዢ ወይስ ሻጭ?)
const receiverId = computed(() => {
  if (!item.value || !myId.value) return null
  
  // እኔ የዕቃው ባለቤት (ሻጭ) ከሆንኩ ተቀባዩ ገዢው ነው (ከ URL የመጣው)
  if (Number(myId.value) === Number(item.value.userId)) {
    return Number(buyerIdFromUrl)
  } else {
    // እኔ ገዢ ከሆንኩ ተቀባዩ የዕቃው ባለቤት (ሻጭ) ነው
    return Number(item.value.userId)
  }
})

// 3. የቆዩ መልዕክቶችን ማምጣት
const fetchMessages = async () => {
  if (!myId.value || !receiverId.value) return
  try {
    const data = await $fetch('/api/messages/chat', {
      query: {
        listingId: listingId,
        myId: myId.value,
        sellerId: receiverId.value // እዚህ ጋር 'otherId' በሚል ባክኤንድህ ላይ መጠቀም ትችላለህ
      }
    })
    messages.value = data
    scrollToBottom()
  } catch (err) {
    console.error("ሜሴጆችን ማምጣት አልተቻለም:", err)
  }
}

// 4. ቻቱን ወደ ታች ዝቅ ማድረጊያ
const scrollToBottom = () => {
  nextTick(() => {
    const container = document.querySelector('.chat-container');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  });
};

// 5. መልዕክት መላክ
const sendMessage = async () => {
  if (!newMessage.value.trim() || isSending.value || !item.value || !receiverId.value) return
  
  const textToSend = newMessage.value
  newMessage.value = ''
  isSending.value = true

  try {
    await $fetch('/api/messages/send', {
      method: 'POST',
      body: {
        content: textToSend,
        senderId: Number(myId.value),
        receiverId: Number(receiverId.value), // በራስ-ሰር የተለየው ተቀባይ
        listingId: Number(listingId)
      }
    })
    scrollToBottom();
  } catch (err) {
    alert("መልዕክቱ አልተላከም!")
    newMessage.value = textToSend
  } finally {
    isSending.value = false
  }
}

onMounted(async () => {
  if (import.meta.client) {
    myId.value = localStorage.getItem('userId')
    
    // መጀመሪያ የዕቃውን መረጃ እናምጣ
    await fetchListingDetails()
    
    // ከዛ ሜሴጆችን እናምጣ
    if (item.value) {
      await fetchMessages()

      // Pusher Setup
      const pusher = new Pusher(config.public.pusherKey, { cluster: 'ap2' })
      const channel = pusher.subscribe('chat-channel')
      
      channel.bind('new-message', (data) => {
        const msg = data.message
        
        // ሎጂክ፡ ለዚህ ዕቃ የተላከ መሆኑን እና እኔ ላኪ ወይም ተቀባይ መሆኔን አረጋግጥ
        const isThisChat = Number(msg.listingId) === Number(listingId)
        const involvesMe = Number(msg.receiverId) === Number(myId.value) || Number(msg.senderId) === Number(myId.value)

        if (isThisChat && involvesMe) {
          const exists = messages.value.some(m => m.id === msg.id)
          if (!exists) {
            messages.value.push(msg)
            scrollToBottom();
          }
        }
      })
    }
  }
})
</script>

<template>
  <div class="min-h-screen bg-slate-50 pt-24 pb-10 px-6">
    <div class="max-w-4xl mx-auto bg-white rounded-[40px] shadow-sm border border-slate-100 flex flex-col h-[750px] overflow-hidden">
      
      <!-- Header -->
      <div class="p-8 border-b border-slate-50 flex items-center justify-between">
        <div class="flex items-center gap-4">
          <button @click="router.back()" class="p-2 bg-slate-50 rounded-full flex items-center justify-center transition-colors hover:bg-slate-100">
            <ChevronLeft :size="20"/>
          </button>
          <div v-if="item">
            <h2 class="text-2xl font-black uppercase tracking-tighter">
              {{ Number(myId) === Number(item.userId) ? 'Buyer' : item.sellerName }}
            </h2>
            <p class="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Inquiry: {{ item.title }}</p>
          </div>
          <div v-else class="animate-pulse flex flex-col gap-2">
            <div class="h-6 w-32 bg-slate-100 rounded"></div>
            <div class="h-3 w-20 bg-slate-50 rounded"></div>
          </div>
        </div>
      </div>

      <!-- Messages Area -->
      <div class="chat-container flex-1 overflow-y-auto p-8 space-y-4 bg-slate-50/30">
        <div v-if="messages.length === 0" class="text-center py-20 text-slate-300 text-[10px] font-black uppercase tracking-widest">
          No conversation yet. Start the deal!
        </div>

        <div v-for="msg in messages" :key="msg.id" 
          :class="['max-w-[80%] p-5 rounded-[30px] text-sm font-medium shadow-sm transition-all', 
          Number(msg.senderId) === Number(myId) ? 'ml-auto bg-slate-900 text-white rounded-br-none' : 'bg-white text-slate-700 rounded-bl-none border border-slate-100']">
          {{ msg.content }}
          <p class="text-[8px] mt-2 opacity-50 font-black uppercase text-right">
            {{ new Date(msg.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }}
          </p>
        </div>
      </div>

      <!-- Input Area -->
      <div class="p-8 bg-white border-t border-slate-100">
        <div class="flex gap-4">
          <input 
            v-model="newMessage" 
            @keyup.enter="sendMessage" 
            placeholder="Write your message..." 
            class="flex-1 bg-slate-50 border-none rounded-full px-8 py-5 font-bold text-sm outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-inner" 
          />
          <button 
            @click="sendMessage" 
            :disabled="isSending || !item" 
            class="bg-slate-900 text-white p-5 rounded-full hover:bg-emerald-600 transition-all shadow-lg active:scale-95 disabled:opacity-50 flex items-center justify-center min-w-[64px]"
          >
            <Send v-if="!isSending" :size="24" />
            <Loader2 v-else class="animate-spin" :size="24" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.chat-container {
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: #e2e8f0 transparent;
}
.chat-container::-webkit-scrollbar { width: 4px; }
.chat-container::-webkit-scrollbar-thumb { background-color: #e2e8f0; border-radius: 20px; }
</style>