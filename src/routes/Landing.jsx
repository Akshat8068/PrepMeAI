import { Link } from 'react-router-dom';
import SectionHeader from '../components/SectionHeader';
import FeatureCard from '../components/FeatureCard';

export default function Landing() {
  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered Prep',
      description: 'Personalized question banks based on your skills.'
    },
    {
      icon: '🚀',
      title: 'Real-World Projects',
      description: 'Build portfolio-worthy apps the right way.'
    },
    {
      icon: '🎯',
      title: 'Mentorship',
      description: '1:1 guidance to level up faster.'
    },
    {
      icon: '💼',
      title: 'Job-Ready Skills',
      description: 'Master the tech stack companies actually use.'
    },
    {
      icon: '⚡',
      title: 'Fast-Track Learning',
      description: 'Structured paths that get you hired faster.'
    },
    {
      icon: '🎓',
      title: 'Expert-Led Content',
      description: 'Learn from developers who have been there.'
    }
  ];

  const testimonials = [
    {
      text: 'Eskills ne mera confidence next level pe le gaya. UI clean, learning fun.',
      name: 'Priya Sharma',
      role: 'Frontend Developer'
    },
    {
      text: 'Interview prep was actually enjoyable. Got placed in 2 months!',
      name: 'Rahul Verma',
      role: 'Full Stack Developer'
    },
    {
      text: 'Best platform for learning modern tech. Projects are fire.',
      name: 'Ananya Singh',
      role: 'Software Engineer'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-200 to-cyan-200">
      <section className="max-w-screen-xl mx-auto px-4 md:px-6 py-20 md:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Ship Skills. Land Offers. ⚡
          </h1>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            Learn, build, and prep like a pro. Modern frontend, AI-ready learning, and interview drills—wrapped in a clean Gen-Z UI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5 transition"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-gray-300 text-gray-900 font-semibold rounded-xl hover:bg-gray-50 hover:shadow-xl hover:-translate-y-0.5 transition"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-6 md:px-6 py-16">
        <SectionHeader
          title="Everything you need to level up"
          subtitle="From beginner-friendly projects to advanced interview prep, we've got you covered."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-6 md:px-6 py-16">
        <SectionHeader
          title="Loved by learners"
          subtitle="Join thousands of developers who landed their dream jobs."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 md:p-8 hover:shadow-xl hover:-translate-y-0.5 transition"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-sm md:text-base text-gray-600 italic">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-4 md:px-6 py-16 mb-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 md:p-12 text-center text-white shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to start your journey?</h2>
          <p className="text-base md:text-lg mb-8 opacity-90">
            Join Eskills today and transform your career in tech.
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-xl hover:-translate-y-0.5 transition"
          >
            Create Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
