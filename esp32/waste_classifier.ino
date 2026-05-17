/*
 * Smart Urban Waste Intelligence System - ESP32 Waste Classifier
 * Feature: Organic vs Inorganic Classification using Moisture Sensor
 * 
 * Circuit Connections:
 * 1. Moisture Sensor:
 *    - VCC -> 3.3V
 *    - GND -> GND
 *    - Signal -> GPIO 34 (Analog input)
 * 2. Ultrasonic Sensor (HC-SR04):
 *    - VCC -> 5V
 *    - GND -> GND
 *    - Trig -> GPIO 5
 *    - Echo -> GPIO 18
 */

#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// --- CONFIGURATION ---
const char* ssid = "Lab 10___1";
const char* password = "12345678";
const char* serverUrl = "http://10.240.57.132:5000/api/bin"; // Updated to Lab 10___1 Local IP

// --- PINS ---
const int MOISTURE_PIN = 34;
const int TRIG_PIN = 5;
const int ECHO_PIN = 18;

// --- THRESHOLDS ---
const int MOISTURE_THRESHOLD = 2000; // Adjust based on your sensor (0-4095 for ESP32)
const int BIN_HEIGHT = 100; // Height of the bin in cm

void setup() {
  Serial.begin(115200);
  
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);

  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi Connected!");
}

void loop() {
  // 1. Read Distance (Fill Level)
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  
  long duration = pulseIn(ECHO_PIN, HIGH);
  int distance = duration * 0.034 / 2;
  int fillLevel = map(distance, BIN_HEIGHT, 0, 0, 100);
  fillLevel = constrain(fillLevel, 0, 100);

  // 2. Read Moisture (Classification)
  int moistureValue = analogRead(MOISTURE_PIN);
  
  // Logic: Organic waste has high moisture
  int organicPercent = 0;
  int inorganicPercent = 0;
  bool liquidDetected = false;
  
  // Simple threshold logic:
  if (moistureValue > MOISTURE_THRESHOLD) {
    // High moisture -> Organic / Liquid Detected
    organicPercent = map(moistureValue, MOISTURE_THRESHOLD, 4095, 60, 100);
    inorganicPercent = 100 - organicPercent;
    liquidDetected = true;
  } else {
    // Low moisture -> Inorganic / Dry
    inorganicPercent = map(moistureValue, 0, MOISTURE_THRESHOLD, 100, 60);
    organicPercent = 100 - inorganicPercent;
    liquidDetected = false;
  }

  // 3. Prepare JSON Data
  StaticJsonDocument<512> doc; // Increased size to prevent memory truncation
  doc["binId"] = "BIN_01";
  doc["fillLevel"] = fillLevel;
  doc["status"] = (fillLevel >= 80) ? "Critical" : (fillLevel >= 50 ? "Medium" : "Safe");
  doc["organicPercentage"] = organicPercent;
  doc["inorganicPercentage"] = inorganicPercent;
  doc["liquidDetected"] = liquidDetected; 

  String jsonString;
  serializeJson(doc, jsonString);

  // 4. Send to Flask Backend
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverUrl);
    // Explicitly set headers for Flask
    http.addHeader("Content-Type", "application/json");
    http.addHeader("Accept", "application/json");
    
    int httpResponseCode = http.POST(jsonString);
    
    if (httpResponseCode > 0) {
      Serial.print("Data Sent! Status: ");
      Serial.println(httpResponseCode);
    } else {
      Serial.print("Error sending data: ");
      Serial.println(httpResponseCode);
    }
    http.end();
  }

  delay(3000); // Send data every 3 seconds
}
