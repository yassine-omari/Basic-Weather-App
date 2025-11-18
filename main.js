const inputLocation = document.querySelector('#locationInput');
const searchBtn = document.querySelector('#btn');
const loadingText = document.querySelector('#loadingText');
const errorMsg = document.querySelector('#errorMsg');
const resultCard = document.querySelector('#weatherResult');
let typedLocation;

inputLocation.addEventListener('input', () => { // better than 'change'
    typedLocation = inputLocation.value.trim();
});

async function GetWeather() {
    errorMsg.textContent = "";
    loadingText.textContent = "Loading...";
    resultCard.classList.add("hidden");

    if (!typedLocation) {
        loadingText.textContent = "";
        errorMsg.textContent = "Please enter a location.";
        return;
    }

    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${typedLocation}?unitGroup=metric&key=H4N9ZDHAFRVK9S83JED67VM7M&contentType=json`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        loadingText.textContent = "";
        errorMsg.textContent = "";
        resultCard.classList.remove("hidden");

        //bring the html inputs
        const cityname = document.querySelector('#cityName');
        const temp = document.querySelector('#temperature');
        const windspeed = document.querySelector('#windspeed');
        const chanceofrain = document.querySelector('#description');
        const condition = document.querySelector('#conditions');

        //fill the infos
        cityname.textContent = typedLocation.charAt(0).toUpperCase() + typedLocation.slice(1) ;
        temp.textContent = data.currentConditions.temp + "°C";
        windspeed.textContent = data.currentConditions.windspeed + "Km/h";
        chanceofrain.textContent = data.description;
        condition.textContent = data.currentConditions.conditions;

    } catch (error) {
        loadingText.textContent = "";
        errorMsg.textContent = error.message || "Something went wrong";
        resultCard.classList.add("hidden");
    }
}

searchBtn.addEventListener('click', GetWeather);
