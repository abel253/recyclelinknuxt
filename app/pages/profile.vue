<script setup>
import { 
  User, Mail, Phone, Lock, Save, 
  Loader2, Camera, CheckCircle2, ShieldCheck, ChevronLeft 
} from 'lucide-vue-next'
definePageMeta({
  layout: 'dashboard'
})
const router = useRouter()
const myId = ref(null)
const isLoading = ref(true)
const isUpdating = ref(false)
const showSuccess = ref(false)

const profileForm = ref({
  fullName: '',
  email: '',
  phone: '',
  userId: null
})

// 1. መረጃውን ከባክኤንድ ማምጣት
const fetchProfile = async () => {
  if (import.meta.client) {
    const storedId = localStorage.getItem('userId')
    if (!storedId) return router.push('/login')
    
    myId.value = storedId
    try {
      // ኤፒአይ ጥሪ
      const data = await $fetch('/api/user/profile', { 
        query: { userId: myId.value } 
      })
      
      // ዳታውን ወደ ፎርሙ ማስገባት
      profileForm.value = {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        userId: myId.value
      }
    } catch (err) {
      console.error("Profile Fetch Error:", err)
    } finally {
      isLoading.value = false
    }
  }
}

// 2. መረጃውን ማደስ (Update)
const handleUpdate = async () => {
  isUpdating.value = true
  try {
    await $fetch('/api/user/profile', {
      method: 'PUT',
      body: profileForm.value
    })
    
    // አዲሱን ስም በ LocalStorage ማደስ (ናቭባር ላይ እንዲቀየር)
    localStorage.setItem('fullName', profileForm.value.fullName)
    
    showSuccess.value = true
    setTimeout(() => { showSuccess.value = false }, 3000)
  } catch (err) {
    alert("ስህተት ተፈጥሯል! እባክህ ድጋሚ ሞክር።")
  } finally {
    isUpdating.value = false
  }
}

onMounted(() => fetchProfile())
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pt-32 px-6 pb-20">
    <div class="max-w-5xl mx-auto">
      
      <!-- ገላጭ ርዕስ -->
      <header class="mb-12 flex items-center justify-between">
        <div>
          <h1 class="text-5xl font-black uppercase tracking-tighter text-slate-900 leading-none">Account Settings</h1>
          <p class="text-slate-400 font-bold mt-3 uppercase text-[10px] tracking-[0.3em]">Personal Information & Security</p>
        </div>
        <button @click="router.back()" class="p-3 bg-white rounded-full shadow-sm hover:bg-slate-50 lg:hidden">
          <ChevronLeft :size="24" />
        </button>
      </header>

      <!-- Loading መጫኛ -->
      <div v-if="isLoading" class="flex flex-col items-center justify-center py-32 gap-4">
        <Loader2 class="animate-spin text-emerald-600" :size="40" />
        <p class="text-[10px] font-black text-slate-300 uppercase tracking-widest">Loading profile...</p>
      </div>

      <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        <!-- የግራ በኩል (Profile Card) -->
        <div class="lg:col-span-4 space-y-6">
          <div class="bg-white rounded-[50px] p-10 border border-slate-100 shadow-sm text-center relative overflow-hidden">
            <div class="absolute -top-10 -right-10 w-32 h-32 bg-emerald-50 rounded-full blur-2xl opacity-50"></div>
            
            <div class="relative inline-block mb-8">
              <div class="w-36 h-36 bg-emerald-50 rounded-[45px] flex items-center justify-center text-5xl font-black text-emerald-600 uppercase border-4 border-white shadow-xl">
                {{ profileForm.fullName?.charAt(0) }}
              </div>
              <button class="absolute -bottom-2 -right-2 p-4 bg-slate-900 text-white rounded-2xl hover:bg-emerald-600 transition-all shadow-lg">
                <Camera :size="20" />
              </button>
            </div>
            
            <h3 class="font-black text-slate-900 uppercase tracking-tight text-2xl mb-2">{{ profileForm.fullName }}</h3>
            <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[9px] font-black uppercase tracking-widest">
              <ShieldCheck :size="12" /> Verified Member
            </div>

            <div class="mt-10 pt-10 border-t border-slate-50 text-left">
               <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest mb-1">Account Status</p>
               <p class="text-xs font-bold text-emerald-600 uppercase">Active / Good Standing</p>
            </div>
          </div>
        </div>

        <!-- የቀኝ በኩል (The Form) -->
        <div class="lg:col-span-8">
          <div class="bg-white rounded-[50px] p-10 md:p-14 border border-slate-100 shadow-sm relative overflow-hidden">
            
            <!-- Success Notification -->
            <Transition name="slide">
              <div v-if="showSuccess" class="absolute top-0 left-0 right-0 bg-emerald-500 text-white p-4 text-center z-20 flex items-center justify-center gap-3">
                <CheckCircle2 :size="18" />
                <span class="text-xs font-black uppercase tracking-widest">Profile Saved Successfully!</span>
              </div>
            </Transition>

            <form @submit.prevent="handleUpdate" class="space-y-10">
              
              <!-- Full Name -->
              <div class="space-y-4">
                <label class="label-style">Your Full Name</label>
                <div class="relative">
                  <div class="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300">
                    <User :size="20" />
                  </div>
                  <input v-model="profileForm.fullName" type="text" class="input-style" placeholder="Dawit Akililu" required />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <!-- Email -->
                <div class="space-y-4">
                  <label class="label-style">Email Address</label>
                  <div class="relative">
                    <div class="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300">
                      <Mail :size="20" />
                    </div>
                    <input v-model="profileForm.email" type="email" class="input-style" placeholder="email@example.com" required />
                  </div>
                </div>

                <!-- Phone -->
                <div class="space-y-4">
                  <label class="label-style">Phone Number</label>
                  <div class="relative">
                    <div class="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300">
                      <Phone :size="20" />
                    </div>
                    <input v-model="profileForm.phone" type="tel" class="input-style" placeholder="+251 9..." required />
                  </div>
                </div>
              </div>

              <!-- Security Info Card -->
              <div class="p-8 bg-[#F8FAFC] rounded-[35px] border border-slate-100 flex items-start gap-5">
                 <div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-slate-400">
                   <Lock :size="22" />
                 </div>
                 <div class="flex-1">
                    <p class="text-sm font-black uppercase text-slate-800 mb-2 tracking-tighter">Password & Security</p>
                    <p class="text-[11px] text-slate-400 font-medium leading-relaxed">
                      To protect your account, password changes require multi-factor authentication. 
                      Visit our security portal to update your credentials.
                    </p>
                 </div>
              </div>

              <!-- Submit Button -->
              <button 
                type="submit" 
                :disabled="isUpdating"
                class="w-full bg-slate-900 text-white py-6 rounded-[25px] font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-4 hover:bg-emerald-600 transition-all shadow-xl active:scale-[0.98] disabled:opacity-50"
              >
                <Loader2 v-if="isUpdating" class="animate-spin" :size="20" />
                <Save v-else :size="20" />
                {{ isUpdating ? 'Updating...' : 'Save Profile Changes' }}
              </button>

            </form>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.label-style {
  @apply block text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 ml-2;
}

.input-style {
  @apply w-full bg-slate-50 border-2 border-transparent rounded-[25px] pl-16 pr-8 py-5 font-bold text-slate-700 outline-none focus:bg-white focus:border-emerald-500/20 transition-all shadow-inner;
}

/* Animations */
.slide-enter-active, .slide-leave-active { transition: all 0.5s ease; }
.slide-enter-from, .slide-leave-to { transform: translateY(-100%); }

.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>