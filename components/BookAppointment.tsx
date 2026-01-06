"use client";

import { useState } from "react";

const BookAppointment = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(e.currentTarget);

    const res = await fetch("/api/book-appointment", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setLoading(false);

    if (res.ok) {
      setMessage("Appointment request sent successfully.");
      e.currentTarget.reset();
    } else {
      setMessage(data.error || "Something went wrong. Try again.");
    }
  };

  return (
    <section
      id="appointment"
      className="w-full bg-gray-50 py-14 sm:py-20"
    >
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800">
          Book Appointment
        </h2>

        <p className="mt-3 text-center text-gray-600">
          Fill in the details below and we will contact you shortly.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 bg-white shadow-lg rounded-2xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name of Patient *
            </label>
            <input
              type="text"
              name="name"
              required
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Age */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Age *
            </label>
            <input
              type="number"
              name="age"
              required
              min={0}
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Booking Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Booking Date *
            </label>
            <input
              type="date"
              name="date"
              required
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Issue */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Health Issue (Optional)
            </label>
            <input
              type="text"
              name="issue"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Prescription */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">
              Previous Prescription (Optional)
            </label>
            <input
              type="file"
              name="prescription"
              accept=".jpg,.jpeg,.png,.pdf"
              className="mt-2 w-full text-sm text-red-500 cursor-pointer"
            />
          </div>

          {/* Submit */}
          <div className="md:col-span-2 text-center">
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Book Appointment"}
            </button>

            {message && (
              <p className="mt-4 text-sm text-gray-700">{message}</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default BookAppointment;
