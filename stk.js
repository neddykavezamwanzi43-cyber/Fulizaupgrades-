export default async function handler(req,res){

const {phone,amount} = req.body

const response = await fetch("https://backend.payhero.co.ke/api/v2/payments",{

method:"POST",

headers:{
"Authorization":"Bearer " + process.env.PAYHERO_API_KEY,
"Content-Type":"application/json"
},

body:JSON.stringify({
phone_number:phone,
amount:amount,
channel_id:process.env.CHANNEL_ID
})

})

const data = await response.json()

res.status(200).json(data)

}