let input = document.querySelector('.input-city')
let searchBtn = document.querySelector('#search-icon')
const apiKey = '8dd10c183dd2dd6f023cfe86911dd030';
const cityName = document.querySelector('.cityName')
const humidityParcentage = document.querySelector('.humidityParcentage')
const windSpeed = document.querySelector('.wind-speed')
const currentTemp = document.querySelector('.current-temp')
const condition = document.querySelector('.condition')
const foundSection = document.querySelector('.found')
const notFouondSection = document.querySelector('.not-found-section')
const searchCitySection = document.querySelector('.search-city-img')
const currentSummaryImg = document.querySelector('.current-weather-img')
const forecastWeather = document.querySelector('.forecast-weather')
const toggleBtn = document.querySelector('#toggle')
const todayDate = document.querySelector('.todayDate')
const today = document.querySelector('.today')

searchBtn.addEventListener('click',()=>{
    if(input.value.trim() != ''){
        getWeatherData(input.value)
        input.value=''
    }
})

input.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter' && input.value.trim() != ''){
        getWeatherData(input.value.trim())
        input.value = ''
    }
})




async function getDataFetch(endPoint , city){
    const apiUrl =  `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`
    const response = await fetch(apiUrl)
    return response.json()
}


    


async function getWeatherData(city){
  const weatherData = await getDataFetch('weather' , city)
  console.log(weatherData)
  if(weatherData.cod !== 200){
    showDisplay(notFouondSection)
  forecastWeather.innerHTML = ''
    // value none

  cityName.innerText = ''
   humidityParcentage.innerText = ''
   windSpeed.innerText = 'M/s'
   condition.innerText = ''
   currentTemp.innerText = ''


    // 
    setTimeout(()=>{
        showDisplay(searchCitySection)
    },2000)
    return;
  }
  showDisplay(foundSection)
 
  const {
    name: country,
    main: {temp , humidity},
    wind: {speed, deg},
    weather: [{id , main}],
   } = weatherData;

   currentSummaryImg.src = `./weather/${getFetchImg(id)}`
  //  console.log(id)

   cityName.innerText = country;
   humidityParcentage.innerText = humidity + '%'
   windSpeed.innerText = speed + ' M/s'
   condition.innerText = main;
   currentTemp.innerText = Math.round(temp) + '℃';
   await getForeCastData(city)
}   

//  const headerDate = new Date()


async function getForeCastData(city) {
   const forecastData = await getDataFetch('forecast', city)
  console.log(forecastData)
  let timetake = '12:00:00'
  let todayData = new Date().toISOString().split('T')[0] 
  forecastWeather.innerHTML = ''
  forecastData.list.forEach((forecastListData)=>{
    if(forecastListData.dt_txt.includes(timetake) && 
    !forecastListData.dt_txt.includes(todayData)){
      updateItem(forecastListData)
    }
  })
  
}

function updateItem(dataforecast){
  console.log(dataforecast)
  const {
    dt_txt: date,
    weather: [{id}],
    main: {temp}
  } = dataforecast
  console.log(temp)
  const dateTaken = new Date(date)
  const dateOption = {
      day : 'numeric',
      month: 'short'
     }

  const foreCastDate = dateTaken.toLocaleDateString('en-us' , dateOption)
  const updateforeCastItem = `
               <div class="next-weather">
                  <p class="day">${foreCastDate}</p>
                  <img src="./weather/${getFetchImg(id)}" alt="">
                  <p class="temp">${Math.round(temp)}℃</p>
                </div>
  `

  forecastWeather.insertAdjacentHTML('beforeend', updateforeCastItem)


 const currentDayMonth = new Date().toDateString().split('').join('')
 todayDate.innerText = currentDayMonth
}


 function getFetchImg(id) {
 if( id <= 232) return 'thunderstorm.svg';
 if( id <= 331) return 'drizzle.svg';
 if( id <= 531) return 'rain.svg';
 if( id <= 622) return 'snow.svg';
 if( id <= 781) return 'atmosphere.svg'
 if( id <= 800) return 'clear.svg'
  else return 'clouds.svg'
 }

function showDisplay(section){
    [foundSection, notFouondSection , searchCitySection]
    .forEach((section)=>section.style.display = 'none')
    section.style.display= 'grid'
}



// toggle
let container = document.querySelector('.container')
let mode = 'dark'

toggleBtn.addEventListener('click', ()=>{
   if(mode === 'dark'){
    mode = 'light'
    container.classList.add('toggle-light')
   }else{
    mode = 'dark'
    container.classList.remove('toggle-light')
   }
})


// testing


