<script setup>
import { Recycle, Layers, Factory, Sparkles, Target, Eye, CheckCircle2, ArrowUpRight } from '@lucide/vue';
import aboutHero from '~/assets/image1.jpg';
import sellerImg from '~/assets/seller/seller4.jpg';

const focusAreas = [
  { icon: Recycle, title: "Plastic Waste", detail: "Converting discarded plastic into raw synthetic fibers." },
  { icon: Layers, title: "Paper & Cardboard", detail: "Supplying packaging industries with sorted cardboard scrap." },
  { icon: Factory, title: "Scrap Metals", detail: "Aggregating metal for local steel mills." },
  { icon: Sparkles, title: "E-Waste & Glass", detailghghgjhghj: "Safely handling discarded electronics and glass." }
];
</script>

<template>
  <div class="w-full bg-[#fcfcfc] text-[#1a1a1a] font-sans overflow-x-hidden pt-20">
    <!-- Hero -->
    <section class="relative h-[70vh] flex items-center justify-center overflow-hidden">
      <img :src="aboutHero" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
      <div class="relative z-10 text-center text-white px-6">
        <h1 class="text-7xl md:text-8xl font-black uppercase tracking-tighter mb-6">
          REDEFINING <span class="text-emerald-500 italic">RECYCLING.</span>
        </h1>
        <p class="max-w-2xl mx-auto text-lg text-white/80">Ethiopia’s pioneer digital marketplace for waste trade.</p>
      </div>
    </section>

    <!-- Overview -->
    <section class="py-32 px-[5vw] grid lg:grid-cols-2 gap-20 items-center">
      <div class="space-y-8">
        <p class="text-emerald-600 font-black text-xs uppercase tracking-widest">— Overview</p>
        <h2 class="text-6xl font-black uppercase tracking-tighter leading-none">Turning Waste into <span class="text-emerald-600">Value.</span></h2>
        <p class="text-slate-600 text-lg">RecycleLink fixes the gap between waste collectors and recycling factories.</p>
      </div>
      <img :src="sellerImg" class="rounded-[50px] shadow-2xl h-[500px] object-cover" />
    </section>

    <!-- Focus Areas -->
    <section class="py-32 px-[5vw] bg-slate-50">
      <div class="grid md:grid-cols-4 gap-8">
        <div v-for="area in focusAreas" :key="area.title" class="p-8 bg-white rounded-[35px] border border-slate-100 shadow-sm">
          <component :is="area.icon" class="text-emerald-600 mb-6" :size="32" />
          <h3 class="font-black uppercase mb-3">{{ area.title }}</h3>
          <p class="text-xs text-slate-500">{{ area.detail }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
