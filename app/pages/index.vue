<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

// Lucide Icons ለ Vue (ከ @lucide/vue መሆኑን አረጋግጥ)
import {
  ArrowRight, Recycle, Package, Star, Sparkles, 
  Play, ArrowUpRight, Leaf, Shield, Zap, Globe
} from '@lucide/vue';

// Assets Import (Nuxt ~/ አሊያስን በመጠቀም)
import rec1 from '~/assets/recycle/recycle1.jpg';
import rec2 from '~/assets/recycle/recycle2.jpg';
import rec3 from '~/assets/recycle/recycle3.jpg';
import rec4 from '~/assets/recycle/recycle4.jpg';
import rec5 from '~/assets/seller/seller4.jpg';
import buyer2 from '~/assets/buyer/buyers2.jpg';
import buyer3 from '~/assets/buyer/buyers3.jpg';
import buyer4 from '~/assets/buyer/buyers4.jpg';

// State Management
const currentHeroImg = ref(0);
const heroImages = [rec1, rec2, rec3, rec4, rec5];
let timer = null;

// Hero Slider Logic (React useEffect ምትክ)
onMounted(() => {
  timer = setInterval(() => {
    currentHeroImg.value = (currentHeroImg.value === heroImages.length - 1) ? 0 : currentHeroImg.value + 1;
  }, 6000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

// Data Arrays
const categories = [
  { name: "Plastic", count: "1.2k", icon: "🥤" },
  { name: "Metal", count: "850", icon: "🔧" },
  { name: "Paper", count: "2.1k", icon: "📄" },
  { name: "Glass", count: "400", icon: "🍾" },
  { name: "E-Waste", count: "150", icon: "💻" },
];

const recentListings = [
  { id: 1, title: "Clear PET Bottles", price: "2,500 ETB", img: rec1, author: "Green Waste Co." },
  { id: 2, title: "Industrial Cardboard", price: "3,200 ETB", img: rec2, author: "EcoPaper" },
  { id: 3, title: "Aluminum Scrap", price: "4,500 ETB", img: rec3, author: "MetalCycle" },
  { id: 4, title: "Mixed E-Waste", price: "1,800 ETB", img: rec4, author: "TechHub" },
];

const testimonials = [buyer2, buyer3, buyer4];

const coreFeatures = [
  { icon: Leaf, title: "Eco impact", text: "We help divert thousands of tons from landfills every year." },
  { icon: Shield, title: "Verified Trade", text: "Every user on our platform goes through a strict verification." },
  { icon: Zap, title: "Instant Pay", text: "Direct payments to your digital wallet upon successful trade." }
];
</script>

<template>
  <div class="min-h-screen bg-[#fcfcfc] text-[#1a1a1a] font-sans selection:bg-emerald-200 overflow-x-hidden">
    
    <!-- --- HERO SECTION --- -->
    <section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
      
      <!-- Background Image Slider -->
      <div class="absolute inset-0 z-0">
        <TransitionGroup name="hero-fade">
          <div 
            v-for="(img, index) in heroImages" 
            :key="index"
            v-show="currentHeroImg === index"
            class="absolute inset-0"
          >
            <img :src="img" class="w-full h-full object-cover zoom-anim" alt="Hero" />
            <div class="absolute inset-0 bg-black/55 backdrop-blur-[1px]" />
          </div>
        </TransitionGroup>
      </div>

      <div class="container mx-auto px-6 relative z-10 text-center text-white">
        <div class="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-[11px] font-black uppercase tracking-[0.3em] mb-10 shadow-2xl animate-fade-in">
          <Sparkles class="w-4 h-4 text-emerald-400" /> Shaping Ethiopia's Circular Economy
        </div>

        <h1 class="text-[13vw] md:text-[9vw] leading-[0.8] font-black uppercase tracking-tighter mb-8 animate-slide-up">
          Waste to <br /> <span class="text-emerald-400 italic">Wealth</span>
        </h1>

        <p class="max-w-2xl mx-auto text-lg md:text-xl text-white/90 font-medium mb-12 leading-relaxed animate-slide-up-delayed">
          Connect with Ethiopia's largest digital marketplace for sustainable waste trade. 
          Join thousands of verified collectors and industrial buyers.
        </p>

        <div class="flex flex-wrap justify-center gap-6 animate-slide-up-more">
          <NuxtLink to="/marketplace" class="group relative px-10 py-5 bg-emerald-600 text-white rounded-full font-black uppercase tracking-widest text-xs overflow-hidden shadow-xl active:scale-95 transition-transform">
            <span class="relative z-10 flex items-center gap-2">Explore Market <ArrowRight class="w-4 h-4" /></span>
            <div class="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 opacity-20" />
          </NuxtLink>
          <button class="flex items-center gap-4 font-black uppercase tracking-widest text-xs group text-white">
            <div class="w-14 h-14 rounded-full border-2 border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-emerald-600 transition-all">
              <Play class="w-5 h-5 fill-current" />
            </div>
            Watch Process
          </button>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hidden md:block bounce-loop">
        <div class="w-[1px] h-16 bg-gradient-to-t from-white to-transparent mx-auto" />
      </div>
    </section>

    <!-- --- STATS TICKER --- -->
    <section class="py-14 border-y border-slate-100 bg-white overflow-hidden shadow-sm">
      <div class="flex whitespace-nowrap gap-20 animate-infinite-scroll">
        <div v-for="n in 2" :key="n" class="flex gap-20">
          <div v-for="(cat, i) in categories" :key="i" class="flex items-center gap-6 group cursor-pointer">
            <span class="text-4xl filter grayscale group-hover:grayscale-0 transition-all">{{cat.icon}}</span>
            <span class="text-5xl font-black uppercase tracking-tighter text-slate-200 group-hover:text-emerald-600 transition-colors">{{cat.name}}</span>
            <span class="text-emerald-500 font-mono text-sm px-3 py-1 bg-emerald-50 rounded-full">{{cat.count}}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- --- CORE FEATURES --- -->
    <section class="py-32 bg-white">
      <div class="container mx-auto px-6">
        <div class="grid lg:grid-cols-3 gap-16">
          <div v-for="(f, i) in coreFeatures" :key="i" class="group opacity-0 animate-on-scroll">
            <div class="w-16 h-16 bg-slate-50 rounded-[20px] flex items-center justify-center mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500">
              <component :is="f.icon" :size="30" />
            </div>
            <h3 class="text-2xl font-black uppercase tracking-tight mb-4">{{f.title}}</h3>
            <p class="text-slate-500 leading-relaxed font-medium">{{f.text}}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- --- RECENT LISTINGS --- -->
    <section class="py-32 bg-[#f8f8f8]">
      <div class="container mx-auto px-6">
        <div class="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div class="max-w-2xl">
            <p class="uppercase tracking-[0.3em] text-[11px] font-black text-emerald-600 mb-6">— The Marketplace</p>
            <h2 class="text-6xl md:text-7xl font-black uppercase tracking-tighter leading-none">Fresh Supply <br /> On Market.</h2>
          </div>
          <NuxtLink to="/marketplace" class="px-10 py-5 border-2 border-slate-200 rounded-full font-black uppercase tracking-widest text-[11px] hover:bg-black hover:text-white hover:border-black transition-all flex items-center gap-3">
            Explore All <ArrowUpRight class="w-5 h-5" />
          </NuxtLink>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(item, idx) in recentListings" :key="item.id" class="group cursor-pointer bg-white p-4 rounded-[40px] border border-slate-100 hover:shadow-2xl transition-all duration-500 opacity-0 animate-on-scroll">
            <div class="relative aspect-[1/1] rounded-[30px] overflow-hidden bg-slate-200 mb-8">
              <img :src="item.img" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" :alt="item.title" />
              <div class="absolute bottom-4 left-4 right-4 px-4 py-3 bg-white/90 backdrop-blur-md rounded-2xl text-[12px] font-black uppercase tracking-widest text-emerald-600 shadow-lg text-center translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
                {{item.price}}
              </div>
            </div>
            <div class="px-2 pb-2">
              <h3 class="text-xl font-black tracking-tight mb-2 uppercase">{{item.title}}</h3>
              <div class="flex items-center gap-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                Source: <span class="text-black border-b border-black/20 pb-0.5">{{item.author}}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- --- TESTIMONIALS --- -->
    <section class="py-32 bg-white">
      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto text-center mb-24">
             <h2 class="text-6xl font-black uppercase tracking-tighter mb-8 leading-none">What Our <br /> <span class="text-emerald-600 underline decoration-4 underline-offset-8">Partners</span> Say.</h2>
        </div>
        <div class="grid md:grid-cols-3 gap-10">
          <div v-for="(avatar, idx) in testimonials" :key="idx" class="p-12 rounded-[50px] bg-[#fcfcfc] border border-slate-100 shadow-sm relative overflow-hidden hover:-translate-y-2 transition-transform">
            <div class="flex items-center gap-5 mb-10">
              <img :src="avatar" class="w-20 h-20 rounded-3xl object-cover shadow-xl grayscale hover:grayscale-0 transition-all duration-500" alt="Partner" />
              <div>
                <h4 class="font-black text-xs uppercase tracking-widest mb-1">Partner Case #{{idx + 1}}</h4>
                <p class="text-emerald-600 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-emerald-50 rounded-full inline-block">Verified User</p>
              </div>
            </div>
            <p class="text-2xl font-bold leading-snug italic text-slate-800 tracking-tight">
              "RecycleLink has transformed our supply chain. We now source high-quality raw materials with 100% transparency."
            </p>
            <Star class="absolute top-10 right-10 text-emerald-100" :size="40" />
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
/* Hero Fade Transition */
.hero-fade-enter-active, .hero-fade-leave-active {
  transition: opacity 1.5s ease-in-out;
}
.hero-fade-enter-from, .hero-fade-leave-to {
  opacity: 0;
}

/* Zoom Effect */
.zoom-anim {
  animation: zoom 12s infinite alternate ease-in-out;
}
@keyframes zoom {
  from { transform: scale(1); }
  to { transform: scale(1.15); }
}

/* Infinite Scroll */
@keyframes infinite-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.animate-infinite-scroll {
  animation: infinite-scroll 45s linear infinite;
}

/* Entrance Animations */
@keyframes slideUp {
  from { opacity: 0; transform: translateY(50px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in { animation: slideUp 0.8s ease-out forwards; }
.animate-slide-up { animation: slideUp 1s ease-out 0.2s forwards; opacity: 0; }
.animate-slide-up-delayed { animation: slideUp 1s ease-out 0.4s forwards; opacity: 0; }
.animate-slide-up-more { animation: slideUp 1s ease-out 0.6s forwards; opacity: 0; }

.bounce-loop {
  animation: bounce 2s infinite;
}
@keyframes bounce {
  0%, 100% { transform: translateY(0) translateX(-50%); }
  50% { transform: translateY(10px) translateX(-50%); }
}

/* Simple Scroll Reveal Mockup */
.animate-on-scroll {
  animation: slideUp 1s ease-out forwards;
}
</style>