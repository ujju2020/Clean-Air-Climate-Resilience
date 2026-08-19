/**
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import SpatialMap from './components/SpatialMap';
import FederatedDashboard from './components/FederatedDashboard';
import PredictiveAnalytics from './components/PredictiveAnalytics';
import CitizenUploadModal from './components/CitizenUploadModal';
import AlertDispatcher from './components/AlertDispatcher';
import InteroperabilityModal from './components/InteroperabilityModal';
import LiveTelemetryBar from './components/LiveTelemetryBar';

import { BRICS_CORRIDORS, HOTSPOTS, CITIZEN_REPORTS } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('map'); // 'map', 'federated', 'predictive'
  const [selectedCorridor, setSelectedCorridor] = useState(BRICS_CORRIDORS[0]);
  const [currentLang, setCurrentLang] = useState('EN');
  
  const [hotspotsList, setHotspotsList] = useState(HOTSPOTS);
  const [citizenReportsList, setCitizenReportsList] = useState(CITIZEN_REPORTS);

  const [isCitizenModalOpen, setIsCitizenModalOpen] = useState(false);
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [isInteropModalOpen, setIsInteropModalOpen] = useState(false);

  const [isLiveStreamConnected, setIsLiveStreamConnected] = useState(true);

  const handleAddNewReport = (newReport) => {
    setCitizenReportsList((prev) => [newReport, ...prev]);

    // Automatically create a corresponding hotspot marker
    const newHotspot = {
      id: `hs-${Date.now()}`,
      corridorId: selectedCorridor.id,
      lat: newReport.lat,
      lng: newReport.lng,
      type: newReport.aiAnalysis.sourceClassification,
      sourceName: newReport.locationName,
      severity: "High",
      aqiImpact: newReport.aiAnalysis.visualAQIEstimate,
      pollutant: "PM2.5",
      value: `${newReport.aiAnalysis.smokeDensityOpacity} opacity`,
      detectedBy: `Citizen Science & AURA Vision AI`,
      confidence: newReport.aiAnalysis.confidence,
      timestamp: "Just now",
      details: `Citizen submitted evidence verified by Computer Vision. ${newReport.aiAnalysis.recommendedAction}`
    };

    setHotspotsList((prev) => [newHotspot, ...prev]);
  };

  const currentCorridorHotspots = hotspotsList.filter(
    (h) => h.corridorId === selectedCorridor.id
  );

  return (
    <div className="flex flex-col h-screen w-screen bg-[#090d16] text-slate-100 overflow-hidden">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCorridor={selectedCorridor}
        setSelectedCorridor={setSelectedCorridor}
        corridors={BRICS_CORRIDORS}
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        onOpenCitizenModal={() => setIsCitizenModalOpen(true)}
        onOpenAlertModal={() => setIsAlertModalOpen(true)}
        onOpenInteropModal={() => setIsInteropModalOpen(true)}
        isLiveStreamConnected={isLiveStreamConnected}
      />

      {/* Main View Area */}
      <main className="flex-1 relative overflow-hidden p-3">
        {activeTab === 'map' && (
          <SpatialMap
            selectedCorridor={selectedCorridor}
            hotspots={currentCorridorHotspots}
            citizenReports={citizenReportsList}
            onSelectHotspot={(hs) => {
              console.log("Selected hotspot", hs);
            }}
            onSelectReport={(cr) => {
              console.log("Selected citizen report", cr);
            }}
          />
        )}

        {activeTab === 'federated' && (
          <FederatedDashboard />
        )}

        {activeTab === 'predictive' && (
          <PredictiveAnalytics selectedCorridor={selectedCorridor} />
        )}
      </main>

      {/* Live Telemetry Ticker Footer */}
      <LiveTelemetryBar onStreamStatusChange={setIsLiveStreamConnected} />

      {/* Modals */}
      <CitizenUploadModal
        isOpen={isCitizenModalOpen}
        onClose={() => setIsCitizenModalOpen(false)}
        onSubmitReport={handleAddNewReport}
      />

      <AlertDispatcher
        isOpen={isAlertModalOpen}
        onClose={() => setIsAlertModalOpen(false)}
        selectedCorridor={selectedCorridor}
      />

      <InteroperabilityModal
        isOpen={isInteropModalOpen}
        onClose={() => setIsInteropModalOpen(false)}
        selectedCorridor={selectedCorridor}
      />

    </div>
  );
}
