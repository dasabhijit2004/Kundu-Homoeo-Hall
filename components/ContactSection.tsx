import Link from "next/link";

const ContactSection = () => {
    return (
        <section
            id="contact"
            className="w-full bg-white py-14 sm:py-20"
            aria-labelledby="contact-heading"
        >
            <div className="max-w-7xl mx-auto px-4">
                <h2
                    id="contact-heading"
                    className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800"
                >
                    Contact Us
                </h2>

                <p className="mt-3 text-center text-gray-600">
                    Visit our clinic or get in touch with us for appointments and queries.
                </p>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">

                    {/* LEFT: CONTACT DETAILS */}
                    <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8">
                        <h3 className="text-xl sm:text-2xl font-semibold text-gray-800">
                            Kundu Homoeo Hall
                        </h3>

                        <div className="mt-6 space-y-2 text-gray-600 text-base">
                            <p>
                                <span className="font-medium text-gray-800">Address:</span>
                                <br />
                                Masjid Tala, Gohuhaat Tala Road, Goruhattala, Kotulpur, West Bengal 722141
                            </p>

                            <p>
                                <span className="font-medium text-gray-800">Phone:</span>
                                <br />
                                +91 XXXXX XXXXX
                            </p>

                            <p>
                                <span className="font-medium text-gray-800">Email:</span>
                                <br />
                                clinic@example.com
                            </p>

                            <p>
                                <span className="font-medium text-gray-800">Clinic Hours:</span>
                                <br />
                                Open Everyday(Except Thursday): 
                                <br />
                                8:00 AM – 1:00 PM
                                <br />
                                4:00 PM – 8:00 PM
                            </p>
                        </div>

                        {/* QUICK ACTIONS */}
                        <div className="mt-8 flex flex-col sm:flex-row gap-4">
                            <Link
                                href="tel:+91XXXXXXXXXX"
                                className="text-center px-6 py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition"
                            >
                                Call Now
                            </Link>

                            <Link
                                href="https://wa.me/91XXXXXXXXXX"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-center px-6 py-3 rounded-xl border border-red-500 text-red-500 font-semibold hover:bg-red-50 transition"
                            >
                                WhatsApp
                            </Link>
                        </div>
                    </div>

                    {/* RIGHT: GOOGLE MAP */}
                    <div className="rounded-2xl overflow-hidden shadow-md">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.3405622369446!2d87.59660117509146!3d23.01126457918169!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f8216df750cf0d%3A0x251b6f9a659bb93c!2sKundu%20Homoeo%20Hall!5e0!3m2!1sen!2sin!4v1767685623698!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="min-h-[320px] sm:min-h-[380px] md:min-h-full border-0"
                            aria-label="Clinic location on Google Maps"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
