export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="font-bold text-xl sm:text-2xl md:text-3xl mb-2 sm:mb-3">
          Achievements
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto text-xs sm:text-sm px-4">
          Our commitment to excellence has led us to achieve significant
          milestones along our journey. Here are some of our notable
          achievements
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="group p-4 sm:p-6 bg-white rounded-xl border border-gray-100 hover:border-orange-500 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5">
          <div className="text-3xl sm:text-5xl font-bold text-orange-100 group-hover:text-orange-200 transition-colors mb-2 sm:mb-3">
            <svg
              width="66"
              height="66"
              viewBox="0 0 66 66"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.5"
                y="0.5"
                width="65"
                height="65"
                rx="7.5"
                fill="#FFF9F0"
              />
              <rect
                x="0.5"
                y="0.5"
                width="65"
                height="65"
                rx="7.5"
                stroke="#FFEACC"
              />
              <path
                d="M21.6733 41.0954L22.071 42.7043C22.5747 44.796 23.6749 45.8686 25.862 45.8686H40.138C42.3384 45.8686 43.4253 44.8228 43.9423 42.7043L44.34 41.0954H21.6733ZM21.2359 39.2585H44.7906L47.2826 28.9345L46.1957 28.3043L40.085 32.8094C39.6343 33.1312 39.3294 33.0105 39.0775 32.6485L33.3247 23.8529L32.6885 23.8261L26.8826 32.6887C26.6573 33.0373 26.3922 33.1446 25.9415 32.8228L19.9501 28.3982L18.6776 28.7334L21.2359 39.2585ZM19.168 31.616C20.9177 31.616 22.3228 30.1814 22.3228 28.3982C22.3228 26.6552 20.9177 25.2071 19.168 25.2071C17.4183 25.2071 16 26.6418 16 28.3982C16 30.1814 17.4316 31.616 19.168 31.616ZM33.0067 26.0384C34.7431 26.0384 36.1614 24.6038 36.1614 22.8339C36.1614 21.0909 34.7431 19.6429 33.0067 19.6429C31.2437 19.6429 29.8386 21.0775 29.8386 22.8339C29.8386 24.6038 31.2569 26.0384 33.0067 26.0384ZM46.8319 31.616C48.5685 31.616 50 30.1814 50 28.3982C50 26.6418 48.5817 25.2071 46.8319 25.2071C45.0956 25.2071 43.6772 26.6552 43.6772 28.3982C43.6772 30.1814 45.0956 31.616 46.8319 31.616Z"
                fill="#FF9500"
              />
            </svg>
          </div>
          <h2 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-gray-800">
            Trusted by Thousands
          </h2>
          <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">
            We have successfully served thousands of students, helping them
            unlock their potential and achieve their career goals.
          </p>
        </div>

        <div className="group p-8 bg-white rounded-2xl border-2 border-gray-100 hover:border-orange-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
          <div className="text-7xl font-bold text-orange-100 group-hover:text-orange-200 transition-colors mb-4">
            <svg
              width="66"
              height="66"
              viewBox="0 0 66 66"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.5"
                y="0.5"
                width="65"
                height="65"
                rx="7.5"
                fill="#FFF9F0"
              />
              <rect
                x="0.5"
                y="0.5"
                width="65"
                height="65"
                rx="7.5"
                stroke="#FFEACC"
              />
              <path
                d="M33.1814 49.317C38.1903 49.317 42.2316 45.2757 42.2316 40.281C42.2316 35.2721 38.1903 31.2308 33.1814 31.2308C28.1867 31.2308 24.1454 35.2721 24.1454 40.281C24.1454 45.2757 28.1867 49.317 33.1814 49.317ZM30.6057 44.9341C30.065 45.3325 29.4958 44.9199 29.7093 44.2938L30.7338 41.2343L28.1155 39.3703C27.6175 39.0003 27.774 38.303 28.457 38.303L31.673 38.3315L32.6549 35.2579C32.854 34.6318 33.5371 34.6318 33.7363 35.2579L34.7182 38.3315L37.9341 38.303C38.6171 38.303 38.7595 39.0145 38.2757 39.3561L35.6573 41.2343L36.6819 44.2938C36.8954 44.9199 36.3261 45.3325 35.7854 44.9341L33.1956 43.0415L30.6057 44.9341ZM24.5153 33.5076C25.9099 31.743 27.8309 30.4054 30.0365 29.7508L23.5904 18.1677L19.8479 23.8739C19.5918 24.2439 19.5776 24.6565 19.8052 25.0265L24.5153 33.5076ZM29.9939 24.8984H36.3831L40.7232 17.2143H25.6537L29.9939 24.8984ZM36.3404 29.7508C38.5603 30.4054 40.4671 31.743 41.8616 33.5076L46.5859 25.0265C46.7994 24.6565 46.7852 24.2439 46.5291 23.8739L42.7865 18.1677L36.3404 29.7508Z"
                fill="#FF9500"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Award-Winning Courses
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Our courses have received recognition and accolades in the industry
            for their quality, depth of content, and effective teaching
            methodologies.
          </p>
        </div>

        <div className="group p-8 bg-white rounded-2xl border-2 border-gray-100 hover:border-orange-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
          <div className="text-7xl font-bold text-orange-100 group-hover:text-orange-200 transition-colors mb-4">
            <svg
              width="66"
              height="66"
              viewBox="0 0 66 66"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.5"
                y="0.5"
                width="65"
                height="65"
                rx="7.5"
                fill="#FFF9F0"
              />
              <rect
                x="0.5"
                y="0.5"
                width="65"
                height="65"
                rx="7.5"
                stroke="#FFEACC"
              />
              <path
                d="M28.7969 41.4617C33.6154 40.1356 35.6777 36.3267 34.3191 31.1918L32.4914 24.2122C31.9929 22.3377 30.781 21.6597 28.9142 22.1582L19.2284 24.7806C17.3518 25.299 16.6579 26.4955 17.1564 28.4099L18.9743 35.3795C20.3133 40.5045 23.9785 42.7779 28.7969 41.4617ZM27.8782 37.8922C25.8354 38.4306 23.8514 37.7227 22.8056 36.0276C22.6004 35.7185 22.7763 35.4094 23.1672 35.4394C24.4671 35.549 26.0114 35.3196 27.1256 35.0106C28.2203 34.7214 29.6472 34.1431 30.7321 33.3754C31.0546 33.1361 31.3772 33.3055 31.3576 33.7144C31.2892 35.7086 29.9307 37.3138 27.8782 37.8922ZM22.9522 31.3414C22.2192 31.5507 22.1214 32.0493 21.8087 32.0991C21.6621 32.129 21.4861 31.9595 21.3982 31.6704C21.1636 30.8229 21.6914 29.9155 22.5319 29.7061C23.3823 29.4967 24.2521 30.0052 24.4671 30.8229C24.5551 31.1219 24.4769 31.3513 24.3205 31.4111C23.9589 31.5407 23.6168 31.1618 22.9522 31.3414ZM28.9142 29.6962C28.1812 29.9155 28.0834 30.4041 27.7706 30.444C27.6241 30.4739 27.4481 30.3044 27.3602 30.0252C27.1256 29.1877 27.6534 28.2703 28.4939 28.061C29.354 27.8316 30.2141 28.3501 30.4291 29.1777C30.5171 29.4868 30.439 29.7061 30.2826 29.766C29.9307 29.8956 29.5788 29.5067 28.9142 29.6962ZM47.758 27.363L38.082 24.7207C36.3618 24.2521 35.1499 24.7706 34.6514 26.326L34.5341 26.7548L35.6093 30.8428C36.6843 34.9209 35.8048 38.3708 33.3027 40.6042C34.2605 42.2195 35.9611 43.4259 38.2091 44.0341C43.008 45.3403 46.6536 43.067 48.0024 37.942L49.8496 30.9824C50.3383 29.0979 49.6346 27.8715 47.758 27.363ZM37.9061 33.4053C37.2317 33.2358 36.8309 32.5378 37.0167 31.8299C37.2023 31.1419 37.8866 30.7331 38.5609 30.9226C39.2353 31.112 39.636 31.82 39.4601 32.5079C39.2744 33.1959 38.5902 33.5947 37.9061 33.4053ZM43.6433 34.9707C42.9787 34.7912 42.578 34.0833 42.7636 33.3853C42.9395 32.6974 43.6238 32.2986 44.2982 32.488C44.9823 32.6575 45.3732 33.3654 45.1973 34.0634C45.0116 34.7514 44.3274 35.1601 43.6433 34.9707ZM39.5285 38.7995C38.5121 38.5103 37.5347 38.5003 36.2837 38.7795C35.8927 38.8693 35.6581 38.5402 35.8634 38.2112C36.7039 36.8651 38.4045 36.3068 40.0563 36.7754C41.7667 37.2141 42.9298 38.5502 42.9884 40.1455C43.008 40.5444 42.6464 40.7139 42.3531 40.4447C41.3856 39.5473 40.5548 39.0687 39.5285 38.7995Z"
                fill="#FF9500"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Positive Student Feedback
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We take pride in the positive feedback we receive from our students,
            who appreciate the practicality and relevance of our course
            materials.
          </p>
        </div>

        <div className="group p-8 bg-white rounded-2xl border-2 border-gray-100 hover:border-orange-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
          <div className="text-7xl font-bold text-orange-100 group-hover:text-orange-200 transition-colors mb-4">
            <svg
              width="66"
              height="66"
              viewBox="0 0 66 66"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="0.5"
                y="0.5"
                width="65"
                height="65"
                rx="7.5"
                fill="#FFF9F0"
              />
              <rect
                x="0.5"
                y="0.5"
                width="65"
                height="65"
                rx="7.5"
                stroke="#FFEACC"
              />
              <path
                d="M32.4955 47.1588C32.7232 47.1588 33.079 47.0733 33.4347 46.8884C41.5315 42.6479 44.1356 40.5276 44.1356 35.4191V24.6897C44.1356 23.224 43.5094 22.7545 42.3142 22.2564C40.6493 21.5734 35.3273 19.6381 33.6766 19.0689C33.2924 18.9408 32.894 18.8697 32.4955 18.8697C32.0971 18.8697 31.6987 18.9551 31.3287 19.0689C29.6638 19.6096 24.3418 21.5876 22.6769 22.2564C21.4958 22.7402 20.8555 23.224 20.8555 24.6897V35.4191C20.8555 40.5276 23.6018 42.406 31.5564 46.8884C31.9263 47.0876 32.2679 47.1588 32.4955 47.1588ZM26.0778 33.4838C26.0778 33.313 26.1632 33.0996 26.3198 32.9146L34.3597 22.8256C34.9715 22.0572 35.9962 22.5695 35.6262 23.5229L32.9794 30.6378H37.9456C38.3298 30.6378 38.6144 30.9081 38.6144 31.2925C38.6144 31.4632 38.529 31.6767 38.3725 31.8616L30.3326 41.9506C29.7207 42.719 28.7104 42.2067 29.0661 41.2676L31.7271 34.1384H26.7466C26.3767 34.1384 26.0778 33.868 26.0778 33.4838Z"
                fill="#FF9500"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Industry Partnerships
          </h2>
          <p className="text-gray-600 leading-relaxed">
            We have established strong partnerships with industry leaders,
            enabling us to provide our students with access to the latest tools
            and technologies
          </p>
        </div>

      </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="mb-6 sm:mb-8">
        <h1 className="inline-block font-bold text-3xl sm:text-4xl mb-2 sm:mb-3 px-3 py-1 border-2 border-blue-200 rounded-sm text-gray-800">
          Our Goals
        </h1>
        <p className="text-gray-600 max-w-4xl text-sm sm:text-base mt-3">
          At SkillBridge, our goal is to empower individuals from all
          backgrounds to thrive in the world of design and development. We
          believe that education should be accessible and transformative,
          enabling learners to pursue their passions and make a meaningful
          impact. Through our carefully crafted courses, we aim to:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-md bg-orange-50 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2v4" stroke="#FF9500" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12h4" stroke="#FF9500" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 22v-4" stroke="#FF9500" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M22 12h-4" stroke="#FF9500" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-800">Provide Practical Skills</h3>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">We focus on delivering practical skills that are relevant to the current industry demands. Our courses are designed to equip learners with the knowledge and tools needed to excel in their chosen field.</p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
  
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-md bg-orange-50 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l3 6h-6l3-6z" stroke="#FF9500" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                <path d="M5 9h14l-2 8H7l-2-8z" stroke="#FF9500" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-800">Foster Creative Problem-Solving</h3>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">We encourage creative thinking and problem-solving abilities, allowing our students to tackle real-world challenges with confidence and innovation.</p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
  
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-md bg-orange-50 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 20c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8z" stroke="#FF9500" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                <path d="M8 14l2-2 2 2 4-4" stroke="#FF9500" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-800">Promote Collaboration and Community</h3>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">We believe in the power of collaboration and peer learning. Our platform fosters a supportive and inclusive community where learners can connect, share insights, and grow together.</p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
  
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-md bg-orange-50 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 16V8a2 2 0 0 0-2-2h-4V4H9v2H5a2 2 0 0 0-2 2v8" stroke="#FF9500" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke="#FF9500" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-800">Stay Ahead of the Curve</h3>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">The digital landscape is constantly evolving, and we strive to stay at the forefront of industry trends. We regularly update our course content to ensure our students receive the latest knowledge and skills.</p>
            </div>
          </div>
        </div>

      </div>

      <div className="mt-10 bg-white rounded-2xl border border-gray-100 p-8 overflow-hidden relative">
        <div className="absolute -right-20 top-0 opacity-10 transform rotate-12 pointer-events-none">
          <svg width="400" height="200" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0" y="0" width="400" height="200" fill="#F6F7F9"/>
            <path d="M0 100 L200 0 L400 100 L200 200 Z" fill="#FF9500"/>
          </svg>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              <span className="text-orange-500">Together</span>, let's shape the future of digital innovation
            </h2>
            <p className="text-gray-600 mt-3 text-sm md:text-base">Join us on this exciting learning journey and unlock your potential in design and development.</p>
          </div>

          <div>
            <button aria-label="Join Now" className="bg-orange-500 hover:bg-orange-600 text-white rounded-md px-5 py-3 font-semibold">Join Now</button>
          </div>
        </div>
      </div>
    

    </div>
    

    </div>
  );
}
