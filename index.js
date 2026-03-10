let hour=new Date()
let s=13
let m=31
let q=`${s}:${m}`

let promise=new Promise((resolve, rejected)=>{
    if((q>`${8}:${30}`)||(q<`${12}:${30}`)){
       setTimeout(()=>(
        resolve ('8:30 dan 12:30 gacha dokon ochiq')
       ),2000) 
    }else if((q>`${12}:${30}`) || (q<`${13}:${30}`)){
        resolve ('abet vaqti 12:30 dan 13:30 gacha')
    }else if((q>`${13}:${30}`) || (q<`${21}:${0}`)){
        resolve('13:30 dan 21:00 gacha dokon ochiq')
    }else {
        rejected('21:00 dokon yopiq')
    }
})

promise
.then((data)=>data)
.then(data=>console.log(`kiring (${data})`)
)
.catch((err)=>{
    console.log(err);
})

