import React from "react";
import "../Styles/Hero.css";
import { Link } from "react-router-dom";
import homepic from "../Assests/homepic.webp";
import heropic3 from "../Assests/heropic3.webp";
import heropic4 from "../Assests/heropic4.webp";
import heropic5 from "../Assests/heropic5.webp";
import heropic6 from "../Assests/heropic6.webp";
import heropic7 from "../Assests/heropic7.webp";
import heroleftpic1 from "../Assests/heroleftpic1.webp";
import swiperpic1 from "../Assests/swiperpic1.webp";
import swipersidepic1 from "../Assests/swipersidepic1.webp";
import swipersidepic2 from "../Assests/swipersidepic2.webp";
import swiperpic2 from "../Assests/swiperpic2.webp";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
const Hero = () => {
  return (
    <section className="hero">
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
                  <Link to="/fullmodal" className="hero-link">
                    <i className="ri-group-line"></i>
                    <p className="people-head">Following</p>
                  </Link>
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
                    <Link to="/categories" className="hero-link">
                      <img src={heropic6} width={49} alt="Sid Mr.Rapper" />
                      <div className="midhero">
                        <p className="leftpic-head">the_greatgatsby</p>
                        <p className="leftpic-para">gatsby9924</p>
                      </div>
                    </Link>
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
            <div className="hero-right">
              <Swiper
                spaceBetween={10}
                loop={true}
                direction={"vertical"}
                slidesPerView={1.5}
                className="mySwiper"
              >
                <SwiperSlide>
                  <div className="reel-slide">
                    <div className="reel-follow">
                      <div className="reel-info">
                        <img
                          src={swipersidepic1}
                          width={49}
                          height={49}
                          alt="Sid Mr.Rapper"
                        />
                        <div className="reel-names">
                          <p className="leftpic-head rightpic-head">haras191</p>
                          <i className="ri-music-2-line"></i>
                        </div>
                        <p className="leftpic-para">haras191</p>
                      </div>
                      <div className="div">
                        <button className="pink-btn">Follow</button>
                        <p className="reel-txt">
                          original sound - khalid.awan777
                        </p>
                      </div>
                    </div>
                    <div className="reel-pic">
                      <img src={swiperpic1} />

                      <div className="icon-column">
                        <button className="icon-btn">
                          <i className="ri-chat-3-line"></i>
                          12k
                        </button>
                        <button className="icon-btn">
                          <i className="ri-heart-line"></i>
                          12k
                        </button>
                        <button className="icon-btn">
                          <i className="ri-send-plane-line"></i>
                          182
                        </button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="reel-slide">
                    <div className="reel-follow">
                      <div className="reel-info">
                        <img
                          src={swipersidepic2}
                          width={49}
                          height={49}
                          alt="Sid Mr.Rapper"
                        />
                        <div className="reel-names">
                          <p className="leftpic-head rightpic-head">
                            titok <span className="leftpic-para">Janam007</span>
                          </p>

                          <div className="secondreel">
                            <p className="second-info">
                              Tikttok Viral my video #viral #duet #foryour page
                            </p>
                            <div className="audio-info">
                              <i className="ri-music-2-line"></i>
                              <span className="leftpic-para">
                                original sound - Janam007
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="div">
                        <button className="pink-btn">Follow</button>
                        {/* <p className="reel-txt">
                          original sound - khalid.awan777
                        </p> */}
                      </div>
                    </div>
                    <div className="reel-pic">
                      <img src={swiperpic2} />

                      <div className="icon-column">
                        <button className="icon-btn">
                          <i className="ri-chat-3-line"></i>
                          12k
                        </button>
                        <button className="icon-btn">
                          <i className="ri-heart-fill"></i>
                          12k
                        </button>

                        <button className="icon-btn">
                          <i className="ri-send-plane-line"></i>
                          182
                        </button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="reel-slide">
                    <div className="reel-follow">
                      <div className="reel-info">
                        <img
                          src={swipersidepic2}
                          width={49}
                          height={49}
                          alt="Sid Mr.Rapper"
                        />
                        <div className="reel-names">
                          <p className="leftpic-head rightpic-head">titok</p>
                          <i className="ri-music-2-line"></i>
                        </div>
                        <p className="leftpic-para">Janam007</p>
                      </div>
                      <div className="div">
                        <button className="pink-btn">Follow</button>
                        <p className="reel-txt">
                          original sound - khalid.awan777
                        </p>
                      </div>
                    </div>
                    <div className="reel-pic">
                      <img src={swiperpic2} />

                      <div className="icon-column">
                        <button className="icon-btn">
                          <i className="ri-heart-fill"></i>
                          12k
                        </button>
                        <button className="icon-btn">
                          <i className="ri-chat-3-line"></i>
                          12k
                        </button>
                        <button className="icon-btn">
                          <i className="ri-send-plane-line"></i>
                          182
                        </button>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              </Swiper>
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

export default Hero;
