<script setup>

import { ref, onMounted } from "vue"


const userId = 1 // temporary login user


const conversations = ref([])

const selectedUser = ref(null)


const messages = ref([])


const newMessage = ref("")


const loading = ref(false)



// Load inbox

const loadInbox = async()=>{

try{

const data = await $fetch(
`/api/messages/inbox?userId=${userId}`
)


conversations.value=data


}catch(error){

console.log(error)

}

}



// Open chat

const openChat = async(user)=>{


selectedUser.value=user


const data = await $fetch(
`/api/messages/conversation?userId=${userId}&receiverId=${user.id}`
)


messages.value=data


}




// Send message

const sendMessage = async()=>{


if(!newMessage.value || !selectedUser.value)
return


loading.value=true


await $fetch('/api/messages/send',{

method:"POST",

body:{

senderId:userId,

receiverId:selectedUser.value.id,

content:newMessage.value

}

})


messages.value.push({

content:newMessage.value,

senderId:userId

})


newMessage.value=""


loading.value=false


}




onMounted(()=>{

loadInbox()

})


</script>



<template>

<div class="min-h-screen bg-slate-100 p-10">


<div class="max-w-6xl mx-auto 
bg-white rounded-3xl shadow
overflow-hidden flex h-[700px]">



<!-- Conversations -->

<div class="w-1/3 border-r">


<div class="p-6 font-black text-xl">

Messages

</div>


<div
v-for="msg in conversations"
:key="msg.id"
@click="openChat(msg.sender)"
class="p-5 hover:bg-emerald-50 cursor-pointer border-t"
>


<div class="font-bold">

{{msg.sender.fullName}}

</div>


<p class="text-sm text-gray-500">

{{msg.content}}

</p>


</div>


</div>





<!-- Chat -->

<div class="flex-1 flex flex-col">



<div
v-if="selectedUser"
class="p-6 border-b font-black text-xl"
>

Chat with {{selectedUser.fullName}}

</div>



<div
v-else
class="p-6 border-b font-black"
>

Select conversation

</div>






<div class="flex-1 p-6 space-y-4 overflow-y-auto">



<div
v-for="(m,index) in messages"
:key="index"
:class="[
'p-4 rounded-2xl max-w-xs',
m.senderId===userId
?'bg-emerald-600 text-white ml-auto'
:'bg-gray-200'
]"
>

{{m.content}}


</div>


</div>





<div class="p-5 border-t flex gap-3">


<input

v-model="newMessage"

placeholder="Type message..."

class="flex-1 p-4 rounded-xl bg-slate-100"

/>



<button

@click="sendMessage"

class="px-6 bg-emerald-600 text-white rounded-xl"

>

Send

</button>


</div>




</div>



</div>

</div>


</template>