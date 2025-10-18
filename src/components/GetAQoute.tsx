import { Mail, Phone, MapPin, User } from "lucide-react";

export default function GetAQuote() {
  return (
    <section className="w-full bg-blue-50 py-14 my-8 md:my-12 lg:my-16 xl:my-20">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        {/* Header */}
        <div className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">
            <span className="font-bold">Get</span> a Quote
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-700 md:text-base">
            Our dedicated team of local experts are available <strong>24/7</strong>, ready to
            provide assistance whenever you need it.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <form className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Full Name */}
            <div>
              <label className="text-sm font-semibold text-slate-800">Full Name</label>
              <div className="mt-2 flex items-center border-b border-slate-200 focus-within:border-emerald-500">
                <User className="mr-2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="John Jackson"
                  className="w-full border-none bg-transparent py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label className="text-sm font-semibold text-slate-800">Email Address</label>
              <div className="mt-2 flex items-center border-b border-slate-200 focus-within:border-emerald-500">
                <Mail className="mr-2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  placeholder="Hello@outlook.com"
                  className="w-full border-none bg-transparent py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Destination */}
            <div>
              <label className="text-sm font-semibold text-slate-800">Destination</label>
              <div className="mt-2 flex items-center border-b border-slate-200 focus-within:border-emerald-500">
                <MapPin className="mr-2 h-4 w-4 text-slate-400" />
                <select
                  className="w-full appearance-none bg-transparent py-2 text-sm text-slate-700 focus:outline-none"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select a Destination
                  </option>
                  <option>Sri Lanka</option>
                  <option>Thailand</option>
                  <option>Japan</option>
                  <option>Italy</option>
                </select>
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="text-sm font-semibold text-slate-800">Phone Number</label>
              <div className="mt-2 flex items-center border-b border-slate-200 focus-within:border-emerald-500">
                <Phone className="mr-2 h-4 w-4 text-slate-400" />
                <input
                  type="tel"
                  placeholder="+94"
                  className="w-full border-none bg-transparent py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
            </div>
          </form>

          {/* Quote + Button */}
          <div className="mt-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <p className="flex-1 text-sm font-medium text-slate-700">
              <span className="text-emerald-600 text-3xl leading-none">“</span>{" "}
              Get a <strong>personalised quote in 2 hours.</strong>
            </p>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="rounded-full bg-emerald-600 px-6 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-700"
              >
                Submit
              </button>
              <a href="#" className="text-sm font-medium text-emerald-600 hover:underline">
                Have a coupon?
              </a>
            </div>
          </div>
        </div>

        {/* Privacy text */}
        <p className="mt-6 text-xs text-slate-500">
          We guarantee that your information will not be shared with any third parties.
        </p>
      </div>
    </section>
  );
}
