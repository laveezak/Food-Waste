import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <footer className="absolute bottom-0 bg-theme-bg shadow w-full">
      <div className="lg:w-[80%] mx-auto p-4 md:py-8">
        
        {/* Centered Footer Links */}
        <div className="flex items-center justify-center">
          <ul className="flex flex-wrap justify-center items-center text-sm font-medium text-white list-none p-0 m-0">
            
            <li>
              <Link
                to="/about-us"
                className="me-4 md:me-6 text-white no-underline hover:text-theme-color"
              >
                About Us
              </Link>
            </li>

            <li>
              <Link
                to="/privacy-policy"
                className="me-4 md:me-6 text-white no-underline hover:text-theme-color"
              >
                Privacy Policy
              </Link>
            </li>

            {/* <li>
              <Link
                to=""
                className="me-4 md:me-6 text-white no-underline hover:text-theme-color"
              >
                Licensing
              </Link>
            </li> */}

            <li>
              <Link
                to="/contact-us"
                className="text-white no-underline hover:text-theme-color"
              >
                Contact Us
              </Link>
            </li>

          </ul>
        </div>

        <hr className="my-6 border-border-info-color sm:mx-auto lg:my-8" />

        {/* Copyright */}
        <div className="font-Roboto flex justify-center text-white items-center text-sm sm:text-center">
          © {new Date().getFullYear()}
          
          <Link to="/" className="ml-1 no-underline text-white">
            Your Website
          </Link>

          . All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;