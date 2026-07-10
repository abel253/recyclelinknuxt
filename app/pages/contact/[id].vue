<script setup>


const route = useRoute();

const id = route.params.id;


const seller = ref(null);


onMounted(async()=>{

const data = await $fetch(`/api/listings/${id}`);

seller.value=data;


});

const message = ref('')


const sendMessage = async()=>{


await $fetch('/api/messages',{

method:'POST',

body:{


senderId:localStorage.getItem('userId'),

receiverId:seller.value.userId,

listingId:id,

text:message.value


}


})


alert("Message Sent")


}
</script>



<template>

<div class="min-h-screen bg-slate-50 p-10">


<div class="max-w-xl mx-auto bg-white rounded-3xl p-8">


<h1 class="text-3xl font-black">

Contact Seller

</h1>


<div v-if="seller">


<h2 class="mt-5 font-bold">

{{seller.title}}

</h2>


<p class="text-slate-400">

{{seller.location}}

</p>

<textarea

v-model="message"

placeholder="Write message..."

class="w-full mt-5 p-4 rounded-xl bg-slate-100"

/>
<button

@click="sendMessage"

class="bg-emerald-600 text-white px-8 py-4 rounded-xl"

>

Send Message

</button>


</div>


</div>


</div>

</template>