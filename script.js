const apikey="ebd6929dad1d59b15589696714615c80";
        const apiurl="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
        const searchBox=document.querySelector(".search input");
        const searchBtn=document.querySelector(".search button");
        const weatherIcon=document.querySelector(".weather-icon");

        
        async function checkweather(city){
            const response=await fetch(apiurl + city + `&appid=${apikey}`);
            if(response.status==404){
                document.querySelector(".error").style.display="block";
                document.querySelector(".weather").style.display="none";
            } else{
                var data= await response.json();
            //console.log(data);
            document.querySelector(".city").innerHTML=data.name;
            document.querySelector(".temp").innerHTML= Math.round(data.main.temp)+ "°C";
            document.querySelector(".humidity").innerHTML=data.main.humidity + "%";
            document.querySelector(".wind").innerHTML=data.wind.speed + " km/hr";

            if(data.weather[0].main=="Clouds"){
                weatherIcon.src="images/clouds.png";

            }
            else if(data.weather[0].main=="Rain"){
                weatherIcon.src="images/rain.png";
            }
            else if(data.weather[0].main=="Drizzle"){
                weatherIcon.src="images/drizzle.png";
            }
            else if(data.weather[0].main=="Mist"){
                weatherIcon.src="images/mist.png";
            }
            document.querySelector(".weather").style.display="block";
            document.querySelector(".error").style.display="none";


            }
            
        }
        searchBtn.addEventListener("click", ()=>{
            checkweather(searchBox.value);
        });
        const refreshBtn = document.querySelector(".refresh");

        refreshBtn.addEventListener("click", () => {
    searchBox.value = "";
    document.querySelector(".weather").style.display = "none";
    document.querySelector(".error").style.display = "none";
});


        searchBox.addEventListener("keyup", (event) => {
    if(event.key === "Enter"){
        checkweather(searchBox.value);
    }
});
        
        