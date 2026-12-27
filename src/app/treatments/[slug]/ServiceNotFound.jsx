export default function ServiceNotFound() {
    return (
        <div className="min-h-[90vh] bg-linear-to-b from-[#00205B] to-[#00205B] text-white flex items-center justify-center px-6">

            <div className="max-w-[900] w-full text-center">

                {/* Icon Circle */}
                <div className="mx-auto mb-8 w-28 h-28 rounded-full bg-[#00205B] border-4 border-[#0077C8] flex items-center justify-center shadow-xl">
                    <span className="text-5xl">🩺</span>
                </div>

                {/* Title */}
                <h1 className="text-5xl font-bold mb-4">
                    Treatment Not Found
                </h1>

                {/* Subtitle */}
                <p className="text-gray-300 text-lg mb-10">
                    The treatment page you're looking for doesn't exist or may have been removed.
                </p>

                {/* Info Card */}
                <div className="bg-[#00205B] rounded-2xl p-8 shadow-2xl border border-[#00205B] mb-10">
                    <p className="text-gray-400 leading-relaxed">
                        Please check the URL or explore our list of treatments.
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-6 justify-center">

                    <a
                        href="/treatments"
                        className="bg-linear-to-r from-[#0077C8] to-[#005FA3] px-8 py-4 rounded-full font-semibold hover:opacity-90 transition shadow-lg"
                    >
                        View All Treatments
                    </a>

                    <a
                        href="/"
                        className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-[#00205B] transition"
                    >
                        Back to Home
                    </a>

                </div>

            </div>
        </div>
    );
}