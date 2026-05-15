const apiKey = "8cd14c0c56ee19783a840a0f46312e38";

async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        console.log(data);

        if (data.cod === "404") {
            alert("City not found");
            return;
        }

        document.getElementById("temp").innerHTML =
            Math.round(data.main.temp) + "°C";

        document.getElementById("city").innerHTML =
            data.name;

        document.getElementById("humidity").innerHTML =
            data.main.humidity + "%";

        document.getElementById("wind").innerHTML =
            data.wind.speed + " km/h";

        document.getElementById("condition").innerHTML =
            data.weather[0].main;

    }

    catch (error) {
        console.log(error);
        alert("Something went wrong");
    }

}