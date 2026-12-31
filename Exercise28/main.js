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


async function displayfechData(){

    try{

        const student = await getfetchData()

        console.log(student);
    }

    catch(error){

        console.log("sorry!",error);
    }
}

displayfechData()