import React from 'react';
import FooterLogo from '@/assets/logo.svg';
import FacebookIcon from '@/assets/facebook.svg';
import GithubIcon from '@/assets/github.svg';
import GoogleIcon from '@/assets/google.svg';
import TwitterIcon from '@/assets/twitter-stroke-12.svg';
import MicrosoftIcon from '@/assets/microsoft-icon.svg';

function Footer() {
  const socialIcons = [
    { icon: FacebookIcon, alt: 'Facebook' },
    { icon: GithubIcon, alt: 'Github' },
    { icon: GoogleIcon, alt: 'Google' },
    { icon: TwitterIcon, alt: 'Twitter' },
    { icon: MicrosoftIcon, alt: 'Microsoft' },
  ];

  return (
    <footer className="bg-[#334155] text-gray-300 py-12 px-4">
      <div className="mx-auto max-w-6xl grid grid-cols-1 gap-8 md:grid-cols-7">

        {/* Columns 1-3: Logo & company description */}
        <div className="md:col-span-3 flex flex-col space-y-4">
          <div className="flex items-center space-x-2">
            <img src={FooterLogo} alt="Footer Logo" className="h-8 w-8 object-contain"/>
            <span className="text-xl font-semibold text-white">BywayEdu</span>
          </div>
          <p className="text-gray-400">
            Empowering learners through accessible and engaging online education. <br />
            Byway is a leading online learning platform dedicated to providing high-quality, flexible, and affordable educational experiences. 
          </p>
        </div>

        {/* Column 4: Get Help */}
        <div>
          <h4 className="mb-3 text-white font-semibold text-lg">Get Help</h4>
          <ul className="space-y-2">
            <li>Contact Us</li>
            <li>Latest Articles</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* Column 5: Programs */}
        <div>
          <h4 className="mb-3 text-white font-semibold text-lg">Programs</h4>
          <ul className="space-y-2">
            <li>Art & Design</li>
            <li>Business</li>
            <li>IT & Software</li>
            <li>Languages</li>
            <li>Programming</li>
          </ul>
        </div>

        {/* Columns 6-7: Contact Us */}
        <div className="md:col-span-2 flex flex-col space-y-4">
          <h4 className="text-white font-semibold text-lg">Contact Us</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Address: 123 Main Street, Anytown, CA 12345</li>
            <li>Tel: +(123) 456-7890</li>
            <li>Mail: bywayedu@webkul.in</li>
          </ul>

          {/* Social Icons */}
          <div className="flex space-x-3 mt-2">
            {socialIcons.map((item, index) => (
              <div
                key={index}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white hover:bg-gray-200 transition"
              >
                <img src={item.icon} alt={item.alt} className="h-5 w-5" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}


export default Footer;