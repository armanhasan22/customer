import React from 'react';

const Status = ({ tasks, resolved, onComplete }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Task Status</h2>
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Tasks</h3>
        {tasks.length === 0 ? (
          <p>No tasks selected.</p>
        ) : (
          <ul className="space-y-2">
            {tasks.map((ticket) => (
              <div key={ticket.id} className="flex flex-col gap-5 bg-white rounded p-5 shadow-2xl">
                <h1 className="text-[#001931] font-semibold text-[18px]">{ticket.title}</h1>
                <button
                  className="btn btn-primary border-none bg-[#02A53B] h-[43px]"
                  onClick={() => onComplete(ticket)}
                >
                  Complete
                </button>
              </div>
            ))}
          </ul>
        )}
      </div>
      <div>
        <h3 className="font-semibold mb-2">Resolved</h3>
        {resolved.length === 0 ? (
          <p>No resolved tasks.</p>
        ) : (
          <div className="space-y-3">
            {resolved.map((ticket) => (
              <div key={ticket.id} className="rounded-xl p-5 bg-[#E0E7FF]">
                <p>{ticket.title}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Status;