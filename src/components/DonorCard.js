// src/components/DonorCard.js
import React from "react";

export default function DonorCard({ profile, onRequest }) {
  const img =
    profile.photo_url ||
    profile.photo ||
    "https://via.placeholder.com/80?text=User";

  const available = profile.can_donate_now;

  // Support both backend field names safely
  const nextPossible =
    profile.next_possible_donation_date ||
    profile.next_possible_donation ||
    profile.next_donation_date ||
    "N/A";

  const lastDonation = profile.last_donation || "N/A";

  // Format readable dates if ISO strings are present
  const formatDate = (d) => {
    try {
      return d && d !== "N/A"
        ? new Date(d).toLocaleDateString()
        : "N/A";
    } catch {
      return "N/A";
    }
  };

  return (
    <div className="card mb-3 shadow-sm bg-primary bg-opacity-10">
      <div className="card-body d-flex justify-content-between align-items-center">
        {/* Donor info */}
        <div className="d-flex align-items-center">
          <div
            style={{
              width: 80,
              height: 80,
              overflow: "hidden",
              borderRadius: 8,
              marginRight: 12,
            }}
          >
            <img
              src={img}
              alt={profile.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
          <div>
            <h5 className="mb-1">
              {profile.name}{" "}
              <small className="badge bg-danger ms-2">
                {profile.blood_group}
              </small>
            </h5>
            <p className="mb-1">Living in {profile.city}</p>

            <small className="text-muted">
              {!available
                ? `Last blood donate: ${formatDate(lastDonation)} • Can donate again: ${formatDate(
                    nextPossible
                  )}`
                : "Available to donate blood."}
            </small>
          </div>
        </div>

        {/* Request button + bio */}
        <div className="text-end">
          <p className="mb-2">{profile.bio || ""}</p>
          <button
            className="btn btn-sm btn-primary"
            disabled={!available}
            onClick={() => onRequest(profile)}
          >
            Request
          </button>
        </div>
      </div>
    </div>
  );
}
