# WeatherInstant

A responsive browser-based Weather Monitoring System demonstration built with plain HTML, CSS, and JavaScript for the Chapter 6 Weather Monitoring System case.

## GitHub Pages deployment
1. Upload the files in this folder to the root of the `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/(root)`, then save.
4. Wait for the Pages deployment and open the published URL.

## Features
- Weather status dashboard: temperature, humidity, rainfall, pressure, dew point, wind, and visibility.
- Manual location entry and optional browser geolocation permission.
- Simulated live updates with manual refresh and configurable update interval.
- Seven-day forecast and weekly average high, highest high, and lowest low.
- Temperature graph drawn with the HTML Canvas API.
- Three simulated provider readings with a displayed range.
- Configurable sample alert preferences and thresholds.
- Travel weather route summary demonstration.
- Fahrenheit/Celsius display preference.
- Local profile form and feedback form with browser validation.
- Responsive desktop and mobile navigation.

## Case alignment
Chapter 6, Section 6.1 identifies Weather Status, Live Updating, Alert, Graphical Representation, Future Prediction, and Weekly Analysis. Weather measurements named in the case are temperature, humidity, rainfall, pressure, and dew point. This application includes those measurements and demonstrates the six stated functions using sample data.

## Stakeholder interview alignment
The paired interview materials describe third-party weather data, location selection, manual addresses, profile information, minute-level updates, configurable notifications, feedback, privacy, and travel-path notifications. The application demonstrates related screens and interactions where possible.

## Important limitations — read before presenting
This is a front-end class demonstration, not a production weather service.
- Weather readings, forecast, provider comparison, and alerts are simulated. No real weather API or physical sensors are connected.
- The three provider columns are illustrative sample values, not actual third-party provider integrations.
- The update timer changes values in the browser only.
- Browser geolocation requests permission and reads coordinates, but the app does not reverse-geocode coordinates or fetch weather for them.
- Profile is a browser-session demonstration, not real registration, login, or secure authentication.
- Feedback is acknowledged in the current browser session and is not transmitted or stored in a server/database.
- Travel route results are illustrative; there is no routing engine, map, or live travel-alert service.
- VPN detection/restriction is not implemented. A static GitHub Pages front end cannot securely enforce account or network restrictions.
- No real notification delivery, backend storage, or emergency alert monitoring is provided.
- This project is not an emergency alert service. Consult official weather authorities for current warnings.

## Files
- `index.html` — application structure and page sections.
- `style.css` — responsive styling.
- `data.js` — sample weather, hourly, forecast, and provider data.
- `script.js` — navigation, interactions, validation, chart drawing, and simulated updates.

## Testing

1. Opened `index.html` in a modern browser and deployed the project to GitHub Pages.
2. Confirmed that the page loaded correctly and that the navigation opened each section without errors.
3. Entered a location manually and verified that the dashboard location and weather values updated.
4. Tested browser geolocation permission and confirmed that coordinates were displayed or a clear error message appeared.
5. Changed the temperature unit and refresh interval, then saved the preferences.
6. Started and stopped the simulated update timer and used the manual refresh control.
7. Verified that the seven-day forecast, weekly summary, provider comparison, and temperature chart displayed sample data.
8. Submitted the profile and feedback forms with invalid and valid data to verify browser validation and confirmation messages.
9. Tested the alert settings and travel route summary using their sample values.
10. Checked desktop and mobile layouts, including navigation, form controls, tables, and the forecast chart.