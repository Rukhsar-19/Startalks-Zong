import React from "react";
import { Link } from "react-router-dom";
import "../Styles/Seeall.css";
import homepic from "../Assests/homepic.webp";
import heropic3 from "../Assests/heropic3.webp";
import heropic4 from "../Assests/heropic4.webp";
import heropic5 from "../Assests/heropic5.webp";
import heropic6 from "../Assests/heropic6.webp";
import heropic7 from "../Assests/heropic7.webp";
import heroleftpic1 from "../Assests/heroleftpic1.webp";
import seeallpic1 from "../Assests/seeallpic1.webp";
import seeallsmallpic1 from "../Assests/seeallsmallpic1.webp";
import seeallpic2 from "../Assests/seeallpic2.webp";
import seeallsmallpic2 from "../Assests/seeallsmallpic2.webp";
import seeallpic3 from "../Assests/seeallpic3.webp";
import seeallsmallpic3 from "../Assests/seeallsmallpic3.webp";
import seeallpic4 from "../Assests/seeallpic4.webp";
import seeallsmallpic4 from "../Assests/seeallsmallpic4.webp";
import seeallpic5 from "../Assests/seeallpic5.webp";
import seeallsmallpic5 from "../Assests/seeallsmallpic5.webp";
import seeallpic6 from "../Assests/seeallpic6.webp";
import seeallsmallpic6 from "../Assests/seeallsmallpic6.webp";
import seeallpic7 from "../Assests/seeallpic7.webp";
import seeallsmallpic7 from "../Assests/seeallsmallpic7.webp";
import seeallpic8 from "../Assests/seeallpic8.webp";
import seeallsmallpic8 from "../Assests/seeallsmallpic8.webp";
import seeallpic9 from "../Assests/seeallpic9.webp";
import seeallsmallpic9 from "../Assests/seeallsmallpic9.webp";
import Appdownloadpopover from "./Appdownloadpopover";
import { useState } from "react";

const Seeall = () => {
  const [showPopover, setShowPopover] = useState(false);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <section className="seeall">
      <div className="container">
        <div className="row">
          <div className="col-lg-4">
            <div className="hero-left">
              <ul className="hero-icons">
                <li>
                  <Link to="/" className="hero-link">
                    <img src={homepic} width={35} />
                    <p className="home-head">For You</p>
                  </Link>
                </li>
                <li>
                  <a href="#" className="hero-link">
                    <i className="ri-group-line"></i>
                    <p className="people-head">Following</p>
                  </a>
                </li>
              </ul>
              <div className="hero-mid">
                <h2 className="hero-name">Suggested accounts</h2>
                <ul className="hero-icons">
                  <li>
                    <a href="#" className="hero-link">
                      <img src={heroleftpic1} width={49} alt="Sid Mr.Rapper" />
                      <div className="midhero">
                        <p className="leftpic-head">sidmr.rapper4</p>
                        <p className="leftpic-para">Sid Mr.Rapper</p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hero-link">
                      <img src={heropic3} width={49} alt="Sid Mr.Rapper" />
                      <div className="midhero">
                        <p className="leftpic-head">naseer_baloch_37</p>
                        <p className="leftpic-para">Naseer_baloch_006</p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hero-link">
                      <img src={heropic4} width={49} alt="Sid Mr.Rapper" />
                      <div className="midhero">
                        <p className="leftpic-head">Zohair Naeem</p>
                        <p className="leftpic-para">zohair_Naeem_07</p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hero-link">
                      <img src={heropic5} width={49} alt="Sid Mr.Rapper" />
                      <div className="midhero">
                        <p className="leftpic-head">kanwal.135</p>
                        <p className="leftpic-para">kanwalay</p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <Link to="/seeall" className="seeallbtn">
                      See All
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="hero-mid">
                <h2 className="hero-name">Following accounts</h2>
                <ul className="hero-icons">
                  <li>
                    <a href="#" className="hero-link">
                      <img src={heropic6} width={49} alt="Sid Mr.Rapper" />
                      <div className="midhero">
                        <p className="leftpic-head">the_greatgatsby</p>
                        <p className="leftpic-para">gatsby9924</p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hero-link">
                      <img src={heropic7} width={49} alt="Sid Mr.Rapper" />
                      <div className="midhero">
                        <p className="leftpic-head">seehum_rizwan</p>
                        <p className="leftpic-para">seewrites</p>
                      </div>
                    </a>
                  </li>

                  <li>
                    <a href="#" className="seeallbtn">
                      See All
                    </a>
                  </li>
                </ul>
              </div>
              <div className="hero-mid">
                <h2 className="hero-name">Discover</h2>
                <div className="discover-parent">
                  <div className="discover-center">
                    <a href="#" className="discover-box">
                      <p className="discover-para">#latenightsnack</p>
                    </a>

                    <a href="#" className="discover-box">
                      <p className="discover-para">#gamercheck</p>
                    </a>
                  </div>
                  <div className="discover-center">
                    <a href="#" className="discover-box">
                      <p className="discover-para">#اغنية_لؤلؤ</p>
                    </a>

                    <a href="#" className="discover-box">
                      <p className="discover-para">#Finger Dance - TAERI</p>
                    </a>
                  </div>
                  <div className="discover-center">
                    <a href="#" className="discover-box">
                      <p className="discover-para">#notthatmuch</p>
                    </a>

                    <a href="#" className="discover-box">
                      <p className="discover-para">#ما_نستمر</p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="row">
              <div className="col-lg-4 ">
                <div
                  className="seeall-parent"
                  onClick={() => setShowPopover(true)}
                >
                  <img src={seeallpic1} className="seeall-pic" />
                  <div className="seeall-overlay"></div>
                  <div className="see-txt">
                    <img src={seeallsmallpic1} />
                    <p className="seeall-name">Atif Aslam</p>
                    <p className="seeall-content">the_atif_aslam</p>
                    <button className="pink-btn">Follow</button>
                  </div>
                </div>
                {/* Show Popover if true */}
                {showPopover && (
                  <Appdownloadpopover setShowPopover={setShowPopover} />
                )}
              </div>
              <div className="col-lg-4 ">
                <div
                  className="seeall-parent"
                  onClick={() => setShowPopover(true)}
                >
                  <img src={seeallpic2} className="seeall-pic" />
                  <div className="seeall-overlay"></div>
                  <div className="see-txt">
                    <img src={seeallsmallpic2} />
                    <p className="seeall-name">Ali Zafar</p>
                    <p className="seeall-content">legend_ali_zafar</p>
                    <button className="pink-btn">Follow</button>
                  </div>
                </div>
                {/* Show Popover if true */}
                {showPopover && (
                  <Appdownloadpopover setShowPopover={setShowPopover} />
                )}
              </div>
              <div className="col-lg-4 ">
                <div
                  className="seeall-parent"
                  onClick={() => setShowPopover(true)}
                >
                  <img src={seeallpic3} className="seeall-pic" />
                  <div className="seeall-overlay"></div>
                  <div className="see-txt">
                    <img src={seeallsmallpic3} />
                    <p className="seeall-name">Fawad Khan</p>
                    <p className="seeall-content">fawad_khan_81</p>
                    <button className="pink-btn">Follow</button>
                  </div>
                </div>
                {/* Show Popover if true */}
                {showPopover && (
                  <Appdownloadpopover setShowPopover={setShowPopover} />
                )}
              </div>
              <div className="col-lg-4 ">
                <div
                  className="seeall-parent seeall-gap"
                  onClick={() => setShowPopover(true)}
                >
                  <img src={seeallpic4} className="seeall-pic" />
                  <div className="seeall-overlay"></div>
                  <div className="see-txt">
                    <img src={seeallsmallpic4} />
                    <p className="seeall-name">Ramsha Khan</p>
                    <p className="seeall-content">ramshakhan_official</p>
                    <button className="pink-btn">Follow</button>
                  </div>
                </div>
                {/* Show Popover if true */}
                {showPopover && (
                  <Appdownloadpopover setShowPopover={setShowPopover} />
                )}
              </div>
              <div className="col-lg-4 ">
                <div
                  className="seeall-parent seeall-gap"
                  onClick={() => setShowPopover(true)}
                >
                  <img src={seeallpic5} className="seeall-pic" />
                  <div className="seeall-overlay"></div>
                  <div className="see-txt">
                    <img src={seeallsmallpic5} />
                    <p className="seeall-name">SairaYousaf</p>
                    <p className="seeall-content">sairoz</p>
                    <button className="pink-btn">Follow</button>
                  </div>
                </div>
                {/* Show Popover if true */}
                {showPopover && (
                  <Appdownloadpopover setShowPopover={setShowPopover} />
                )}
              </div>
              <div className="col-lg-4 ">
                <div
                  className="seeall-parent seeall-gap"
                  onClick={() => setShowPopover(true)}
                >
                  <img src={seeallpic6} className="seeall-pic" />
                  <div className="seeall-overlay"></div>
                  <div className="see-txt">
                    <img src={seeallsmallpic6} />
                    <p className="seeall-name">SajalAli</p>
                    <p className="seeall-content">sajalaly</p>
                    <button className="pink-btn">Follow</button>
                  </div>
                </div>
                {/* Show Popover if true */}
                {showPopover && (
                  <Appdownloadpopover setShowPopover={setShowPopover} />
                )}
              </div>
              <div className="col-lg-4 ">
                <div
                  className="seeall-parent seeall-gap"
                  onClick={() => setShowPopover(true)}
                >
                  <img src={seeallpic7} className="seeall-pic" />
                  <div className="seeall-overlay"></div>
                  <div className="see-txt">
                    <img src={seeallsmallpic7} />
                    <p className="seeall-name">Coke Studio</p>
                    <p className="seeall-content">coke_studio_pk</p>
                    <button className="pink-btn">Follow</button>
                  </div>
                </div>
                {/* Show Popover if true */}
                {showPopover && (
                  <Appdownloadpopover setShowPopover={setShowPopover} />
                )}
              </div>
              <div className="col-lg-4 ">
                <div
                  className="seeall-parent seeall-gap"
                  onClick={() => setShowPopover(true)}
                >
                  <img src={seeallpic8} className="seeall-pic" />
                  <div className="seeall-overlay"></div>
                  <div className="see-txt">
                    <img src={seeallsmallpic8} />
                    <p className="seeall-name">mr.rapper056</p>
                    <p className="seeall-content">rapper_code045</p>
                    <button className="pink-btn">Follow</button>
                  </div>
                </div>
                {/* Show Popover if true */}
                {showPopover && (
                  <Appdownloadpopover setShowPopover={setShowPopover} />
                )}
              </div>
              <div className="col-lg-4 ">
                <div
                  className="seeall-parent seeall-gap"
                  onClick={() => setShowPopover(true)}
                >
                  <img src={seeallpic9} className="seeall-pic" />
                  <div className="seeall-overlay"></div>
                  <div className="see-txt">
                    <img src={seeallsmallpic9} />
                    <p className="seeall-name">movie_clips</p>
                    <p className="seeall-content">movie_shorts045</p>
                    <button className="pink-btn">Follow</button>
                  </div>
                </div>
                {/* Show Popover if true */}
                {showPopover && (
                  <Appdownloadpopover setShowPopover={setShowPopover} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* get app btn fixed */}
      <div className="getapp">
        <button className="pink-btn get-btn">Getapp</button>
      </div>
    </section>
  );
};

export default Seeall;
