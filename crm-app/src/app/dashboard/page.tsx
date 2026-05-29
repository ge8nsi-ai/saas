export default function DashboardPage() {
  // Mock data for initial UI build
  const metrics = [
    { label: 'Total Clients', value: '1,248', trend: '+12%' },
    { label: 'Appointments Today', value: '14', trend: 'Stable' },
    { label: 'Revenue (MTD)', value: '$24,500', trend: '+5%' },
  ];

  const upcomingAppointments = [
    { id: 1, client: 'Sarah Jenkins', service: 'Botox Consultation', time: '10:00 AM', status: 'Confirmed' },
    { id: 2, client: 'Emily Chen', service: 'HydraFacial', time: '11:30 AM', status: 'Pending' },
    { id: 3, client: 'Jessica Miller', service: 'Laser Hair Removal', time: '1:00 PM', status: 'Confirmed' },
  ];

  return (
    <div className="space-y-6">
      {/* Metrics Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric) => (
          <div key={metric.label} className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500">{metric.label}</h3>
            <div className="mt-2 flex items-baseline justify-between">
              <p className="text-3xl font-semibold text-gray-900">{metric.value}</p>
              <span className={`text-sm font-medium ${metric.trend.startsWith('+') ? 'text-green-600' : 'text-gray-500'}`}>
                {metric.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Appointments List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-medium text-gray-900">Today&apos;s Appointments</h2>
          <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">View All</button>
        </div>
        <div className="divide-y divide-gray-100">
          {upcomingAppointments.map((apt) => (
            <div key={apt.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div>
                <p className="text-sm font-medium text-gray-900">{apt.client}</p>
                <p className="text-sm text-gray-500">{apt.service}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{apt.time}</p>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${
                  apt.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {apt.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
