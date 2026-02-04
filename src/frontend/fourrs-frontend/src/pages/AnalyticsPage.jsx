import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { analyticsService } from "../services/analyticsService";
import { sessionService } from "../services/sessionService";
import SummaryCards from "../features/analytics/SummaryCards";
import TimelineChart from "../features/analytics/TimelineChart";
import DonorTable from "../features/analytics/DonorTable";
import "../features/analytics/Analytics.css";

const SessionExpiredView = () => {
  const navigate = useNavigate();
  const handleStartNewDonation = () => {
    navigate("/donate");
  };

  return (
    <div className="analytics-expired">
      <h1>Oops. The Numbers Went to Sleep 😴</h1>
      <p>
        This analytics session has expired.
        <br />
        Looks like the experiment needs a fresh ₹4 to wake up the graphs again.
      </p>

      <button className="btn-primary" onClick={handleStartNewDonation}>
        Wake It Up with ₹4
      </button>
    </div>
  );
};

export default function AnalyticsPage() {
  const [summary, setSummary] = useState(null);
  const [timeline, setTimeline] = useState([]);
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSessionValid, setSessionValid] = useState(false);

  // ✅ SINGLE source of truth for analytics period
  const [range, setRange] = useState("YEAR");

  const loadAnalyticsData = async (selectedRange, isBackgroundRefresh = false) => {
    if (!isBackgroundRefresh) setLoading(true);
    setError(null);

    try {
      const [summaryRes, timelineRes, donorRes] = await Promise.all([
        analyticsService.getSummary(),
        analyticsService.getTimeline(selectedRange),
        analyticsService.getDonors()
      ]);

      if (summaryRes.data.success) setSummary(summaryRes.data.data);
      if (timelineRes.data.success) setTimeline(timelineRes.data.data);
      if (donorRes.data.success) setDonors(donorRes.data.data);

    } catch (err) {
      console.error("Failed to load analytics:", err);
      if (!summary) setError("Failed to load analytics data.");
    } finally {
      setLoading(false);
    }
  };

  // Initial session verification
  useEffect(() => {
    const verifyAndLoad = async () => {
      const sessionId = sessionStorage.getItem("sessionId");
      if (!sessionId) {
        setLoading(false);
        return;
      }

      try {
        const response = await sessionService.validateSession(sessionId);
        if (response.success && response.data === true) {
          setSessionValid(true);
          loadAnalyticsData("YEAR");
        } else {
          setLoading(false);
        }
      } catch (err) {
        console.error("Session validation failed:", err);
        setLoading(false);
      }
    };

    verifyAndLoad();
  }, []);

  // Live polling (range-safe)
  useEffect(() => {
    if (!isSessionValid) return;

    const intervalId = setInterval(() => {
      loadAnalyticsData(range, true);
    }, 10000);

    return () => clearInterval(intervalId);
  }, [isSessionValid, range]);

  const handleCardClick = (period) => {
    const map = {
      "24h": "TODAY",
      "week": "WEEK",
      "month": "MONTH",
      "year": "YEAR"
    };

    const selectedRange = map[period];
    setRange(selectedRange);
    loadAnalyticsData(selectedRange);
  };

  if (loading && !summary) return <div className="loading-screen">Verifying session...</div>;
  if (!isSessionValid) return <SessionExpiredView />;

  return (
    <div className="analytics-container">
      {error && <div className="error-message">{error}</div>}

      <div className="page-header">
        <h2>Donation Analytics</h2>
        <div className="live-indicator">
          <span className="dot"></span> Live Updates
        </div>
      </div>

      {summary && <SummaryCards data={summary} onCardClick={handleCardClick} />}

      <div className="analytics-grid">
        <div className="analytics-card">
          <TimelineChart data={timeline} range={range} />
        </div>
        <div className="analytics-card">
          <DonorTable data={donors} />
        </div>
      </div>
    </div>
  );
}
