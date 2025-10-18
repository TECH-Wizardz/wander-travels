import heroImage from '../assets/images/hero3.jpg'

const Hero = () => {
  return (
    <section className="mb-8 md:mb-12 lg:mb-16 xl:mb-20">
      <div
        className="relative min-h-screen bg-cover flex flex-col justify-center items-center text-white"
        style={{ backgroundImage: `url(${heroImage.src})` }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative z-10 flex flex-col items-center">
          <h1 className="text-5xl font-bold">Discover the World, One Journey at a Time</h1>
          <p className="mt-4 text-lg">From tropical escapes to cultural adventures — we plan, you explore.</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
