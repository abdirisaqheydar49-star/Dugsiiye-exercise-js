// Assignments Promise

function getfetchData(){

    return new Promise((resolve,reject)=>{

        const success = true;
        

        setTimeout(()=>{

            if(success){

                resolve({name:"abdirizak",id:17445});
            } else{

                reject("you request is rejected")
            }

        },2000)
    })
}

getfetchData().then((data)=>{

    console.log(data)
})

.catch((error)=>{

    console.log("sorry we can't reach this requested",error)
})