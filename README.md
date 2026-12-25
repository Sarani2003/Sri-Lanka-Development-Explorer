# Sri Lanka Development Explorer 🇱🇰

A web-based data exploration application that helps users understand historical development trends in Sri Lanka using publicly available data from the World Bank.

## Project Overview

The Sri Lanka Development Explorer provides an interactive way to explore important national development indicators over time.

Instead of viewing raw datasets, users can select indicators, filter historical observations by year, view interactive charts, and understand changes through automatically calculated insights.

## Features

- **Four development indicators**
  - Population
  - GDP per capita
  - Life expectancy
  - Internet usage

- **Interactive historical charts** using Chart.js.
- **Year-range filtering** to explore selected periods.
- **Summary cards** showing the latest available observations.
- **Automatically calculated insights**, including absolute and percentage changes.
- **Loading and error messages** for API requests.
- **Empty-data handling** when observations are unavailable.
- **Testing controls** to simulate normal, slow, failed, and empty API responses.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Application functionality and API integration |
| Chart.js | Interactive data visualization |
| World Bank API | Development indicator data |
| Git and GitHub | Version control and source code hosting |
| GitHub Pages | Website deployment |

## Data Source

This project uses the World Bank Indicators API.

**Country:** Sri Lanka  
**Country code:** LKA

The application retrieves the following indicators:

| Indicator | World Bank Indicator Code |
|---|---|
| Population | `SP.POP.TOTL` |
| GDP per capita | `NY.GDP.PCAP.CD` |
| Life expectancy | `SP.DYN.LE00.IN` |
| Internet usage | `IT.NET.USER.ZS` |

API endpoint format:

`https://api.worldbank.org/v2/country/LKA/indicator/INDICATOR_CODE?format=json&per_page=100`

No API key is required.

Data source: [World Bank – Sri Lanka](https://data.worldbank.org/country/sri-lanka)

API documentation: [World Bank Indicators API](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392-about-the-indicators-api-documentation)

## Getting Started

### Prerequisites

- A modern web browser.
- Visual Studio Code or another code editor.
- Internet connection to retrieve World Bank data and load the Chart.js library.

### Installation

1. Clone this repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/Sri-Lanka-Development-Explorer.git
   ```

2. Open the project folder:

   ```bash
   cd Sri-Lanka-Development-Explorer
   ```

3. Open the folder in Visual Studio Code.

4. Run `index.html` using the Live Server extension.

5. Open the local website in your browser.

No additional package installation or build process is required.

## How to Use

1. Open the application.
2. Select a development indicator.
3. Choose a start year and end year.
4. Click **Apply filters**.
5. Explore the historical line chart.
6. Review the automatically calculated insights.
7. Use the testing controls to check different application responses.

## Error Handling and Testing

The application includes mechanisms to handle unavailable or incomplete data.

| Scenario | Expected behaviour |
|---|---|
| Normal API response | Retrieves and displays real observations |
| Slow response | Displays a loading message while waiting |
| Failed request | Displays an error message |
| Empty response | Displays a message indicating that observations are unavailable |

The application also uses a request timeout of 15 seconds to prevent requests from waiting indefinitely.

Testing scenarios are simulated through the application's testing controls. They do not change the actual World Bank dataset.

## Data Limitations and Interpretation

The information displayed by this application has several limitations:

1. **National-level data:** The indicators represent Sri Lanka at a national level. They do not describe every individual, community, or district.

2. **Missing observations:** Some indicators may have missing values for particular years.

3. **Different reporting years:** The latest available observation year may differ between indicators.

4. **GDP per capita:** GDP per capita is measured in current US dollars. It is not adjusted for inflation or exchange-rate changes.

5. **Historical trends:** Changes in indicators show patterns over time but do not establish the causes behind those changes.

6. **Data availability:** The application depends on the availability and accuracy of information provided by the World Bank API.

The calculated insights are descriptive comparisons of available observations, not predictions or explanations of economic and social changes.

## Project Structure

```text
Sri-Lanka-Development-Explorer/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Future Improvements

- Add comparisons with other countries.
- Include more development indicators.
- Add data export functionality.
- Improve accessibility and data visualization options.
- Provide additional filtering and comparison features.

## Author

Developed as a public-data exploration project for the DevConnect final project challenge.

## License

This project is intended for educational and demonstration purposes. World Bank data remains subject to the relevant World Bank data terms and attribution requirements.

## Troubleshooting

### 1. Dashboard data is not loading

The application retrieves development indicators from the World Bank API. If the data does not load:

- Check your internet connection.
- Refresh the browser page.
- Make sure the World Bank API is accessible.
- Check the browser's Developer Tools Console for error messages.

### 2. Charts are not displaying

The application uses Chart.js to display development trends.

- Make sure the Chart.js CDN script is loading correctly.
- Check the browser console for JavaScript errors.
- Refresh the page and try selecting another indicator.

### 3. How to run the project locally

For the best development experience:

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. The application will open in your default browser.

No backend server or API key is required.

### 4. Missing historical data

Some development indicators may not have values for every year. This is because the availability of observations varies by indicator. The dashboard displays the available data rather than assuming that every year has a value.
