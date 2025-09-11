import React from 'react';

// Chart Bar Icon
const ChartBarIcon = ({ className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 24 24"
    className={className}
    {...props}
  >
    <path d="M3 3a1 1 0 0 0-1 1v16h18a1 1 0 1 0 0-2H4V4a1 1 0 0 0-1-1z" />
    <path d="M7 14a1 1 0 0 0-1 1v3h2v-3a1 1 0 0 0-1-1zm5-4a1 1 0 0 0-1 1v7h2v-7a1 1 0 0 0-1-1zm5-4a1 1 0 0 0-1 1v11h2V7a1 1 0 0 0-1-1z" />
  </svg>
);

// Check Circle Icon
const CheckCircleIcon = ({ className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 24 24"
    className={className}
    {...props}
  >
    <path d="M12 2a10 10 0 1 0 10 10A10.012 10.012 0 0 0 12 2zm-1 15-5-5 1.41-1.42L11 14.17l6.59-6.59L19 9z" />
  </svg>
);

function ProgressBar({ total, current }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      {/* Circles */}
      <div className="d-flex align-items-center" style={{ gap: '0.5rem' }}>
        {Array.from({ length: total }).map((_, index) => {
          const circleStyle = { width: '2rem', height: '2rem' };
          if (index < current - 1) {
            return <CheckCircleIcon key={index} className="text-secondary" style={circleStyle} />;
          }
          if (index === current - 1) {
            return (
              <div
                key={index}
                className="rounded-circle bg-dark d-flex align-items-center justify-content-center"
                style={circleStyle}
              >
                <CheckCircleIcon className="text-white" style={{ width: '2rem', height: '2rem' }} />
              </div>
            );
          }
          return (
            <div
              key={index}
              className="rounded-circle bg-light border"
              style={circleStyle}
            ></div>
          );
        })}
      </div>

      {/* Summary Button */}
      <button className="btn btn-link text-secondary text-decoration-none d-flex align-items-center gap-2">
        <ChartBarIcon className="text-info" style={{ width: '1.5rem', height: '1.5rem' }} />
        <span className="fw-semibold">Summary</span>
      </button>
    </div>
  );
}

export default ProgressBar;
