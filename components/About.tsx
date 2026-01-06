import Image from "next/image";

const About = () => {
    return (
        <section
            id="about"
            className="w-full bg-white py-14 sm:py-20"
            aria-labelledby="about-heading"
        >
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">

                {/* LEFT: TEXT CONTENT */}
                <div>
                    <h2
                        id="about-heading"
                        className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800"
                    >
                        About Kundu Homoeo Hall
                    </h2>

                    <p className="mt-5 text-gray-600 leading-relaxed text-base sm:text-lg">
                        Kundu Homoeo Hall is a trusted homoeopathic healthcare center
                        committed to providing safe, effective, and personalized treatment.
                        Our patient-centric approach emphasizes identifying and treating the
                        root cause of illness rather than merely suppressing symptoms.
                    </p>

                    <p className="mt-4 text-gray-600 leading-relaxed text-base sm:text-lg">
                        We follow classical homoeopathic principles supported by modern
                        diagnostic understanding, helping patients achieve sustainable
                        recovery and an improved quality of life.
                    </p>

                    {/* HIGHLIGHTS */}
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-5 rounded-xl bg-red-50 border border-red-100">
                            <h4 className="text-2xl font-semibold text-red-600">10+ Years</h4>
                            <p className="mt-1 text-sm sm:text-base text-gray-600">
                                Clinical Experience
                            </p>
                        </div>

                        <div className="p-5 rounded-xl bg-red-50 border border-red-100">
                            <h4 className="text-2xl font-semibold text-red-600">1000+</h4>
                            <p className="mt-1 text-sm sm:text-base text-gray-600">
                                Satisfied Patients
                            </p>
                        </div>
                    </div>
                </div>

                {/* RIGHT: IMAGE */}
                <div
                    className="relative w-full aspect-[3/4] max-h-[420px] sm:max-h-[480px] md:max-h-[520px] rounded-2xl overflow-hidden shadow-lg"
                >
                    <Image
                        src="/clinic.jpg"
                        alt="Exterior view of Kundu Homoeo Hall clinic"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                        priority
                    />
                </div>
            </div>
        </section>
    );
};

export default About;
