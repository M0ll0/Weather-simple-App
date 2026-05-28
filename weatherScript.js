const url = "https://api.weatherapi.com/v1/current.json?key=API_KEY&q=CITY_NAME&aqi=AQI_TRUE&lang=LANG_CODE"
const forecastUrl = 'https://api.weatherapi.com/v1/forecast.json?q=CITY_NAME&days=1&dt=FORECAST_DATE&lang=LANG_CODE&key=API_KEY'
const historyUrl = 'https://api.weatherapi.com/v1/history.json?q=CITY_NAME&dt=FORECAST_DATE&lang=LANG_CODE&key=API_KEY'
const main = document.getElementById('mainpage');
let cityList = ['Montreal', 'Toronto', 'Paris', 'New York', 'Tokyo', 'Beijing', 'Doha'];
let datesOfWeek = [];
const cityCbo = document.getElementById('city-list');
const today = new Date(Date.now());
const dayOfWeek = today.getDay();



/*-----------------------------------------------------------------------------------------------------
            Function that runs on the on_load event of the page (fires when the page is fully loaded)
-----------------------------------------------------------------------------------------------------*/
function initPage(){
    
    for(let c of cityList){
        let s = document.createElement('option');
        s.innerText = c;
        console.log(s.innerText);
        s.value = c;
        cityCbo.appendChild(s);
    }

    
    for(let i=0;i-dayOfWeek<=6-dayOfWeek;i++){
        let day = new Date();
        day.setDate(today.getDate() + (i-dayOfWeek));
        console.log(day.toDateString());
        datesOfWeek.push(day);
    }

    updatePage(datesOfWeek);

}

cityCbo.addEventListener('change', function(e){
    updatePage(datesOfWeek);
})


function updatePage(datesOfWeek){
    for (const d of datesOfWeek){
        if (d <= today){
            loadWeatherFromDate(historyUrl,cityCbo.value,'fr',d.toISOString().split('T')[0]);
        }else if(d>today){
            loadWeatherFromDate(forecastUrl,cityCbo.value,'fr',d.toISOString().split('T')[0]);
        }
    }
}
async function loadWeatherFromDate(url, city,lang, dateToForecast,env){
    const api_key = env.WEATHERAPI_API_KEY;
    if (city=='empty'){
        city='Montreal';
    }
    url = url.replace('CITY_NAME', city).replace('FORECAST_DATE',dateToForecast).replace('LANG_CODE',lang).replace('API_KEY',api_key);
    const res = await fetch(url);
    try{
        if (!res.ok){
            const errorData = await res.json(); // 👈 important
            console.log("API error:", errorData);

            throw new Error(res.statusText + 'Network response was not ok ' + res.status);
        }
        const data = await res.json();
        updateWeekTable(data,'forecast');
    }catch(e){
        console.log(e);
    }
    
}


/*
async function loadCurrentWeather(url, city, air_quality,lang){
    url = url.replace('CITY_NAME', city).replace('AQI_TRUE',air_quality).replace('LANG_CODE',lang);
    const res = await fetch(url);
    try{
        if (!res.ok){
            throw new Error('Network response was not ok');
        }
        const data = await res.json();
        updateCurrentSitRep(data,'current');
    }catch(e){
        console.log(e);
    }
}
*/

function updateWeekTable(data, objectName){
    
    let fig = document.createElement('figure');
    let dayOfWeek;
    

    console.log(data);
    switch(objectName){
        case 'current':

            fig.innerHTML = `<br><img src="https:${data[objectName]['condition']['icon']}"><br><figcaption>${data[objectName]['condition']['text']}<br> ${data['current']['temp_c'] + '°C'}</figcaption>`;
            dayOfWeek  = new Date(data['location']['localtime']).getDay()+1;
            break;
        case 'forecast':
            fig.innerHTML = `<br><img src="https:${data[objectName]['forecastday'][0]['day']['condition']['icon']}"><br><figcaption>${data[objectName]['forecastday'][0]['day']['condition']['text']}<br> ${data[objectName]['forecastday'][0]['day']['avgtemp_c'] + '°C'}</figcaption>`;
            dayOfWeek  = new Date(data[objectName]['forecastday'][0]['date']).getDay()+1;    
            break;
    }
    
    let day = document.getElementById('day'+ dayOfWeek);
    if (day.hasChildNodes()){
        console.log(day.innerText);
        day.removeChild(day.firstChild);
    }
    if (today.getDay()+1 == dayOfWeek){
        day.style.borderColor="red";
        day.style.borderStyle = 'solid';
    }
    day.appendChild(fig);
}

//loadCurrentWeather(url,'Montreal','no','fr');
