import React, { useState } from 'react';
import { Filter, ArrowUpDown, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';

export const TicketsPage = () => {
  const [tickets] = useState([
    {
      id: 1,
      title: "Contact Email not Linked",
      customer: "Tom Cruise",
      avatar: "https://i.pravatar.cc/150?img=1",
      date: "May 26, 2019",
      time: "8:30 PM",
      updated: "1 day ago",
      priority: "HIGH",
      customerDate: "on 24.05.2019"
    },
    {
      id: 2,
      title: "Adding Images to Featured Posts",
      customer: "Matt Damon",
      avatar: "https://i.pravatar.cc/150?img=2",
      date: "May 26, 2019",
      time: "9:00 AM",
      updated: "1 day ago",
      priority: "LOW",
      customerDate: "on 24.05.2019"
    },
    {
      id: 3,
      title: "When will I be charged this month?",
      customer: "Robert Downey",
      avatar: "https://i.pravatar.cc/150?img=3",
      date: "May 26, 2019",
      time: "7:30 PM",
      updated: "1 day ago",
      priority: "HIGH",
      customerDate: "on 24.05.2019"
    },
    {
      id: 4,
      title: "Payment not going through",
      customer: "Christian Bale",
      avatar: "https://i.pravatar.cc/150?img=4",
      date: "May 25, 2019",
      time: "9:00 PM",
      updated: "2 days ago",
      priority: "NORMAL",
      customerDate: "on 24.05.2019"
    },
    {
      id: 5,
      title: "Unable to add replies",
      customer: "Henry Cavil",
      avatar: "https://i.pravatar.cc/150?img=5",
      date: "May 25, 2019",
      time: "6:00 PM",
      updated: "2 days ago",
      priority: "HIGH",
      customerDate: "on 22.05.2019"
    },
    {
      id: 6,
      title: "Downtime since last week",
      customer: "Chris Evans",
      avatar: "https://i.pravatar.cc/150?img=6",
      date: "May 25, 2019",
      time: "8:00 PM",
      updated: "3 days ago",
      priority: "NORMAL",
      customerDate: "on 21.05.2019"
    },
    {
      id: 7,
      title: "Referral Bonus",
      customer: "Sam Smith",
      avatar: "https://i.pravatar.cc/150?img=7",
      date: "May 25, 2019",
      time: "7:45 PM",
      updated: "4 days ago",
      priority: "LOW",
      customerDate: "on 22.05.2019"
    },
    {
      id: 8,
      title: "How do I change my password?",
      customer: "Steve Rogers",
      avatar: "https://i.pravatar.cc/150?img=8",
      date: "May 24, 2019",
      time: "5:00 PM",
      updated: "5 days ago",
      priority: "NORMAL",
      customerDate: "on 21.05.2019"
    }
  ]);

  const getPriorityStyle = (priority) => {
    switch(priority) {
      case 'HIGH':
        return 'bg-red-100 text-red-600 border-red-200';
      case 'LOW':
        return 'bg-yellow-100 text-yellow-600 border-yellow-200';
      case 'NORMAL':
        return 'bg-emerald-100 text-emerald-600 border-emerald-200';
      default:
        return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <article className="bg-white rounded-lg shadow-sm">
          <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <h1 className="text-lg font-semibold text-gray-900">All tickets</h1>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                <ArrowUpDown size={16} />
                Sort
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                <Filter size={16} />
                Filter
              </button>
            </div>
          </header>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ticket details
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="w-12"></th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={ticket.avatar} 
                          alt={`${ticket.customer} avatar`}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <h2 className="text-sm font-medium text-gray-900">
                            {ticket.title}
                          </h2>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Updated {ticket.updated}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm text-gray-900">{ticket.customer}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{ticket.customerDate}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm text-gray-900">{ticket.date}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{ticket.time}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getPriorityStyle(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        className="text-gray-400 hover:text-gray-600 transition-colors"
                        aria-label="More options"
                      >
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <footer className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Rows per page:</span>
              <select className="px-2 py-1 text-sm border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>8</option>
                <option>16</option>
                <option>24</option>
                <option>32</option>
              </select>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">1-8 of 1240</span>
              <div className="flex items-center gap-1">
                <button 
                  className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={18} />
                </button>
                <button 
                  className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Next page"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
};
