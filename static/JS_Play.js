const tBody = document.querySelector("tBody")
const searchInput = document.querySelector("#seach")

let allUers

async function getUser(){

     const users = await fetch("test.py")
     const { results } = await users.json()
     allUers = croissant(results)
     createListItems(allUers)
}

getUser()

function croissant(data){

     data.sort((a,b) => {

          if(a.name.first.toLowerCase() < b.name.first.toLowerCase()){

               return -1 
          }
          if(a.name.last.toLowerCase() > b.name.last.toLowerCase()){

               return 1
          }
          return 0
     })

     return data
}

function createListItems(data){

     let html = ''
     data.forEach(element => {
          html += ` 
             <tr>
                 <td><img src="${element.picture.medium}"></td>
                 <td>${element.name.first}</td>
                 <td>${element.name.last}</td>
                 <td>${element.Nom}</td>
                 <td>${element.location.city}</td>
                 <td>${element.location.country}</td>
             </tr>
          `
     });
     tBody.innerHTML = html
}


searchInput.addEventListener("input",(e)=>{

    const  curentValue = e.target.value
    tBody.innerHTML = ''
    const dataFilter =  allUers.filter( element => element.name.first.toLowerCase().includes(curentValue.toLowerCase()) || 
    element.name.last.toLowerCase().includes(curentValue.toLowerCase()) )
    createListItems(dataFilter)
    
})