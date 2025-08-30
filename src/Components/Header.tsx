import React from "react";
import "../Styles/Header.css";

import starlogo from "../Assests/starlogo.webp";
import headerpic1 from "../Assests/headerpic1.webp";
import headerpic2 from "../Assests/headerpic2.webp";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <section className="header">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-3">
            <img src={starlogo} className="starlogoimg" />
          </div>
          <div className="col-lg-5">
            <div className="round-searchbar">
              <input
                type="text"
                className="search-input"
                placeholder="Search accounts & videos"
              />
              <span className="search-line"></span>

              <i className="ri-search-line search-icon"></i>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="header-pics">
              <img src={headerpic1} width={40} />
              <img src={headerpic2} width={40} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
