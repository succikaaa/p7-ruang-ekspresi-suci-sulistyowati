import { FaLightbulb, FaPalette, FaUsers, FaHandsHelping } from 'react-icons/fa'

function EmpatPilar() {
  const pilar = [
    {
      id: 1,
      icon: <FaLightbulb className="text-4xl text-yellow-600" />,
      title: "Ideation",
      description: "Mengembangkan ide-ide kreatif dari inovasi melalui brainstorming dan diskusi ideation yang terarah.",
      color: "bg-yellow-100"
    },
    {
      id: 2,
      icon: <FaPalette className="text-4xl text-green-600" />,
      title: "Creation",
      description: "Mewujudkan ide menjadi karya nyata dengan dukungan tools dan bimbingan teknis.",
      color: "bg-green-100"
    },
    {
      id: 3,
      icon: <FaUsers className="text-4xl text-blue-600" />,
      title: "Collaboration",
      description: "Bekerja sama dalam tim multidisiplin untuk menghasilkan karya yang komprehensif.",
      color: "bg-blue-100"
    },
    {
      id: 4,
      icon: <FaHandsHelping className="text-4xl text-pink-600" />,
      title: "Guidance & Support",
      description: "Mendapat bimbingan dari mentor berpengalaman dan dukungan komunitas pembelajaran.",
      color: "bg-pink-100"
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Empat Pilar <span className="text-blue-600">Ruang Ekspresi</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kompetensi yang dikembangkan untuk mengoptimalkan potensi kreatif mahasiswa melalui pendekatan holistik
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pilar.map((item) => (
            <div 
              key={item.id}
              className={`${item.color} rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300`}
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EmpatPilar