import React from 'react';

interface SuccessStoryCardProps {
  salary: string;
  studentName: string;
  studentRole: string;
  studentImage: string;
  company: string;
  companyBadge?: boolean;
}

export function SuccessStoryCard({
  salary,
  studentName,
  studentRole,
  studentImage,
  company,
  companyBadge = true,
}: SuccessStoryCardProps) {
  return (
    <div className="min-w-full md:min-w-[450px] bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl p-8 text-white flex-shrink-0">
      {/* Company Badge */}
      {companyBadge && (
        <div className="inline-block px-4 py-1 bg-blue-950 text-blue-200 text-xs font-semibold rounded-full mb-6">
          {company}
        </div>
      )}

      {/* Salary Section */}
      <div className="mb-8">
        <p className="text-xs text-blue-200 mb-1">PACKAGE</p>
        <h3 className="text-4xl font-bold">{salary}</h3>
      </div>

      {/* Quote Icon */}
      <div className="mb-8">
        <svg
          className="w-8 h-8 text-blue-300 opacity-80"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.5-5-7-5S0 5 0 8v3s0 5 3 7 3 4 3 4zm8 0c3 0 7-1 7-8V5c0-1.25-4.5-5-7-5s-7 3.75-7 7v3s0 5 3 7 3 4 3 4z" />
        </svg>
      </div>

      {/* Profile Section */}
      <div className="flex items-center gap-4">
        {/* Profile Image */}
        <div className="w-16 h-16 rounded-full bg-blue-200 flex-shrink-0 overflow-hidden border-2 border-blue-300">
          <img
            src={studentImage}
            alt={studentName}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Student Info */}
        <div>
          <h4 className="font-bold text-lg">{studentName}</h4>
          <p className="text-blue-100 text-sm">{studentRole}</p>
        </div>
      </div>
    </div>
  );
}
