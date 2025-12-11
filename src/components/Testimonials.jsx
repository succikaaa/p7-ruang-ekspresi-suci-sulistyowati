import avatar1 from '../assets/images/avatar1.png'
import avatar2 from '../assets/images/avatar2.png'
import avatar3 from '../assets/images/avatar3.png'
import avatar4 from '../assets/images/avatar4.png'
import avatar5 from '../assets/images/avatar5.png'
import avatar6 from '../assets/images/avatar6.png'

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Suci Sulistyowati",
      role: "Mahasiswa Sistem Informasi",
      message: "Kolaborasi antar disiplin ilmu, di sini saya bisa bertemu dengan banyak hal dari berbagai disiplin ilmu",
      image: avatar1
    },
    {
      id: 2,
      name: "Neil",
      role: "Mahasiswa Sistem Informasi",
      message: "Kolaborasi antar disiplin ilmu, di sini saya bisa bertemu dengan banyak hal dari berbagai disiplin ilmu",
      image: avatar2
    },
    {
      id: 3,
      name: "Nova",
      role: "Mahasiswa Sistem Informasi",
      message: "Kolaborasi antar disiplin ilmu, di sini saya bisa bertemu dengan banyak hal dari berbagai disiplin ilmu",
      image: avatar3
    },
    {
      id: 4,
      name: "Kia",
      role: "Mahasiswa Sistem Informasi",
      message: "Kolaborasi antar disiplin ilmu, di sini saya bisa bertemu dengan banyak hal dari berbagai disiplin ilmu",
      image: avatar4
    },
    {
      id: 5,
      name: "Zulfa",
      role: "Mahasiswa Sistem Informasi",
      message: "Kolaborasi antar disiplin ilmu, di sini saya bisa bertemu dengan banyak hal dari berbagai disiplin ilmu",
      image: avatar5
    },
    {
      id: 6,
      name: "Balqis",
      role: "Mahasiswa Sistem Informasi",
      message: "Kolaborasi antar disiplin ilmu, di sini saya bisa bertemu dengan banyak hal dari berbagai disiplin ilmu",
      image: avatar6
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What <span className="text-blue-600">Students Say</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Testimonial dari mahasiswa yang telah bergabung dengan Ruang Ekspresi
          </p>
        </div>

        {/* Grid 3 kolom */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testi) => (
            <div 
              key={testi.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-start space-x-4">
                <img 
                  src={testi.image} 
                  alt={testi.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-blue-100"
                />
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 mb-1">
                    {testi.name}
                  </h4>
                  <p className="text-sm text-blue-600 mb-3">
                    {testi.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {testi.message}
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

export default Testimonials