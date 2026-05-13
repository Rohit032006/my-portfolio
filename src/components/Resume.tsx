import React from 'react';

const Resume = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 p-8 md:p-16 max-w-4xl mx-auto shadow-2xl my-10 print:my-0 print:shadow-none font-sans">
      <header className="border-b-2 border-slate-900 pb-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-5xl font-black tracking-tighter uppercase leading-none mb-2">Rohit Daine</h1>
          <h2 className="text-xl font-bold text-primary uppercase tracking-widest">Flutter Developer</h2>
        </div>
        <div className="text-right text-sm font-medium space-y-1">
          <p>Manchar, Pune Maharashtra</p>
          <p className="text-primary hover:underline cursor-pointer">rohitdaine420@gmail.com</p>
          <p>+91 8080959502</p>
        </div>
      </header>

      <section className="mb-10">
        <h3 className="text-lg font-black uppercase tracking-wider mb-4 border-l-4 border-slate-900 pl-4">Professional Summary</h3>
        <p className="leading-relaxed text-slate-700">
          I’m a dedicated Flutter developer at Baap Company, currently pursuing a Bachelor of Computer Applications (BCA). 
          I have hands-on experience in developing cross-platform applications for Android, iOS, and the Web using Flutter with GetX. 
          I also have knowledge of Node.js. I’m eager to apply my skills to real-world projects and continue growing as a software developer.
        </p>
      </section>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-10">
          <section>
            <h3 className="text-lg font-black uppercase tracking-wider mb-6 border-l-4 border-slate-900 pl-4">Project Experience</h3>
            
            <div className="space-y-8">
              <div>
                <h4 className="font-bold text-lg mb-1">Janhit App (Citizen Grievance System)</h4>
                <p className="text-slate-700 leading-relaxed text-sm">
                  Developed modules like complaint registration, real-time tracking, officer management, and notifications. 
                  Designed simple, user-friendly interfaces for citizens to report issues with photos and GPS location. 
                  Implemented role-based access (Citizen, Officer, Admin) and integrated APIs for seamless complaint lifecycle management.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-1">Real Estate App (Property Management System)</h4>
                <p className="text-slate-700 leading-relaxed text-sm">
                  Developed modules like property listing, buyer-seller interactions, booking requests, and visit scheduling. 
                  Designed clean, intuitive interfaces for property exploration with images and location details. 
                  Implemented role-based access and integrated APIs for property management and inquiry handling.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-1">E-Commerce App</h4>
                <p className="text-slate-700 leading-relaxed text-sm">
                  Designed and developed a cross-platform e-commerce application utilizing Flutter and Firebase. 
                  Implemented features such as user authentication, product listings, cart management, and payment gateway integration.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-black uppercase tracking-wider mb-6 border-l-4 border-slate-900 pl-4">Education</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-bold">Bachelor of Computer Application</p>
                <p>University of Mysore (Online)</p>
                <p className="text-slate-500">Expected Completion: November 2028</p>
              </div>
              <div>
                <p className="font-bold">HSC</p>
                <p>Annasaheb Awate College | Manchar Maharashtra</p>
                <p className="text-slate-500">2022-2023</p>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-10 bg-slate-50 p-6 rounded-2xl print:p-0 print:bg-transparent">
          <section>
            <h3 className="text-lg font-black uppercase tracking-wider mb-4 border-l-4 border-slate-900 pl-4">Skills</h3>
            <div className="space-y-4">
              <div>
                <p className="font-bold text-[10px] uppercase tracking-widest text-slate-500 mb-1">Mobile</p>
                <p className="text-sm font-medium">Flutter, Dart, Firebase, GetX, API Integration</p>
              </div>
              <div>
                <p className="font-bold text-[10px] uppercase tracking-widest text-slate-500 mb-1">Frontend</p>
                <p className="text-sm font-medium">HTML5, CSS3, JavaScript, Bootstrap</p>
              </div>
              <div>
                <p className="font-bold text-[10px] uppercase tracking-widest text-slate-500 mb-1">Backend</p>
                <p className="text-sm font-medium">Node.js</p>
              </div>
              <div>
                <p className="font-bold text-[10px] uppercase tracking-widest text-slate-500 mb-1">Tools</p>
                <p className="text-sm font-medium">Git, GitHub, GitLab, VS Code, Postman, Figma</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-black uppercase tracking-wider mb-4 border-l-4 border-slate-900 pl-4">Languages</h3>
            <ul className="text-sm font-medium space-y-1 list-disc list-inside">
              <li>English</li>
              <li>Hindi</li>
              <li>Marathi</li>
            </ul>
          </section>
        </div>
      </div>

      <footer className="mt-16 pt-8 border-t border-slate-200 text-center print:hidden">
        <button 
          onClick={() => window.print()} 
          className="bg-black text-white px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform"
        >
          Print to PDF / Save
        </button>
      </footer>
    </div>
  );
};

export default Resume;
