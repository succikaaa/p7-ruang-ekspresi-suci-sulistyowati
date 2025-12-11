import { FaCalendarAlt, FaClock } from 'react-icons/fa'

function JadwalProgram() {
  const jadwal = [
    {
      id: 1,
      hari: "Setiap Pagi",
      waktu: "08:00 - 12:00 WIB",
      kegiatan: "Ideathons, Career Talks, dan Live Classes Internal",
      color: "bg-yellow-100"
    },
    {
      id: 2,
      hari: "Setiap Sore",
      waktu: "16:00 - 19:00 WIB",
      kegiatan: "Project Work, Mentoring, dan Collaborative Session",
      color: "bg-green-100"
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center space-x-2 bg-blue-100 px-4 py-2 rounded-full mb-4">
            <FaCalendarAlt className="text-blue-600" />
            <span className="text-blue-700 font-semibold">Setiap Sabtu</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Jadwal & <span className="text-blue-600">Program Kegiatan</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Program terstruktur yang dirancang untuk mengoptimalkan pembelajaran dan pengembangan skill terbaik
          </p>
        </div>

        {/* Jadwal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {jadwal.map((item) => (
            <div 
              key={item.id}
              className={`${item.color} rounded-2xl p-8 border-2 border-transparent hover:border-blue-400 transition-all duration-300`}
            >
              <div className="flex items-start space-x-4">
                <div className="bg-white rounded-full p-3 shadow-md">
                  <FaClock className="text-2xl text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.hari}
                  </h3>
                  <p className="text-blue-600 font-semibold mb-3">
                    {item.waktu}
                  </p>
                  <p className="text-gray-700 text-sm">
                    {item.kegiatan}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default JadwalProgram