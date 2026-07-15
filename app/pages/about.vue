<script setup>
import * as Icons from 'lucide-vue-next'

const { data: company, pending } = await useFetch('/api/company')

const getIcon = (name) => Icons[name] || Icons.CheckCircle

// የፕሮፌሽናል ድርጅት Default (Fallback) ዳታ
const fallback = {
  name: "RecycleLink Ethiopia",
  heroTitle: "Transforming Waste Into National Wealth.",
  description: "RecycleLink is Ethiopia's leading digital infrastructure connecting waste collectors with industrial buyers for a sustainable, zero-waste future. We believe in creating economic value from what is discarded.",
  mission: "To revolutionize the waste management ecosystem by providing a seamless, transparent, and efficient digital marketplace that empowers collectors and industries.",
  vision: "To become Africa's premier circular economy platform, where zero waste to landfill is a reality and sustainable wealth is created for all communities.",
  heroImage: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070&auto=format&fit=crop",
  stats: [
    { number: '12,000+', label: 'Tons Recycled', icon: 'Leaf' },
    { number: '450+', label: 'Active Partners', icon: 'Users' },
    { number: '25k+', label: 'Verified Deals', icon: 'ShieldCheck' }
  ],
  coreValues: [
    { title: 'Transparency', description: 'Clear and honest transactions at every step.', icon: 'Eye' },
    { title: 'Innovation', description: 'Using tech to solve traditional problems.', icon: 'Lightbulb' },
    { title: 'Sustainability', description: 'Committed to a greener tomorrow.', icon: 'Sprout' }
  ],
  features: [
    { title: 'Digital Market', icon: 'BarChart3', description: 'Connecting collectors and industries directly.' },
    { title: 'Smart Logistics', icon: 'Truck', description: 'Professional transport management for materials.' },
    { title: 'Verified Quality', icon: 'CheckSquare', description: 'Ensuring all materials meet industrial standards.' }
  ]
}
</script>

<template>
  <div class="min-h-screen bg-white font-sans overflow-x-hidden">
    
    <!-- 1. HERO SECTION -->
    <section class="relative pt-44 pb-40 bg-blue-950 flex items-center justify-center min-h-[80vh]">
      <div class="absolute inset-0 z-0">
        <img :src="company?.heroImage || fallback.heroImage" class="w-full h-full object-cover opacity-30 mix-blend-overlay" />
        <div class="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/80 to-transparent"></div>
      </div>

      <div class="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <p class="text-emerald-400 font-bold uppercase tracking-[0.3em] text-xs mb-6">Welcome to {{ company?.name || fallback.name }}</p>
        <h1 class="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-8">
          {{ company?.heroTitle || fallback.heroTitle }}
        </h1>
        <p class="text-blue-100 text-lg md:text-xl font-medium max-w-3xl mx-auto leading-relaxed">
          {{ company?.description || fallback.description }}
        </p>
      </div>
    </section>

    <!-- 2. MISSION & VISION SECTION -->
    <section class="py-24 bg-slate-50 relative z-20 -mt-20">
      <div class="max-w-[1440px] mx-auto px-6 md:px-16">
        <div class="grid md:grid-cols-2 gap-8">
          <!-- Mission Card -->
          <div class="bg-white p-12 rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100">
            <div class="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8">
              <component :is="getIcon('Target')" :size="32" />
            </div>
            <h2 class="text-3xl font-black text-blue-950 uppercase tracking-tighter mb-4">Our Mission</h2>
            <p class="text-slate-600 leading-relaxed font-medium text-lg">
              {{ company?.mission || fallback.mission }}
            </p>
          </div>
          <!-- Vision Card -->
          <div class="bg-blue-950 p-12 rounded-[40px] shadow-xl shadow-blue-900/20 text-white">
            <div class="w-16 h-16 bg-blue-900/50 text-emerald-400 rounded-2xl flex items-center justify-center mb-8">
              <component :is="getIcon('Eye')" :size="32" />
            </div>
            <h2 class="text-3xl font-black text-white uppercase tracking-tighter mb-4">Our Vision</h2>
            <p class="text-blue-100/80 leading-relaxed font-medium text-lg">
              {{ company?.vision || fallback.vision }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. STATS SECTION -->
    <section class="py-20 border-y border-slate-100 bg-white">
      <div class="max-w-[1440px] mx-auto px-6 md:px-16">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-12 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          <div v-for="(stat, index) in (company?.stats || fallback.stats)" :key="index" 
               class="flex flex-col items-center text-center pt-8 sm:pt-0">
            <div class="text-emerald-500 mb-4 bg-emerald-50 p-4 rounded-full">
              <component :is="getIcon(stat.icon)" :size="32" />
            </div>
            <p class="text-5xl font-black text-blue-950 uppercase tracking-tighter mb-2">{{ stat.number }}</p>
            <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. CORE VALUES SECTION -->
    <section class="py-32 bg-slate-50">
      <div class="max-w-[1440px] mx-auto px-6 md:px-16">
        <div class="text-center mb-20">
          <h2 class="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-600 mb-4">Our DNA</h2>
          <h3 class="text-4xl md:text-5xl font-black text-blue-950 uppercase tracking-tighter">Core Values</h3>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div v-for="(value, index) in (company?.coreValues || fallback.coreValues)" :key="index" 
               class="text-center p-8">
            <div class="w-20 h-20 mx-auto bg-white shadow-sm border border-slate-100 rounded-full flex items-center justify-center text-blue-950 mb-6">
              <component :is="getIcon(value.icon)" :size="32" />
            </div>
            <h4 class="text-xl font-black uppercase tracking-tight text-blue-950 mb-3">{{ value.title }}</h4>
            <p class="text-slate-500 font-medium leading-relaxed">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. SERVICES / FEATURES -->
    <section class="py-32 bg-white px-6 md:px-16">
      <div class="max-w-[1440px] mx-auto">
        <div class="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <div class="max-w-2xl">
            <h2 class="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-600 mb-4">What We Do</h2>
            <h3 class="text-4xl md:text-6xl font-black text-blue-950 uppercase tracking-tighter">Our Services</h3>
          </div>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="(feature, index) in (company?.features || fallback.features)" :key="index" 
               class="group p-10 bg-slate-50 rounded-[40px] hover:bg-blue-950 transition-colors duration-500">
            <div class="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-emerald-600 mb-8 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <component :is="getIcon(feature.icon)" :size="28" />
            </div>
            <h4 class="text-xl font-black uppercase tracking-tight text-blue-950 group-hover:text-white mb-4 transition-colors">{{ feature.title }}</h4>
            <p class="text-slate-500 group-hover:text-blue-200 font-medium leading-relaxed transition-colors">
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. CALL TO ACTION -->
    <section class="pb-32 px-6">
       <div class="max-w-5xl mx-auto rounded-[60px] p-12 md:p-24 text-center relative overflow-hidden bg-emerald-600 text-white">
          <div class="relative z-10">
             <h2 class="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8">
                Ready to make an impact?
             </h2>
             <p class="text-emerald-100 text-lg mb-10 max-w-2xl mx-auto">Join thousands of partners already using {{ company?.name || fallback.name }} to transform the circular economy.</p>
             <NuxtLink to="/register" class="inline-block bg-blue-950 text-white px-12 py-6 rounded-full font-black uppercase text-xs tracking-widest hover:bg-white hover:text-blue-950 transition-all shadow-2xl">
                Partner With Us
             </NuxtLink>
          </div>
       </div>
    </section>

  </div>
</template>
