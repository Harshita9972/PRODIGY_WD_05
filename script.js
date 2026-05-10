const apiKey = "59c362f35085b2fa090551398ff1913a";

async function getWeather(){

    const city =
    document.getElementById("city").value.trim();

    if(city === ""){
        alert("Please enter city name");
        return;
    }

    const url =
`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    try{

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        /* FIXED CONDITION */

        if(data.cod == "404"){
            alert("City not found");
            return;
        }

        document.getElementById("city-name").innerText =
        data.name;

        document.getElementById("temp").innerText =
        Math.round(data.main.temp) + "°C";

        document.getElementById("description").innerText =
        data.weather[0].description;

        document.getElementById("humidity").innerText =
        data.main.humidity + "%";

        document.getElementById("wind").innerText =
        data.wind.speed + " km/h";

        /* WEATHER ICONS */

        const weather =
        data.weather[0].main;

        const icon =
        document.getElementById("weather-icon");

        if(weather === "Clouds"){

            icon.src =
            "https://cdn-icons-png.flaticon.com/512/414/414825.png";

        }

        else if(weather === "Rain"){

            icon.src =
            "https://cdn-icons-png.flaticon.com/512/3351/3351979.png";

        }

        else if(weather === "Clear"){

            icon.src =
            "https://cdn-icons-png.flaticon.com/512/869/869869.png";

        }

        else if(weather === "Snow"){

            icon.src =
            "https://cdn-icons-png.flaticon.com/512/642/642102.png";

        }

        else{

            icon.src =
            "https://cdn-icons-png.flaticon.com/512/1163/1163661.png";

        }

    }

    catch(error){

        console.log(error);

        alert("Something went wrong");

    }

}