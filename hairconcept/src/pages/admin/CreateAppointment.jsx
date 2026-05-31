import React, { useState } from "react";
import API from "../../api/api";

const CreateAppointment = () => {

  const [formData, setFormData] =
    useState({
      name: "",
      phone: "",
      email: "",
      service: "",
      date: "",
    });

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      setError("");

      setMessage("");

      const res = await API.post(
        "/book-appointment",
        formData
      );

      setMessage(
        res.data.message
      );

      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        date: "",
      });

    } catch (error) {

      setError(
        error.response?.data
          ?.message ||
          "Something went wrong"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="bg-black text-white min-h-screen mt-25 p-6">

      <div className="max-w-3xl mx-auto">

        {/* HEADER */}
        <div className="mb-10">

          <span className="inline-block px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-semibold">
            ADMIN PANEL
          </span>

          <h1 className="mt-5 text-5xl font-black">
            Create Appointment
          </h1>

          <p className="mt-3 text-zinc-400">
            Create new appointment for
            customer
          </p>

        </div>

        {/* FORM */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* NAME */}
            <div>

              <label className="block mb-2 text-zinc-300 font-medium">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                required
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              />

            </div>

            {/* PHONE */}
            <div>

              <label className="block mb-2 text-zinc-300 font-medium">
                Phone Number
              </label>

              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              />

            </div>

            {/* EMAIL */}
            <div>

              <label className="block mb-2 text-zinc-300 font-medium">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              />

            </div>

            {/* SERVICE */}
            <div>

              <label className="block mb-2 text-zinc-300 font-medium">
                Service
              </label>

              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              >

                <option value="">
                  Select Service
                </option>

                <option value="Hair Transplant">
                  Hair Transplant
                </option>

                <option value="PRP Treatment">
                  PRP Treatment
                </option>

                <option value="Hair Consultation">
                  Hair Consultation
                </option>

                <option value="Scalp Treatment">
                  Scalp Treatment
                </option>

              </select>

            </div>

            {/* DATE */}
            <div>

              <label className="block mb-2 text-zinc-300 font-medium">
                Appointment Date
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
              />

            </div>

            {/* ERROR */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            {/* SUCCESS */}
            {message && (
              <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-3 rounded-xl">
                {message}
              </div>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 transition-all duration-300 py-4 rounded-xl font-bold text-lg"
            >

              {loading
                ? "Creating..."
                : "Create Appointment"}

            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default CreateAppointment;