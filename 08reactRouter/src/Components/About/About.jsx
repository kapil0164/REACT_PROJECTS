import React from 'react'

export default function About() {
    return (
        <div className="py-16 bg-white">

            {/* About */}
            <section class="text-xl px-4 bg-white py-9">
                <div class="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

                    {/* <!-- Image --> */}
                    <img src="https://cdn.prod.website-files.com/5c3679c8f15428afe664f0ce/5c4b95e902f1144af06d49a7_office-kind-of-collaboration.jpg" alt="About us" class="rounded-2xl shadow-lg" />

                    {/* <!-- Content --> */}
                    <div>
                        <h2 class="text-3xl font-bold mb-4">About Us</h2>
                        <p class="text-gray-500 mb-4">
                            At Creative Design Agency, we blend artistry with cutting-edge technology to bring your vision to life. Founded in 2015, our team has grown from a small local studio into a full-service agency trusted by startups and enterprises alike.
                        </p>
                        <ul class="list-disc list-inside text-gray-500 space-y-2 mb-6">
                            <li><strong>Mission:</strong> To inspire and create meaningful digital experiences.</li>
                            <li><strong>Vision:</strong> To be the leading innovator in design and technology.</li>
                            <li><strong>Values:</strong> Creativity, collaboration, and excellence.</li>
                        </ul>
                        <button class="bg-indigo-600 text-white px-5 py-2 rounded-full font-semibold shadow hover:bg-indigo-700 transition-transform duration-300 transform hover:scale-105">
                            Learn More About Us
                        </button>
                    </div>
                </div>
            </section>

            {/* <!-- What We Can Do --> */}
            <section class="py-20 px-4 bg-white text-center">
                <p class="text-gray-400 uppercase tracking-wider mb-2">what we can do</p>
                <h2 class="text-3xl font-bold mb-8">A world of creativeness</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

                    {/* <!-- Card UX Design --> */}
                    <div class="bg-white rounded-2xl shadow-lg pt-3 border-t-4 border-blue-600 transition-transform duration-300 transform hover:scale-110">
                        <div class="flex flex-col items-center px-6 py-8">
                            <div class="bg-blue-600 text-white p-4 rounded-full mb-4">

                                {/* <!-- icon --> */}
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.121 17.804A13.937 13.937 0 0112 15c2.42 0 4.68.657 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </div>
                            <h3 class="text-xl font-semibold mb-2">UX Design</h3>
                            <p class="text-gray-500 mb-6">
                                           We craft intuitive interfaces that delight users on every device, focusing on seamless journeys and impactful interactions.

                            </p>
                            <button class="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full font-medium shadow hover:bg-blue-700 transition">
                                Learn more <span class="text-lg">→</span>
                            </button>
                        </div>
                    </div>

                    {/* <!-- Card E-commerce --> */}
                    <div class="bg-white rounded-2xl shadow-lg pt-3 border-t-4 border-green-500 transition-transform duration-300 transform hover:scale-110">
                        <div class="flex flex-col items-center px-6 py-8">
                            <div class="bg-green-500 text-white p-4 rounded-full mb-4">

                                {/* <!-- icon --> */}
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293a1 1 0 001.414 1.414L7 13zm12 0l2.293 2.293a1 1 0 01-1.414 1.414L19 13zM16 21a2 2 0 100-4 2 2 0 000 4zm-8 0a2 2 0 100-4 2 2 0 000 4z" /></svg>
                            </div>
                            <h3 class="text-xl font-semibold mb-2">E-commerce</h3>
                            <p class="text-gray-500 mb-6">
                                         We build scalable online stores optimized for conversion, integrating secure payment flows and seamless shopping experiences.

                            </p>
                            <button class="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full font-medium shadow hover:bg-green-600 transition">
                                Learn more <span class="text-lg">→</span>
                            </button>
                        </div>
                    </div>
                    {/* <!-- Card Giftware --> */}
                    <div class="bg-white rounded-2xl shadow-lg pt-3 border-t-4 border-blue-400 transition-transform duration-300 transform hover:scale-110">
                        <div class="flex flex-col items-center px-6 py-8">
                            <div class="bg-blue-400 text-white p-4 rounded-full mb-4">

                                {/* <!-- icon --> */}
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m.913-2.497A5.002 5.002 0 0119 10v1h1a1 1 0 011 1v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a1 1 0 011-1h1v-1a5.002 5.002 0 014.087-4.994M15 7V5a3 3 0 00-6 0v2" /></svg>
                            </div>
                            <h3 class="text-xl font-semibold mb-2">Giftware</h3>
                            <p class="text-gray-500 mb-6">
                                  We design best giftware collections that tell your brand’s story, blending craftsmanship with memorable unboxing experiences.
                            </p>
                            <button class="flex items-center gap-2 bg-blue-400 text-white px-4 py-2 rounded-full font-medium shadow hover:bg-blue-500 transition">
                                Learn more <span class="text-lg">→</span>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* section-3 */}
            <div className='bg-white flex items-center justify-center min-h-screen px-4 py-4 -my-28'>
                <div class="flex flex-col md:flex-row items-center md:space-x-12 text-center md:text-left max-w-6xl">

                    {/* <!-- Text Content --> */}
                    <div className="max-w-xl">
                        <p clclassNameass="text-indigo-400 text-lg font-medium mb-2">story</p>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            We make things <br />your users will love
                        </h1>
                        <p className="text-gray-500 mb-4">
                            An open platform for presentations and content collaboration sign up
                            to get early access today.
                        </p>
                        <p className="text-gray-500 mb-8">
                            Objectively seize scalable metrics whereas proactive services
                            seamlessly empower fully researched.
                        </p>
                        <button
                            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition transform flex items-center space-x-2"
                        >
                            <span>Learn more</span>
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    </div>

                    {/* <!-- Image Stack --> */}
                    <div className="relative mt-12 md:mt-0 w-[400px] h-[270px]">
                        <div
                            className="absolute top-4 left-4 w-full h-full transform rotate-[-3deg] shadow-xl rounded-lg overflow-hidden"
                        >
                            <img
                                src="https://cdn.prod.website-files.com/5c3679c8f15428afe664f0ce/5c3f58cbfdf5e917c6b4c87e_priscilla-du-preez-697316-unsplash.jpg"
                                alt="background"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div
                            className="absolute top-2 left-2 w-full h-full transform rotate-[2deg] shadow-xl rounded-lg overflow-hidden"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1531058020387-3be344556be6"
                                alt="background"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="relative w-full h-full shadow-2xl rounded-lg overflow-hidden">
                            <img
                                src="https://cdn.prod.website-files.com/5c3679c8f15428afe664f0ce/5c38ddb805274607b9331df5_jack-sharp-1150645-unsplash.jpg"
                                alt="foreground"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}