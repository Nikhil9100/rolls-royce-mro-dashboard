# Literature Survey & Project Architecture
**Project: Rolls-Royce MTU Hybrid Engine Predictive Maintenance System**
**Role:** Software Development and Data Science Intern

## 1. Literature Survey: Predictive Maintenance in Marine Hybrid Engines

### Abstract
The transition to hybrid electric marine systems (such as the MTU Series 2000/4000) introduces complex operational parameters. Traditional Maintenance, Repair, and Overhaul (MRO) schedules are time-based (e.g., every 5,000 hours), which often leads to over-maintenance or catastrophic unexpected failures. This survey explores **Condition-Based Maintenance (CBM)** and **Prognostics and Health Management (PHM)** utilizing contemporary Data Science techniques.

### Data Science & Analytics Approach
1.  **Data Acquisition (Telemetry):** Modern MTU engines use ECU (Engine Control Units) to transmit continuous time-series data (vibration, temperature, pressure, fuel flow).
2.  **Feature Engineering:** Extracting RMS (Root Mean Square) from vibration signals and calculating the rolling average of exhaust temperatures.
3.  **Predictive Modeling (RUL):** 
    *   **Remaining Useful Life (RUL)** is calculated using degradation curves.
    *   *Exponential Degradation Model:* Component wear accelerates as temperatures exceed optimal thresholds (e.g., > 93°C). The RUL algorithm in this project simulates an exponential decay function triggered by anomalous telemetry data.
    *   In a production environment, this is typically handled via **Azure Databricks** using PySpark and ML models like Random Forests or LSTMs (Long Short-Term Memory networks) on historical failure datasets.

### MRO Automation & Guided Troubleshooting
When the RUL dips below a threshold, the system automatically:
*   Triggers a **Warning Status**.
*   Initiates **Guided Troubleshooting**, providing technicians with actionable steps (e.g., "Verify coolant flow rate") to mitigate risk and optimize reliability, fulfilling Rolls-Royce’s "Put Safety First" behavior.

---

## 2. Project Architecture & Execution

This project is divided into two main components aligned with the internship requirements:

### A. The Windows Tool (C# .NET)
*   **File:** `csharp-tool/EngineTelemetrySimulator.cs`
*   **Purpose:** A C# application that acts as the edge device/data generator. It runs a local simulation of the MTU engine, applying the degradation mathematics to calculate RUL in real-time. It outputs the data to a local pipeline.
*   **Skills Demonstrated:** Excellent programming skills in C#, analytical thinking, object-oriented design.

### B. The Insights Dashboard (JavaScript/React)
*   **Location:** `dashboard/src/App.jsx`
*   **Purpose:** A sleek, modern user interface built to parse the telemetry data. It creates dynamic visualizations (using Recharts) to provide clear insights into Equipment Health Monitoring (EHM) and automated Maintenance Schedules.
*   **Skills Demonstrated:** Excellent programming skills in JavaScript, data visualization, UI/UX design.

---

## 3. Alignment with Rolls-Royce Behaviors

*   **Put Safety First:** The system detects temperature and vibration anomalies *before* they cause engine failure, preventing hazardous situations at sea.
*   **Do the Right Thing:** Automates the MRO schedule accurately, preventing unnecessary waste of parts and resources.
*   **Keep It Simple:** Distills complex ML/telemetry data into a clear, intuitive Dashboard for operators.
*   **Make a Difference:** Optimizes the performance and efficiency of hybrid marine systems, supporting the goal of sustainable energy and mobility.

---
*Created by a Data Science & Software Engineering professional for the Rolls-Royce Emerging Talent Programme.*
