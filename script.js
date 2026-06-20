const cityInput = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");
const cityName = document.querySelector("#cityName");
const temperature = document.querySelector("#temperature");
const condition = document.querySelector("#condition");
searchBtn.addEventListener("click",async function(){
    const city = cityInput.value;
    if(city.trim() === ""){
        console.log("Please enter a city.")
        return;
    }
    cityName.textContent = "Loading...";
    temperature.textContent = "--°C";
    condition.textContent = "----";
    searchBtn.disabled = true;
    try{
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=530588aaef898bc833f9e35e644234df&units=metric`);
            const data = await response.json();
            if(data.cod !== 200){
                cityName.textContent = "City not found";
                temperature.textContent = "--°C";
                condition.textContent = "----";
                return;
            }
            cityName.textContent = data.name;
            temperature.textContent = `${data.main.temp.toFixed(1)}°C`
            condition.textContent = data.weather[0].main;
            cityInput.value = "";
        }
        catch(error){
            console.log(error);
            cityName.textContent = "Error";
            temperature.textContent = "--°C";
            condition.textContent = "----";
        }
        finally{
            searchBtn.disabled = false;
        }
});
cityInput.addEventListener("keydown",function(event){
    if(event.key === "Enter"){
        searchBtn.click();
    }
});
