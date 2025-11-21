import React from 'react'
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="mx-auto w-full max-w-7xl">
            <aside className="relative overflow-hidden text-black rounded-lg sm:mx-16 mx-2 sm:py-16">
                <div className="relative z-10 max-w-screen-xl px-4  pb-20 pt-10 sm:py-24 mx-auto sm:px-6 lg:px-8">
                    <div className="max-w-xl sm:mt-1 mt-80 space-y-8 text-center sm:text-right sm:ml-auto">
                        <h2 className="text-4xl font-bold sm:text-5xl  flex flex-wrap flex-col ">
                            Download Now
                            <span className="text-green-500 pt-5 text-4xl">
                                <p><span className='text-black text-2xl'>from</span> Play Store</p>
                            </span>
                        </h2>

                        <Link
                            className="inline-flex text-white items-center px-6 py-3 font-medium bg-orange-700 rounded-lg hover:opacity-75"
                            to="/"
                        >
                            <svg
                                fill="white"
                                width="24"
                                height="24"
                                xmlns="http://www.w3.org/2000/svg"
                                fillRule="evenodd"
                                clipRule="evenodd"
                            >
                                <path d="M1.571 23.664l10.531-10.501 3.712 3.701-12.519 6.941c-.476.264-1.059.26-1.532-.011l-.192-.13zm9.469-11.56l-10.04 10.011v-20.022l10.04 10.011zm6.274-4.137l4.905 2.719c.482.268.781.77.781 1.314s-.299 1.046-.781 1.314l-5.039 2.793-4.015-4.003 4.149-4.137zm-15.854-7.534c.09-.087.191-.163.303-.227.473-.271 1.056-.275 1.532-.011l12.653 7.015-3.846 3.835-10.642-10.612z" />
                            </svg>
                            &nbsp; Download now
                        </Link>
                    </div>
                </div>
                {/* image-1 */}
                <div className="absolute inset-0 w-full sm:my-20 sm:pt-1 pt-12 h-full ">
                    <img className="w-9/12 pl-10" src="https://cdn.prod.website-files.com/5c3679c8f15428afe664f0ce/5c3760e3671b15cbc151b94a_mac-l.png" alt="image1" />
                </div>
            </aside>

            {/* image-2 */}
            <div class="bg-gray-100 text-center flex items-center justify-center bg-opacity-60 rounded-3xl p-20 m-10">

                <div class="max-w-full mx-auto font-serif mt-0">
                    <p class="text-gray-400 text-lg mb-10 mt-0">fenix</p>

                    {/* typewrite-effect */}
                    <div class="text-4xl font-medium p-1 mb-2 font-serif text-gray-800">
                        <span class="overflow-hidden border-r-2 border-black whitespace-pre w-0 inline-block animate-typewriter">
                            If you can imagine it we can make it
                        </span>
                    </div>

                    <p class="text-gray-500 text-lg mb-8 font-sans mt-6">
                        We are a creative design agency located in  <br />
                        Greater Noida
                    </p>

                    <button class="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-6 py-3 rounded-full text-base font-semibold shadow-lg transition duration-300 ease-in-out">
                        Learn more →
                    </button>
                </div>
            </div>

            <h1 className="text-center text-2xl sm:text-5xl py-6 font-sans">We are a creative team of designers</h1>

            {/* <!-- Services --> */}
            <section class="py-20 px-4 bg-white text-center">
                <h2 class="text-3xl font-bold mb-2">Our Services</h2>
                <p class="text-gray-500 mb-12 max-w-2xl mx-auto">
                    From concept to execution, we’ve got you covered.
                </p>


                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <div class="p-6 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition-transform duration-300 transform hover:scale-110">
                        <div class="text-4xl mb-4">🎨</div>
                        <h3 class="font-semibold text-xl mb-2">Brand & Identity</h3>
                        <p class="text-gray-500">
                            Crafting memorable logos, color palettes, and style guides that stand out.
                        </p>
                    </div>
                    <div class="p-6 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition-transform duration-300 transform hover:scale-110">
                        <div class="text-4xl mb-4">💻</div>
                        <h3 class="font-semibold text-xl mb-2">Web Development</h3>
                        <p class="text-gray-500">
                            Responsive, performant websites and web apps tailored to your needs.
                        </p>
                    </div>
                    <div class="p-6 bg-gray-50 rounded-2xl shadow-md hover:shadow-lg transition-transform duration-300 transform hover:scale-110">
                        <div class="text-4xl mb-4">📱</div>
                        <h3 class="font-semibold text-xl mb-2">Mobile Apps</h3>
                        <p class="text-gray-500">
                            Intuitive, cross_platform mobile experiences for iOS and Android.
                        </p>
                    </div>
                </div>
            </section>

            {/* New_Section */}
            <div className='bg-gray-100 rounded-3xl pb-10 mb-10 flex items-center justify-center min-h-screen px-4'>

                {/* heading */}

                <div class="max-w-7xl text-center">
                    <p class="text-gray-500 rounded-2xl text-xl mb-2 pt-5">services</p>
                    <h1 class="text-4xl md:text-5xl font-bold pb-9 pt-3 text-gray-800 leading-tight">
                        We make the magic<br />
                        happen every day
                    </h1>

                    {/* <!-- Header Text --> */}
                    <h2 class="text-gray-600 text-lg mb-10">
                        With more than 20 years of experience we can <br />
                        deliver the best product design.
                    </h2>

                    {/* <!-- Cards Grid --> */}
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

                        {/* <!-- Card 1 --> */}
                        <div class="bg-white rounded-xl shadow-md border-t-4 border-blue-600 p-6 text-left transition-transform duration-300 transform hover:scale-105">
                            <div class="flex items-center justify-center mb-4">
                                <div class="bg-blue-600 p-3 rounded-full text-white">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                                    </svg>
                                </div>
                            </div>
                            <h3 class="text-xl font-semibold mb-2">Webdesign</h3>
                            <p class="text-gray-500 mb-4">
                                 Crafting engaging, user-friendly websites tailored to your brand.
                            </p>

                            <div class="space-y-4">
                                <div>
                                    <p class="flex items-start gap-2 text-green-600 font-semibold">
                                        ✔ <span class="text-gray-800"> Custom Layouts</span>
                                    </p>
                                    <p class="text-gray-500 text-sm">Designs that match your vision and goals</p>
                                    <hr class="my-2" />
                                </div>
                                <div>
                                    <p class="flex items-start gap-2 text-green-600 font-semibold">
                                        ✔ <span class="text-gray-800">SEO Optimization</span>
                                    </p>
                                    <p class="text-gray-500 text-sm">Improving your search visibility and traffic</p>
                                    <hr class="my-2" />
                                </div>
                            </div>

                            <a href="#" class="text-sm text-indigo-600 hover:underline mt-4 inline-block">Learn more →</a>
                        </div>

                        {/* <!-- Card 2 --> */}
                        <div class="bg-white rounded-xl shadow-md border-t-4 border-teal-400 p-6 text-left transition-transform duration-300 transform hover:scale-105">
                            <div class="flex items-center justify-center mb-4">
                                <div class="bg-teal-400 p-3 rounded-full text-white">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M3 3h18v18H3V3z" />
                                    </svg>
                                </div>
                            </div>
                            <h3 class="text-xl font-semibold mb-2">E-commerce</h3>
                            <p class="text-gray-500 mb-4">
                                            Building secure, high-converting online stores that scale.

                            </p>

                            <div class="space-y-4">
                                <div>
                                    <p class="flex items-start gap-2 text-green-600 font-semibold">
                                        ✔ <span class="text-gray-800"> Product Catalog</span>
                                    </p>
                                    <p class="text-gray-500 text-sm"> Product Catalog</p>
                                    <hr class="my-2" />
                                </div>
                                <div>
                                    <p class="flex items-start gap-2 text-green-600 font-semibold">
                                        ✔ <span class="text-gray-800">Secure Payments</span>
                                    </p>
                                    <p class="text-gray-500 text-sm">Integrations with top payment gateways.</p>
                                    <hr class="my-2" />
                                </div>
                            </div>

                            <a href="#" class="text-sm text-indigo-600 hover:underline mt-4 inline-block">Learn more →</a>
                        </div>

                        {/* <!-- Card 3 --> */}
                        <div class="bg-white rounded-xl shadow-md border-t-4 border-blue-600 p-6 text-left transition-transform duration-300 transform hover:scale-105">
                            <div class="flex items-center justify-center mb-4">
                                <div class="bg-blue-600 p-3 rounded-full text-white">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M4 4h16v16H4V4z" />
                                    </svg>
                                </div>
                            </div>
                            <h3 class="text-xl font-semibold mb-2">Responsive Design</h3>
                            <p class="text-gray-500 mb-4">
                                            Ensuring seamless experiences on every device and screen size.

                            </p>

                            <div class="space-y-4">
                                <div>
                                    <p class="flex items-start gap-2 text-green-600 font-semibold">
                                        ✔ <span class="text-gray-800">Mobile‑First</span>
                                    </p>
                                    <p class="text-gray-500 text-sm">Optimized for phones, tablets and desktops.</p>
                                    <hr class="my-2" />
                                </div>
                                <div>
                                    <p class="flex items-start gap-2 text-green-600 font-semibold">
                                        ✔ <span class="text-gray-800">Performance Tuning</span>
                                    </p>
                                    <p class="text-gray-500 text-sm">Fast load times and smooth interactions..</p>
                                    <hr class="my-2" />
                                </div>
                            </div>

                            <a href="#" class="text-sm text-indigo-600 hover:underline mt-4 inline-block">Learn more →</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}