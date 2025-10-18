import { Mail, MessageSquare, ClipboardCheck, Plane } from "lucide-react";

const HowItWorks = () => {
  return (
    <section className="px-4 md:px-8 lg:px-12 xl:px-16 my-8 md:my-12 lg:my-16 xl:my-20">
    <div className="bg-green-50 py-12 rounded-2xl px-4 md:px-10">
      <h2 className="text-3xl font-bold text-center mb-10">
        How It Works
      </h2>

      <div className="flex flex-col md:flex-row items-center justify-between max-w-5xl mx-auto relative">
        {/* Step 1 */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-0">
          <div className="bg-green-500 p-5 rounded-full text-white mb-3">
            <Mail size={32} />
          </div>
          <h3 className="font-semibold mb-1">Step 01</h3>
          <p>Share Your Travel Idea</p>
        </div>

        <div className="hidden md:block h-0.5 w-24 border-dotted border-green-400 border-t-2"></div>

        {/* Step 2 */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-0">
          <div className="bg-green-500 p-5 rounded-full text-white mb-3">
            <MessageSquare size={32} />
          </div>
          <h3 className="font-semibold mb-1">Step 02</h3>
          <p>Chat With a Travel Planner</p>
        </div>

        <div className="hidden md:block h-0.5 w-24 border-dotted border-green-400 border-t-2"></div>

        {/* Step 3 */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-0">
          <div className="bg-green-500 p-5 rounded-full text-white mb-3">
            <ClipboardCheck size={32} />
          </div>
          <h3 className="font-semibold mb-1">Step 03</h3>
          <p>Get Custom Itineraries</p>
        </div>

        <div className="hidden md:block h-0.5 w-24 border-dotted border-green-400 border-t-2"></div>

        {/* Step 4 */}
        <div className="flex flex-col items-center text-center">
          <div className="bg-green-500 p-5 rounded-full text-white mb-3">
            <Plane size={32} />
          </div>
          <h3 className="font-semibold mb-1">Step 04</h3>
          <p>Start Your Journey</p>
        </div>
      </div>
    </div>
    </section>

  );
};

export default HowItWorks;
