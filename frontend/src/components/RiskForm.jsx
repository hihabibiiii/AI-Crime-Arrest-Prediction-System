import { useState } from "react";
import api from "../api";

export default function RiskForm({ onResult, setLoading }) {
  const [form, setForm] = useState({
    primary_type: "",
    description: "",
    location_description: "",
    domestic: 0,
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    hour: "",
    dayofweek: "",
    latitude: "",
    longitude: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setForm({
      ...form,
      [e.target.name]: isNaN(value) ? value : Number(value),
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Validate required fields
    if (
      !form.primary_type ||
      !form.description ||
      !form.location_description ||
      !form.hour ||
      !form.dayofweek ||
      !form.latitude ||
      !form.longitude
    ) {
      setError("Please fill in all required fields");
      setLoading(false);
      return;
    }

    try {
      const payload = {
        primary_type: Number(form.primary_type),
        description: Number(form.description),
        location_description: Number(form.location_description),
        domestic: Number(form.domestic),
        year: Number(form.year),
        month: Number(form.month),
        hour: Number(form.hour),
        dayofweek: Number(form.dayofweek),
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
      };

      const res = await api.post("/predict", payload);
      onResult(res.data);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail ||
          "Prediction failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 rounded-2xl bg-black/40 backdrop-blur-lg border border-cyan-500/20"
    >
      <h2 className="text-2xl text-cyan-400 mb-4">Risk Prediction</h2>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-500/20 border border-red-500/40 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Crime Type */}
      <label className="text-sm text-gray-400">Crime Type *</label>
      <select
        name="primary_type"
        value={form.primary_type}
        onChange={handleChange}
        className="w-full mb-3 p-3 rounded-lg bg-black/60 border border-cyan-500/20 text-white"
        required
      >
        <option value="">Select crime type...</option>
        <option value="0">Homicide</option>
        <option value="1">Criminal Sexual Assault</option>
        <option value="2">Robbery</option>
        <option value="3">Aggravated Assault</option>
        <option value="4">Burglary</option>
        <option value="5">Theft</option>
        <option value="6">Motor Vehicle Theft</option>
      </select>

      {/* Description */}
      <label className="text-sm text-gray-400">Description *</label>
      <select
        name="description"
        value={form.description}
        onChange={handleChange}
        className="w-full mb-3 p-3 rounded-lg bg-black/60 border border-cyan-500/20 text-white"
        required
      >
        <option value="">Select description...</option>
        <option value="0">First</option>
        <option value="1">Attempt</option>
        <option value="2">Aggravated</option>
      </select>

      {/* Location Description */}
      <label className="text-sm text-gray-400">Location *</label>
      <select
        name="location_description"
        value={form.location_description}
        onChange={handleChange}
        className="w-full mb-3 p-3 rounded-lg bg-black/60 border border-cyan-500/20 text-white"
        required
      >
        <option value="">Select location...</option>
        <option value="0">Street</option>
        <option value="1">Residence</option>
        <option value="2">Commercial</option>
        <option value="3">Vehicle</option>
      </select>

      {/* Domestic */}
      <label className="text-sm text-gray-400">Domestic Crime</label>
      <select
        name="domestic"
        value={form.domestic}
        onChange={handleChange}
        className="w-full mb-3 p-3 rounded-lg bg-black/60 border border-cyan-500/20 text-white"
      >
        <option value={0}>No</option>
        <option value={1}>Yes</option>
      </select>

      {/* Year */}
      <label className="text-sm text-gray-400">Year</label>
      <select
        name="year"
        value={form.year}
        onChange={handleChange}
        className="w-full mb-3 p-3 rounded-lg bg-black/60 border border-cyan-500/20 text-white"
      >
        {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - i).map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>

      {/* Month */}
      <label className="text-sm text-gray-400">Month</label>
      <select
        name="month"
        value={form.month}
        onChange={handleChange}
        className="w-full mb-3 p-3 rounded-lg bg-black/60 border border-cyan-500/20 text-white"
      >
        {[
          "Jan", "Feb", "Mar", "Apr", "May", "Jun",
          "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ].map((month, i) => (
          <option key={i} value={i + 1}>
            {month}
          </option>
        ))}
      </select>

      {/* Day of Week */}
      <label className="text-sm text-gray-400">Day of Week *</label>
      <select
        name="dayofweek"
        value={form.dayofweek}
        onChange={handleChange}
        className="w-full mb-3 p-3 rounded-lg bg-black/60 border border-cyan-500/20 text-white"
        required
      >
        <option value="">Select day...</option>
        <option value={0}>Monday</option>
        <option value={1}>Tuesday</option>
        <option value={2}>Wednesday</option>
        <option value={3}>Thursday</option>
        <option value={4}>Friday</option>
        <option value={5}>Saturday</option>
        <option value={6}>Sunday</option>
      </select>

      {/* Hour */}
      <label className="text-sm text-gray-400">Hour (0–23) *</label>
      <select
        name="hour"
        value={form.hour}
        onChange={handleChange}
        className="w-full mb-3 p-3 rounded-lg bg-black/60 border border-cyan-500/20 text-white"
        required
      >
        <option value="">Select hour...</option>
        {Array.from({ length: 24 }, (_, i) => (
          <option key={i} value={i}>
            {String(i).padStart(2, "0")}:00
          </option>
        ))}
      </select>

      {/* Latitude */}
      <label className="text-sm text-gray-400">Latitude (41–42) *</label>
      <input
        name="latitude"
        type="number"
        step="0.0001"
        min="41"
        max="42"
        placeholder="e.g., 41.8781"
        value={form.latitude}
        onChange={handleChange}
        className="w-full mb-3 p-3 rounded-lg bg-black/60 border border-cyan-500/20 text-white placeholder-gray-600"
        required
      />

      {/* Longitude */}
      <label className="text-sm text-gray-400">Longitude (-88 to -87) *</label>
      <input
        name="longitude"
        type="number"
        step="0.0001"
        min="-88"
        max="-87"
        placeholder="e.g., -87.6298"
        value={form.longitude}
        onChange={handleChange}
        className="w-full mb-3 p-3 rounded-lg bg-black/60 border border-cyan-500/20 text-white placeholder-gray-600"
        required
      />

      <button
        type="submit"
        className="w-full mt-4 py-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400 text-cyan-400 font-semibold transition"
      >
        Predict Arrest Risk
      </button>
    </form>
  );
}