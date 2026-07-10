import cloudinary from "../utils/cloudinary"


export default defineEventHandler(async(event)=>{


const body = await readBody(event)



const upload = await cloudinary.uploader.upload(

body.image,

{

folder:"recyclelink"

}

)



return {

url:upload.secure_url

}


})