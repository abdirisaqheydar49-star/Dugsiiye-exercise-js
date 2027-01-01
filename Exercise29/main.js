
// fetchData

async function getDAta(){

    const response = await fetch('info.json');

    const data = await  response.json()



     console.log(data)
}

getDAta()