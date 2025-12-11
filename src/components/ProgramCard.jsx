import { FaComments, FaChalkboardTeacher, FaCode, FaUserTie } from 'react-icons/fa'

function ProgramCard() {
  const programs = [
    {
      id: 1,
      icon: <FaComments className="text-4xl text-yellow-600" />,
      title: "Career Talks",
      description: "Sesi sharing dari praktisi industri dan alumni sukses",
      color: "bg-yellow-100"
    },
    {
      id: 2,
      icon: <FaChalkboardTeacher className="text-4xl text-green-600" />,
      title: "Live Classes",
      description: "Kelas tambahan skill development dan workshop teknis",
      color: "bg-green-100"
    },
    {
      id: 3,
      icon: <FaCode className="text-4xl text-blue-600" />,
      title: "Project Work",
      description: "Mengerjakan project nyata dengan bimbingan mentor",
      color: "bg-blue-100"
    },
    {
      id: 4,
      icon: <FaUserTie className="text-4xl text-pink-600" />,
      title: "Mentoring",
      description: "Sesi konsultasi personal dengan mentor berpengalaman",
      color: "bg-pink-100"
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program) => (
            <div 
              key={program.id}
              className={`${program.color} rounded-2xl p-8 hover:shadow-lg transition-all duration-300 cursor-pointer`}
            >
              <div className="mb-4">{program.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {program.title}
              </h3>
              <p className="text-gray-700 text-sm">
                {program.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProgramCard