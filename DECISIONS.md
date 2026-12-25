# Architecture Decision Record (ADR)
## Sri Lanka Development Explorer

**Project:** Sri Lanka Development Explorer  
**Status:** Accepted  
**Date:** December 2026

## 1. Introduction

This document explains the three major architectural and technical decisions made during the development of the Sri Lanka Development Explorer.

The application is designed to help users explore Sri Lanka's historical development indicators through an interactive dashboard. It uses data from the World Bank API and presents the information through summary cards, interactive charts, and insights.

The decisions documented below explain the alternatives considered, the reasons behind the selected approaches, and the disadvantages or trade-offs associated with each decision.

---

## Decision 01: Selecting the Technology Stack

**Decision:** Use HTML, CSS, and vanilla JavaScript to develop the application instead of using a frontend framework such as React.

### Alternatives Considered

- **HTML, CSS, and vanilla JavaScript:** Develop the application using standard web technologies without additional frameworks.
- **React:** Use a component-based JavaScript library to build the user interface.
- **Vue.js:** Use a lightweight JavaScript framework for developing the dashboard.

### Reason for the Decision

HTML, CSS, and vanilla JavaScript were selected because the project is a relatively small, single-page application. These technologies are sufficient to develop the required dashboard, handle API requests, manage user interactions, and display visualizations.

This approach also reduces development complexity, avoids additional dependencies, and makes the application easier to host using GitHub Pages.

### Costs and Disadvantages

The main disadvantage is that vanilla JavaScript requires more manual DOM manipulation and event handling. As the application grows, maintaining the code and managing different UI sections can become more difficult.

Unlike React, the project does not automatically benefit from component-based architecture or built-in state management patterns.

**Trade-off:** The project gains simplicity and easier deployment but sacrifices some maintainability and scalability benefits that a frontend framework could provide.

---

## Decision 02: Using the World Bank API as the Data Source

**Decision:** Use the World Bank Indicators API to retrieve Sri Lanka's historical development data instead of manually maintaining a local dataset.

### Alternatives Considered

- **World Bank Indicators API:** Retrieve historical development indicators directly from an external data source.
- **Local JSON or CSV files:** Download the data and store it within the project.
- **Manually entered data:** Maintain development statistics directly in the JavaScript code.

### Reason for the Decision

The World Bank API was selected because it provides access to historical development indicators for different countries, including Sri Lanka.

It allows the application to retrieve population, GDP per capita, life expectancy, and internet usage data without requiring a manually maintained dataset.

The API also provides structured JSON responses, making it suitable for integration with JavaScript.

Another important reason was that the API does not require an API key for the indicators used in this project, making it cost-effective and suitable for a student project.

### Costs and Disadvantages

The application depends on an external service to retrieve data. If the World Bank API becomes unavailable, responds slowly, or changes its response structure, some dashboard features may not work correctly.

Another limitation is that some indicators do not have observations for every year. Therefore, the latest available year may differ between indicators, and charts may contain missing values.

The project also does not maintain a permanent local copy of the retrieved data.

**Trade-off:** The application benefits from an established external data source and avoids manual data maintenance, but it becomes dependent on API availability and the completeness of externally provided data.

---

## Decision 03: Using Chart.js for Data Visualization

**Decision:** Use Chart.js to display historical development indicators through interactive line charts.

### Alternatives Considered

- **Chart.js:** Use a JavaScript charting library to create interactive and responsive charts.
- **D3.js:** Use a lower-level data visualization library that provides extensive customization.
- **Static charts or HTML tables:** Present the development data without interactive visualizations.

### Reason for the Decision

Chart.js was selected because the main purpose of the application is to help users understand changes in development indicators over time.

Line charts are suitable for displaying historical trends. Chart.js also provides built-in support for tooltips, responsive layouts, and different datasets.

Compared with D3.js, Chart.js requires less implementation effort for the visualization requirements of this project. It also integrates easily with vanilla JavaScript.

The interactive indicator selector and year filters allow users to explore different development trends.

### Costs and Disadvantages

Chart.js provides less low-level customization and flexibility than D3.js. If the project requires complex visualizations in the future, additional development or a different visualization library may be necessary.

The application also depends on an external Chart.js library loaded through a CDN. If the CDN is unavailable, the charts may fail to render.

**Trade-off:** Chart.js reduces development time and makes interactive visualizations easier to implement, but limits flexibility for highly customized or complex visualizations.

---

## 4. Decision That Proved Awkward During Development

The decision to use vanilla JavaScript instead of a frontend framework proved somewhat awkward during development.

Initially, the application had a relatively simple structure. However, when API integration, summary cards, chart updates, filtering, and error handling were added, managing the DOM elements and event listeners became more complicated.

For example, during chart development, the summary card element IDs did not match the IDs referenced in JavaScript. This caused a `null` element error and prevented the summary cards from updating correctly.

Another issue occurred when changing the selected indicator. The chart initially continued displaying the population data instead of updating to the selected indicator. This required additional debugging of the event listeners and chart update logic.

These problems could potentially have been easier to manage using a component-based framework with more structured state management.

However, replacing the technology stack at this stage would introduce unnecessary development effort. Therefore, the original decision was retained.

This experience demonstrated that a lightweight technology stack can be effective for a small project, but it requires careful management of DOM elements, event listeners, and application state as functionality increases.

---

## 5. Conclusion

The three decisions were made based on the project's requirements, development time, simplicity, cost-effectiveness, and deployment needs.

Using vanilla JavaScript kept the application lightweight. The World Bank API provided access to real historical development data, while Chart.js made the information easier to understand through interactive visualizations.

Each decision also introduced limitations, particularly regarding maintainability, external service dependency, and visualization flexibility.

These trade-offs were accepted because they were appropriate for the current scope of the Sri Lanka Development Explorer. If the project expands in the future, these decisions may need to be reconsidered based on new requirements.

