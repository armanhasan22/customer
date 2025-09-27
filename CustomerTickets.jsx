import React from 'react';

const CustomerTickets = ({ tickets, onClick }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Customer Tickets</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="card bg-base-100 shadow-md cursor-pointer hover:shadow-lg"
            onClick={() => onClick(ticket)}
          >
            <div className="card-body flex flex-col items-stretch space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-semibold">{ticket.title}</h3>
                <span
                  className={`flex items-center gap-1 px-2 py-1 text-sm rounded whitespace-nowrap ${
                    ticket.status === 'Open' ? 'bg-green-200' : 'bg-yellow-200'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      ticket.status === 'Open' ? 'bg-green-600' : 'bg-yellow-600'
                    }`}
                  ></span>
                  {ticket.status}
                </span>
              </div>
              <p>{ticket.description}</p>
              <div className="flex justify-between mt-2 text-sm text-gray-600 gap-2">
                <div className="flex justify-between gap-2">
                  <p>{ticket.id}</p>
                  <p
                    className={`font-medium ${
                      ticket.priority === 'Low'
                        ? 'text-green-600'
                        : ticket.priority === 'Medium'
                        ? 'text-yellow-600'
                        : 'text-red-600'
                    }`}
                  >
                    {ticket.priority}
                  </p>
                </div>
                <div className="flex justify-between gap-2">
                  <p>{ticket.customer}</p>
                  <p>{ticket.createdAt}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerTickets;