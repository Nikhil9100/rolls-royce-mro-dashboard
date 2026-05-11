# Rolls-Royce Power Systems: Equipment Health Monitoring (EHM) & Predictive Analytics Dashboard

**Project Developed for:** Software Development and Data Science Internship Application (Rolls-Royce)

## 📌 Project Overview
This project is an end-to-end **Condition-Based Maintenance (CBM)** and **Predictive Analytics** system. It is specifically designed to simulate the telemetry and diagnostic environment of a **Rolls-Royce MTU Hybrid Marine Engine**. 

The goal of this application is to dive into real-world data simulations, uncover insights through interactive dashboards, and automate Maintenance, Repair, and Overhaul (MRO) tasks—directly fulfilling the responsibilities outlined in the internship role.

---

## ⚙️ How the Technologies Work

This project is built using a decoupled architecture, showcasing both backend logic/data science generation and modern frontend visualization.

### 1. The Windows / Backend Tool (C# .NET)
Located in `csharp-tool/EngineTelemetrySimulator.cs`
*   **Purpose:** Acts as the edge-device data generator and local predictive analytics engine.
*   **How it works:** 
    *   It continuously generates synthetic time-series telemetry data (Vibration RMS, Exhaust Temperature, Oil Pressure) simulating engine sensors.
    *   **Data Science / Predictive Modeling:** It runs a lightweight **Exponential Degradation Model**. As the engine temperature exceeds optimal operational thresholds, the algorithm calculates an accelerated decay in the **Remaining Useful Life (RUL)**.
    *   **Output:** It serializes this data into JSON streams that can be ingested by a cloud pipeline (e.g., Azure Databricks) or a local dashboard.

### 2. The Insights Dashboard (JavaScript, React, TailwindCSS)
Located in the `dashboard/` directory.
*   **Purpose:** A highly responsive, ultra-premium UI for Equipment Health Monitoring (EHM).
*   **How it works:** 
    *   **React hooks (`useState`, `useEffect`)** manage real-time state, simulating the WebSocket ingestion of telemetry data every 2 seconds.
    *   **Recharts** is utilized to render SVG-based, highly performant overlapping area/line charts. It plots thermal and vibration data on multiple axes simultaneously to identify correlations.
    *   **MRO Automation Logic:** The dashboard parses incoming data. If the predictive model triggers a "Warning" state, the UI dynamically renders **Actionable Intelligence**—providing Guided Troubleshooting steps and scheduling dealership maintenance automatically.

---

## 🚀 Alignment with Rolls-Royce Core Behaviors
*   **Put Safety First:** The system relies on predictive anomaly detection to flag issues *before* critical failure.
*   **Do the Right Thing:** Automates MRO scheduling based on actual component degradation rather than generic time-based intervals, reducing waste and downtime.
*   **Keep It Simple:** Condenses highly complex multivariate telemetry data into an intuitive, color-coded, single-pane-of-glass dashboard for operators.
*   **Make a Difference:** Optimizes the performance and life-cycle of complex power systems, contributing to a more sustainable and reliable infrastructure.

---

## 🔮 Future Updates & Roadmap

To evolve this project into a production-ready enterprise solution, the following upgrades are planned:

1.  **Azure Databricks & PySpark Integration:** 
    Instead of running a lightweight degradation model in C#, telemetry streams will be sent to an Azure Data Lake. PySpark will be used to train **Long Short-Term Memory (LSTM)** neural networks on historical failure logs for vastly improved RUL predictions.
2.  **SQL Database & Power BI Connectivity:** 
    Implementing a PostgreSQL or SQL Server backend to log the C# telemetry. This historical data can then be connected to Tableau or Power BI for high-level management reports and fleet-wide analytics.
3.  **Two-Way Edge Communication (IoT):**
    Updating the dashboard to not only *read* data but send automated mitigation commands back to the C# edge-device (e.g., automatically reducing the engine load variable in the C# script via a REST API).
4.  **Agile CI/CD Pipelines:**
    Writing automated Jest tests for the React frontend and NUnit tests for the C# algorithms, connected via GitHub Actions to automatically deploy verified builds to Vercel/Azure.

---

### How to Run Locally

**Frontend Dashboard:**
```bash
cd dashboard
npm install
npm run dev
```

**C# Telemetry Generator:**
*(Requires .NET SDK)*
```bash
cd csharp-tool
dotnet run
```
