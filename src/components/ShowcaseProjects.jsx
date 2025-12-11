import { useState } from 'react'
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt } from 'react-icons/fa'

function ShowcaseProjects() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const projects = [
    {
      id: 1,
      category: "UI/UX Design",
      title: "Creative Portfolio Platform",
      description: "Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
      team: [
        { 
          name: "Suci Sulistyowati", 
          role: "Frontend Developer", 
          avatar: "https://i.pravatar.cc/150?img=1" 
        },
        { 
          name: "Neil", 
          role: "Frontend Developer", 
          avatar: "https://i.pravatar.cc/150?img=2" 
        },
        { 
          name: "Nova", 
          role: "Frontend Developer", 
          avatar: "https://i.pravatar.cc/150?img=3" 
        }
      ]
    },
    {
      id: 2,
      category: "Web Development",
      title: "Creative Portfolio Platform",
      description: "Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80",
      team: [
        { 
          name: "Kia", 
          role: "Frontend Developer", 
          avatar: "https://i.pravatar.cc/150?img=4" 
        },
        { 
          name: "Zulfa", 
          role: "Frontend Developer", 
          avatar: "https://i.pravatar.cc/150?img=5" 
        },
        { 
          name: "Balqis", 
          role: "Frontend Developer", 
          avatar: "https://i.pravatar.cc/150?img=6" 
        }
      ]
    },
    {
      id: 3,
      category: "Mobile Development",
      title: "Creative Portfolio Platform",
      description: "Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
      team: [
        { 
          name: "Suci", 
          role: "Frontend Developer", 
          avatar: "https://i.pravatar.cc/150?img=7" 
        },
        { 
          name: "Neil", 
          role: "Frontend Developer", 
          avatar: "https://i.pravatar.cc/150?img=8" 
        },
        { 
          name: "Capa", 
          role: "Frontend Developer", 
          avatar: "https://i.pravatar.cc/150?img=9" 
        }
      ]
    }
  ]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const currentProject = projects[currentIndex]

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Showcase <span className="text-blue-600">Student Projects</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Karya-karya inovatif yang telah dihasilkan oleh mahasiswa dalam program Ruang Ekspresi
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-7xl mx-auto">
          {/* Navigation Buttons */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 bg-white rounded-full p-4 shadow-xl hover:bg-gray-50 transition-all duration-300 border-2 border-gray-200"
            aria-label="Previous project"
          >
            <FaChevronLeft className="text-gray-700 text-xl" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 bg-white rounded-full p-4 shadow-xl hover:bg-gray-50 transition-all duration-300 border-2 border-gray-200"
            aria-label="Next project"
          >
            <FaChevronRight className="text-gray-700 text-xl" />
          </button>

          {/* Project Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left Side - Project Info */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                {/* Category Badge */}
                <span className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-6 w-fit">
                  {currentProject.category}
                </span>
                
                {/* Title */}
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {currentProject.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 mb-8 leading-relaxed">
                  {currentProject.description}
                </p>

                {/* Team Members */}
                <div className="mb-8">
                  <p className="font-semibold text-gray-900 mb-4">Tim Pembuat :</p>
                  <div className="space-y-4">
                    {currentProject.team.map((member, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <img 
                          src={member.avatar} 
                          alt={member.name}
                          className="w-12 h-12 rounded-full object-cover border-2 border-blue-100"
                        />
                        <div>
                          <p className="font-semibold text-gray-900">{member.name}</p>
                          <p className="text-sm text-gray-500">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 flex items-center space-x-2 w-fit shadow-lg hover:shadow-xl">
                  <FaExternalLinkAlt />
                  <span>Live Demo</span>
                </button>
              </div>

              {/* Right Side - Project Image */}
              <div className="relative h-full min-h-[400px] lg:min-h-[600px]">
                <img 
                  src={currentProject.image}
                  alt={currentProject.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent lg:hidden"></div>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-3">
            {projects.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all duration-300 rounded-full ${
                  idx === currentIndex 
                    ? 'bg-blue-600 w-12 h-3' 
                    : 'bg-gray-300 hover:bg-gray-400 w-3 h-3'
                }`}
                aria-label={`Go to project ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Project Counter */}
        <div className="text-center mt-6">
          <p className="text-gray-500 text-sm">
            Project {currentIndex + 1} of {projects.length}
          </p>
        </div>
      </div>
    </section>
  )
}

export default ShowcaseProjects