async function getDataUsers(){

    try{

        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if(!response.ok){

            throw new Error(`http error! ${response.status}`)
        }
        else{

            const data = await response.json()
            console.log(data)
        }
    }catch(error){

        console.log(error,"your request status is ")
    }
}

getDataUsers()