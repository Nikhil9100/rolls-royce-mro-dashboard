using System;
using System.Threading;
using System.Text.Json;
using System.IO;

namespace RollsRoyce.MRO.PredictiveAnalytics
{
    class EngineTelemetrySimulator
    {
        // Simulated MTU Hybrid Engine Telemetry Data Model
        public class TelemetryData
        {
            public DateTime Timestamp { get; set; }
            public string EngineId { get; set; }
            public double TemperatureCelsius { get; set; }
            public double VibrationRms { get; set; }
            public double OilPressureBar { get; set; }
            public double RemainingUsefulLifePercent { get; set; }
            public string Status { get; set; }
        }

        static void Main(string[] args)
        {
            Console.WriteLine("==================================================");
            Console.WriteLine(" Rolls-Royce Power Systems (MTU) MRO Tool");
            Console.WriteLine(" Predictive Analytics & Telemetry Generator");
            Console.WriteLine("==================================================");
            Console.WriteLine("Starting simulation... (Press Ctrl+C to stop)");

            Random rand = new Random();
            double currentTemp = 85.0;
            double degradationFactor = 100.0; // RUL starts at 100%

            while (true)
            {
                // Simulate sensor noise and drift
                currentTemp += (rand.NextDouble() * 1.5) - 0.5; // Upward drift
                double vibration = 2.1 + (rand.NextDouble() * 0.5);
                
                // Simple predictive ML model simulation for RUL (Remaining Useful Life)
                if (currentTemp > 93.0)
                {
                    degradationFactor -= 0.5; // Accelerated degradation at high temp
                }
                else
                {
                    degradationFactor -= 0.05; // Normal wear and tear
                }

                // Determine engine status based on predictive thresholds
                string status = "Healthy";
                if (degradationFactor < 20 || currentTemp > 96.0) status = "Critical";
                else if (degradationFactor < 50 || currentTemp > 92.0) status = "Warning";

                var telemetry = new TelemetryData
                {
                    Timestamp = DateTime.UtcNow,
                    EngineId = "MTU-Hybrid-8000-Series",
                    TemperatureCelsius = Math.Round(currentTemp, 2),
                    VibrationRms = Math.Round(vibration, 2),
                    OilPressureBar = Math.Round(4.5 + (rand.NextDouble() * 0.2), 2),
                    RemainingUsefulLifePercent = Math.Round(Math.Max(0, degradationFactor), 2),
                    Status = status
                };

                // Serialize to JSON
                string jsonString = JsonSerializer.Serialize(telemetry);
                Console.WriteLine($"[TELEMETRY] {jsonString}");

                // In a real scenario, this would post to an Azure Databricks endpoint or local pipeline
                // Write to a local log file for the dashboard to consume if needed
                File.AppendAllText("telemetry_log.json", jsonString + Environment.NewLine);

                // Check for MRO Automation Triggers
                if (status == "Warning")
                {
                    Console.WriteLine(">> [MRO AUTOMATION TRIGGER] Warning threshold reached. Initiating Guided Troubleshooting Protocol.");
                }

                Thread.Sleep(2000); // 2 second frequency
            }
        }
    }
}
