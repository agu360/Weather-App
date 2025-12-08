console.log('funciona')


// LLAMADO A LA API
fetch('./apiweather.json')
  .then(response => response.json())
  .then(data => {
    console.log('📄 Datos obtenidos:')
    const temp = data.current.temp_c
    const condition = data.current.condition.text
    const city = data.location.name
    const date = data.location.localtime
    const icon = data.current.condition.icon
    mainComponent(temp,condition,city,date,icon)
    
    console.log('Tiempo:', data.current.condition.text)
  }
)
  .catch(error => console.error('Error:', error))


  // CREACION DE COMPONENTES 

 /* function renderCity (city){
    const contenedor = document.getElementById('test')
    console.log('es un div')
    
    contenedor.innerHTML = `<h6>${city}</h6>`


} */

// MAIN COMPONENT 

 function mainComponent (temp,condition,city,date,icon){
    const contenedor = document.getElementById('principalParent')
    console.log('es un div dos')
    
    contenedor.innerHTML = ` <div class="divOne">
            <h3>${temp}°C</h3>
            <p class="condition">${condition}</p>
            <p class="city">${city}</p>
            <span class="date">${date}</span>
            <img src="${icon}" alt="">
        </div>`


}