// Illustrative data only. No live weather API or physical sensors are connected.
const WeatherData = {
  current:{temperature:79,feels:82,humidity:64,wind:8,pressure:1015,dew:66,rain:.02,high:83,low:69,condition:"Mostly sunny",icon:"☀"},
  hours:[70,71,73,76,79,81,82,83,82,80,77,74],
  labels:["7 AM","8 AM","9 AM","10 AM","11 AM","12 PM","1 PM","2 PM","3 PM","4 PM","5 PM","6 PM"],
  days:[
    ["Today","☀","Mostly sunny",83,69],["Sunday","⛅","Partly cloudy",85,70],
    ["Monday","🌦","Scattered showers",82,68],["Tuesday","☀","Sunny",86,67],
    ["Wednesday","⛅","Partly cloudy",84,69],["Thursday","🌧","Light rain",80,66],
    ["Friday","☀","Sunny",88,70]
  ],
  sources:[
    ["Temperature","79°F","80°F","78°F","2°F"],
    ["Humidity","64%","62%","66%","4%"],
    ["Pressure","1015 hPa","1016 hPa","1014 hPa","2 hPa"],
    ["Dew point","66°F","65°F","67°F","2°F"],
    ["Rainfall","0.02 in","0.01 in","0.03 in","0.02 in"]
  ]
};
