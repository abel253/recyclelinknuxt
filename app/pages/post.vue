<script setup>
// ፎርም ዳታ
const form = ref({
  title: '',
  category: 'Plastic',
  weight: '',
  price: '',
  location: '',
  description: ''
})

const isPosting = ref(false)
const imagePreview = ref(null)

// ምስል ሲመረጥ ለማሳየት
const handleImage = (e) => {
  const file = e.target.files[0]
  if (file) {
    imagePreview.value = URL.createObjectURL(file)
  }
}

// መረጃውን ለመላክ
const submitListing = async () => {
  const storedUserId = localStorage.getItem('userId')
  
  if (!storedUserId) {
    alert("መጀመሪያ Login ማድረግ አለብህ!")
    return navigateTo('/login')
  }

  isPosting.value = true
  try {
    await $fetch('/api/listings', {
      method: 'POST',
      body: { 
        ...form.value, 
        userId: storedUserId // userId አብሮ ይላካል
      }
    })
    
    alert("በተሳካ ሁኔታ ተመዝግቧል!")
    navigateTo('/dashboard') // ከተመዘገበ በኋላ ወደ ዳሽቦርድ ይሄዳል
  } catch (err) {
    alert("መመዝገብ አልተቻለም! " + err.statusMessage)
  } finally {
    isPosting.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#f8fafc] p-6 md:p-12">
    <div class="max-w-3xl mx-auto bg-white rounded-[40px] p-8 md:p-12 shadow-sm border border-slate-100">
      
      <div class="flex items-center gap-4 mb-10">
        <div class="bg-emerald-600 p-3 rounded-2xl text-white shadow-lg shadow-emerald-100">
          <Icon name="uil:plus" size="24" />
        </div>
        <h1 class="text-4xl font-black tracking-tighter uppercase text-slate-900">Post New Material</h1>
      </div>

      <form @submit.prevent="submitListing" class="space-y-6">
        <!-- Title -->
        <div class="space-y-2">
          <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Material Name</label>
          <input v-model="form.title" placeholder="e.g. Mixed Plastic Bottles" class="input-field" required />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Category -->
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Category</label>
            <select v-model="form.category" class="input-field cursor-pointer">
              <option>Plastic</option>
              <option>Metal</option>
              <option>Paper</option>
              <option>Glass</option>
            </select>
          </div>

          <!-- Weight -->
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Weight</label>
            <input v-model="form.weight" placeholder="e.g. 50kg" class="input-field" required />
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Price -->
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Price (ETB)</label>
            <input v-model="form.price" type="number" placeholder="0.00" class="input-field" required />
          </div>

          <!-- Location -->
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Pick-up Location</label>
            <input v-model="form.location" placeholder="e.g. Addis Ababa, Bole" class="input-field" required />
          </div>
        </div>

        <!-- Description -->
        <div class="space-y-2">
          <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Description</label>
          <textarea v-model="form.description" placeholder="Tell buyers more about the material..." class="input-field h-32 resize-none"></textarea>
        </div>

        <!-- Image Upload -->
        <div class="p-8 border-2 border-dashed border-slate-100 rounded-[30px] bg-slate-50/50 flex flex-col items-center gap-4">
          <input type="file" @change="handleImage" class="hidden" id="file-upload" accept="image/*" />
          <label for="file-upload" class="cursor-pointer flex flex-col items-center gap-2">
            <div class="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 shadow-sm border border-slate-100">
              <Icon name="uil:image-upload" size="32" />
            </div>
            <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">Click to upload image</span>
          </label>
          <img v-if="imagePreview" :src="imagePreview" class="w-48 h-48 object-cover rounded-3xl border-4 border-white shadow-xl mt-2" />
        </div>

        <!-- Submit Button -->
        <button 
          :disabled="isPosting"
          class="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6 rounded-[30px] font-black uppercase tracking-widest text-lg shadow-xl shadow-emerald-100 transition-all active:scale-95 disabled:opacity-50"
        >
          {{ isPosting ? 'Processing...' : 'Post Listing Now' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.input-field {
  width: 100%;
  padding: 18px 24px;
  background: #f8fafc;
  border: 2px solid transparent;
  border-radius: 24px;
  font-size: 14px;
  font-weight: 700;
  color: #1e293b;
  outline: none;
  transition: all 0.3s;
}

.input-field:focus {
  background: white;
  border-color: #10b981;
  box-shadow: 0 10px 25px -5px rgba(16, 185, 129, 0.1);
}

.input-field::placeholder {
  color: #cbd5e1;
  font-weight: 500;
}
</style>