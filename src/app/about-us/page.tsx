import { Users, Globe, Heart, Award, MapPin, Calendar } from "lucide-react";
import WhyChooseUs from "@/components/WhyChooseUs";

const AboutUsPage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 to-green-800 text-white py-20 md:py-32">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 lg:px-12 xl:px-16 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="text-green-200">Wander Travels</span>
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            We are passionate travel experts dedicated to creating unforgettable journeys 
            that connect you with the world&apos;s most beautiful destinations and cultures.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="px-4 md:px-8 lg:px-12 xl:px-16 my-8 md:my-12 lg:my-16 xl:my-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Our <span className="text-green-600">Story</span>
              </h2>
              <p className="text-slate-700 leading-relaxed mb-6">
                Founded in 2010, Wander Travels began as a small team of passionate travelers 
                who believed that every journey should be extraordinary. What started as a 
                dream to share the world&apos;s beauty has grown into a trusted travel company 
                serving thousands of satisfied customers.
              </p>
              <p className="text-slate-700 leading-relaxed mb-6">
                Our mission is simple: to create personalized travel experiences that go 
                beyond the ordinary. We believe that travel has the power to transform lives, 
                broaden perspectives, and create lasting memories that will be cherished forever.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium text-slate-700">Award Winning</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium text-slate-700">10K+ Happy Customers</span>
                </div>
              </div>
            </div>
            <div className="bg-green-50 p-8 rounded-2xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="bg-green-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Globe className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">10+ Countries</h3>
                  <p className="text-sm text-slate-600">Expertly curated destinations</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Calendar className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">14+ Years</h3>
                  <p className="text-sm text-slate-600">Of travel expertise</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <MapPin className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">200+ Tours</h3>
                  <p className="text-sm text-slate-600">Unique experiences</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">100%</h3>
                  <p className="text-sm text-slate-600">Customer satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="px-4 md:px-8 lg:px-12 xl:px-16 my-8 md:my-12 lg:my-16 xl:my-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Our <span className="text-green-600">Values</span>
            </h2>
            <p className="text-lg text-slate-700 max-w-3xl mx-auto">
              These core values guide everything we do and shape the experiences we create for our travelers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mb-6 flex items-center justify-center">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Passion for Travel</h3>
              <p className="text-slate-700 leading-relaxed">
                We live and breathe travel. Our team&apos;s genuine passion for exploring new places 
                and cultures drives us to create exceptional experiences for every traveler.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mb-6 flex items-center justify-center">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Personalized Service</h3>
              <p className="text-slate-700 leading-relaxed">
                Every traveler is unique, and so should be their journey. We take the time to 
                understand your preferences and craft experiences that are perfectly tailored to you.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mb-6 flex items-center justify-center">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Excellence</h3>
              <p className="text-slate-700 leading-relaxed">
                We strive for excellence in every detail, from the initial consultation to the 
                final farewell. Our commitment to quality ensures your journey exceeds expectations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mb-6 flex items-center justify-center">
                <Globe className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Cultural Respect</h3>
              <p className="text-slate-700 leading-relaxed">
                We believe in responsible tourism that respects local cultures, supports 
                communities, and preserves the natural beauty of our destinations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mb-6 flex items-center justify-center">
                <MapPin className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Local Expertise</h3>
              <p className="text-slate-700 leading-relaxed">
                Our destination experts are locals who know the hidden gems, best times to visit, 
                and authentic experiences that make each place truly special.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mb-6 flex items-center justify-center">
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Reliability</h3>
              <p className="text-slate-700 leading-relaxed">
                When you travel with us, you can trust that every detail has been carefully 
                planned and executed. We&apos;re here to support you every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Reusing the component */}
      <section className="px-4 md:px-8 lg:px-12 xl:px-16 my-8 md:my-12 lg:my-16 xl:my-20">
        <WhyChooseUs />
      </section>

      {/* Our Team Section */}
      <section className="px-4 md:px-8 lg:px-12 xl:px-16 my-8 md:my-12 lg:my-16 xl:my-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Meet Our <span className="text-green-600">Team</span>
            </h2>
            <p className="text-lg text-slate-700 max-w-3xl mx-auto">
              Our passionate team of travel experts is dedicated to making your dreams come true.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-center">
              <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Destination Experts</h3>
              <p className="text-slate-600 mb-4">100+ Local Specialists</p>
              <p className="text-sm text-slate-700">
                Our destination experts are locals who know every hidden gem, best restaurant, 
                and authentic experience in their regions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-center">
              <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Heart className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Customer Support</h3>
              <p className="text-slate-600 mb-4">24/7 Assistance</p>
              <p className="text-sm text-slate-700">
                Our dedicated support team is available around the clock to ensure your journey 
                is smooth and worry-free.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 text-center">
              <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Award className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Travel Planners</h3>
              <p className="text-slate-600 mb-4">Expert Curators</p>
              <p className="text-sm text-slate-700">
                Our travel planners have years of experience creating unforgettable journeys 
                that perfectly match your interests and budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="px-4 md:px-8 lg:px-12 xl:px-16 my-8 md:my-12 lg:my-16 xl:my-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-green-600 to-green-800 text-white p-12 rounded-2xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">
              Let us help you create the perfect travel experience. Our experts are ready to 
              turn your travel dreams into reality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-green-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition-colors">
                Get a Quote
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;