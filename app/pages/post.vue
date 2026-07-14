<script setup>
import { ref } from 'vue';
import { Plus, Upload, Loader2, AlertCircle } from 'lucide-vue-next';

const customCategory = ref('');
const imagePreview = ref(null);
const imageBase64 = ref(""); 
const isPosting = ref(false);
const errors = ref({});

const form = ref({
  title: '', category: 'Plastic', weight: '', price: '', location: '', description: ''
});

// ምስሉን ወደ Base64 መቀየር
const handleImage = (e) => {
  const file = e.target.files[0];
  if (file) {
    if (file.size > 2 * 1024 * 1024) { 
      alert("ምስሉ በጣም ትልቅ ነው (ከ 2MB በታች ይሁን)");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      imagePreview.value = event.target.result;
      imageBase64.value = event.target.result;
    };
    reader.readAsDataURL(file);
  }
};

const validateForm = () => {
  const newErrors = {};
  if (!form.value.title.trim()) newErrors.title = "ስም ያስፈልጋል";
  if (!form.value.price) newErrors.price = "ዋጋ ያስፈልጋል";
  if (!form.value.location.trim()) newErrors.location = "ቦታ ያስፈልጋል";
  if (!imageBase64.value) newErrors.image = "ምስል የግድ ያስፈልጋል!";
  
  errors.value = newErrors;
  return Object.keys(newErrors).length === 0;
};

const submitListing = async () => {
  if (!validateForm()) return;

  const storedUserId = localStorage.getItem('userId');
  if (!storedUserId) return navigateTo('/login');

  isPosting.value = true;
  const finalCategory = form.value.category === 'Other' ? customCategory.value : form.value.category;

  try {
    await $fetch('/api/listings/create', {
      method: 'POST',
      body: { 
        ...form.value, 
        category: finalCategory,
        imageUrl: imageBase64.value, 
        userId: storedUserId 
      }
    });
    alert("በተሳካ ሁኔታ ተመዝግቧል!");
    navigateTo('/marketplace'); 
  } catch (err) {
    alert("ስህተት ተከስቷል! ዳታቤዝህ LongText መቀበሉን አረጋግጥ።");
  } finally {
    isPosting.value = false;
  }
};
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] pt-32 pb-20 px-[5vw]">
    <div class="max-w-4xl mx-auto bg-white rounded-[50px] p-10 md:p-16 border border-slate-100 shadow-sm">
      
      <div class="flex items-center gap-4 mb-12">
        <div class="bg-emerald-600 p-3 rounded-2xl text-white shadow-lg"><Plus :size="28" /></div>
        <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900">Post Material</h1>
      </div>

      <form @submit.prevent="submitListing" class="space-y-8">
        <!-- Image Upload Area -->
        <div class="relative group">
          <input type="file" @change="handleImage" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20" accept="image/*" />
          <div :class="['border-2 border-dashed rounded-[35px] p-10 text-center transition-all', errors.image ? 'border-red-400 bg-red-50/20' : 'border-slate-100 bg-slate-50/50']">
            <div v-if="!imagePreview">
              <Upload :class="errors.image ? 'text-red-400' : 'text-slate-300'" class="mb-4 mx-auto" :size="32" />
              <p class="text-[10px] font-black uppercase text-slate-400">Upload Image (Required)</p>
            </div>
            <img v-else :src="imagePreview" class="h-48 mx-auto rounded-2xl object-cover shadow-xl" />
          </div>
          <p v-if="errors.image" class="text-[9px] text-red-500 font-black mt-2 text-center uppercase">{{ errors.image }}</p>
        </div>

        <!-- Inputs -->
        <div class="space-y-6">
          <input v-model="form.title" type="text" placeholder="Material Name" class="input-field" />
          <div class="grid grid-cols-2 gap-4">
            <select v-model="form.category" class="input-field"><option v-for="c in ['Plastic','Metal','Paper','Glass','Other']" :value="c">{{c}}</option></select>
            <input v-if="form.category === 'Other'" v-model="customCategory" placeholder="Specify Category" class="input-field border-emerald-200" />
          </div>
          <div class="grid grid-cols-3 gap-4">
            <input v-model="form.weight" placeholder="Weight (e.g. 50kg)" class="input-field" />
            <input v-model="form.price" type="number" placeholder="Price (ETB)" class="input-field" />
            <input v-model="form.location" placeholder="Location" class="input-field" />
          </div>
          <textarea v-model="form.description" rows="3" placeholder="Description" class="input-field py-5 resize-none"></textarea>
        </div>

        <button type="submit" :disabled="isPosting" class="w-full bg-slate-900 text-white py-6 rounded-[25px] font-black uppercase text-xs hover:bg-emerald-600 transition-all shadow-xl flex items-center justify-center gap-3">
          <Loader2 v-if="isPosting" class="animate-spin" :size="18" />
          {{ isPosting ? 'Publishing...' : 'List Material Now' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.input-field { @apply w-full bg-slate-50 border-none rounded-[25px] px-8 py-5 font-bold text-sm outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all shadow-inner; }
</style>