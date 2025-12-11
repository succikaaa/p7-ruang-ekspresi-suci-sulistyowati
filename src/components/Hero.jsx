import heroImage from '../assets/images/hero-meeting.png'

function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-white py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              RUANG EKSPRESI: <span className="text-blue-600">Wadah kreatif & Kompetitif Mahasiswa</span>
            </h1>
            
            {/* Pills/Tags */}
            <div className="flex flex-wrap gap-3 mt-8">
              <span className="px-6 py-2 bg-yellow-200 text-yellow-900 rounded-full font-medium text-sm">
                Ideation
              </span>
              <span className="px-6 py-2 bg-green-200 text-green-900 rounded-full font-medium text-sm">
                Creation
              </span>
              <span className="px-6 py-2 bg-blue-200 text-blue-900 rounded-full font-medium text-sm">
                Collaboration
              </span>
              <span className="px-6 py-2 bg-pink-200 text-pink-900 rounded-full font-medium text-sm">
                Guidance & Support
              </span>
            </div>
          </div>

          {/* Right Image */}
          <div>
            <img 
              src={heroImage}
              alt="Students collaborating" 
              className="rounded-3xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero