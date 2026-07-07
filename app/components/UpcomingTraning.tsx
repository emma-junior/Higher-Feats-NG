import Link from "next/link";

const UpcomingTraning = () => {
  const phone = "2349031190694";

  const message = `Hello HigherFeats Africa,

I have made payment for the Train the Trainer Course.

Please find my payment details below:

Name:
Amount Paid: ₦500,000
Date of Payment:
Bank Used:

I have attached my payment receipt/proof of payment.

Kindly confirm my registration. Thank you.`;

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <section className="bg-white w-[90%] md:w-[85%]">
      <div className="">
        {/* Badge */}
        <span className="inline-block rounded-full bg-primary-color px-5 py-2 text-sm font-mulish font-semibold text-white">
          Upcoming Training
        </span>

        {/* Heading */}
        <div className="mt-6">
          <h2 className="text-4xl font-bold text-primary-dark md:text-5xl">
            Train the Trainer Course
          </h2>

          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            Become a{" "}
            <span className="font-semibold text-primary-dark">
              Certified Professional Trainer
            </span>{" "}
            with HigherFeats Africa.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* What You'll Learn */}
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-primary-dark">
              What You'll Learn
            </h3>

            <ul className="mt-6 space-y-4">
              {[
                "Effective communication and presentation skills",
                "Course planning and curriculum design",
                "Engaging training delivery methods",
                "Evaluation and feedback techniques",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="mt-2 h-2 w-2 rounded-full bg-primary-color" />
                  <span className="text-primary-dark">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Training Details */}
          <div className="rounded-2xl bg-primary-dark p-8 text-white shadow-lg">
            <h3 className="text-2xl font-bold text-primary-color">
              Training Details
            </h3>

            <div className="mt-8 space-y-6">
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-gray-300">Duration</span>
                <span className="font-semibold">4 Weeks</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-gray-300">Training Mode</span>
                <span className="font-semibold">One-on-One Session</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-300">Access Fee</span>
                <span className="text-2xl font-bold text-primary-color">
                  ₦500,000
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 rounded-3xl bg-primary-color p-10 text-center text-white shadow-xl">
          <h3 className="text-3xl md:text-2xl font-bold">
            Register Now to Secure Your Slot!
          </h3>

          <p className="mt-4 text-white/90">
            Make payment using the account details below.
          </p>

          <div className="mx-auto mt-8 max-w-md rounded-2xl bg-white/10 p-6 backdrop-blur">
            <div className="space-y-3 text-left">
              <div className="flex justify-between">
                <span className="font-medium">Bank</span>
                <span>UBA</span>
              </div>

              <div className="flex justify-between">
                <span className="font-medium">Account Name</span>
                <span>HigherFeats NG LTD</span>
              </div>

              <div className="flex justify-between">
                <span className="font-medium">Account Number</span>
                <span className="font-bold text-xl tracking-wider">
                  1026245222
                </span>
              </div>
            </div>
          </div>

          <button className="mt-8 rounded-full bg-white px-8 py-4 font-semibold text-primary-color transition hover:bg-primary-dark hover:text-white">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              I've Made Payment
            </a>
          </button>
        </div>
      </div>
    </section>
  );
};

export default UpcomingTraning;
