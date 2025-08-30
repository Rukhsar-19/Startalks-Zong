import React from "react";
import "../Styles/Categories.css";
import { useState } from "react";

import { Button, Modal, CloseButton } from "react-bootstrap";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import homepic from "../Assests/homepic.webp";
import heropic3 from "../Assests/heropic3.webp";
import heropic4 from "../Assests/heropic4.webp";
import heropic5 from "../Assests/heropic5.webp";
import heropic6 from "../Assests/heropic6.webp";
import heropic7 from "../Assests/heropic7.webp";
import heroleftpic1 from "../Assests/heroleftpic1.webp";
import tabtoppic1 from "../Assests/tabtoppic1.webp";
import tabsidepic1 from "../Assests/tabsidepic1.webp";
import tabpic2 from "../Assests/tabpic2.webp";
import tabsidepic2 from "../Assests/tabsidepic2.webp";
import tabpic3 from "../Assests/tabpic3.webp";
import tabsidepic3 from "../Assests/tabsidepic3.webp";
import tabpic4 from "../Assests/tabpic4.webp";
import tabsidepic4 from "../Assests/tabsidepic4.webp";
import tabpic5 from "../Assests/tabpic5.webp";
import tabsidepic5 from "../Assests/tabsidepic5.webp";
import tabpic6 from "../Assests/tabpic6.webp";
import tabsidepic6 from "../Assests/tabsidepic6.webp";
import play from "../Assests/play.webp";
import userpic1 from "../Assests/userpic1.webp";
import userpic2 from "../Assests/userpic2.webp";
import userpic3 from "../Assests/userpic3.webp";
import userpic4 from "../Assests/userpic4.webp";
import userpic5 from "../Assests/userpic5.webp";
import userpic6 from "../Assests/userpic6.webp";
import userpic7 from "../Assests/userpic7.webp";
import userpic8 from "../Assests/userpic8.webp";
import starlogo from "../Assests/starlogo.webp";
import whatsapp from "../Assests/whatsapp.webp";
import messagelogo from "../Assests/messagelogo.webp";
import smslogo from "../Assests/smslogo.webp";
import messengerlogo from "../Assests/messengerlogo.webp";
import instalogo from "../Assests/instalogo.webp";
import correctfullscreenmodalpic from "../Assests/correctfullscreenmodalpic.webp";

import { Link } from "react-router-dom";
import Fullscreenmodal from "./Fullscreenmodal";
const Categories = () => {
  const [key, setKey] = useState("home");
  // onclickon cards
  const [show, setShow] = useState(false);

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);
  return (
    <section className="categories">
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
              <div className="col-lg-12">
                <Tabs
                  defaultActiveKey="profile"
                  id="uncontrolled-tab-example"
                  className="mb-3"
                >
                  <Tab eventKey="Top" title="Top">
                    <div className="row">
                      <div className="col-lg-4">
                        <div className="tabtop-parent" onClick={handleShow}>
                          <img src={tabtoppic1} />
                          <p className="tab-head">
                            Armyrequestdone
                            <span className="tab-headbold">
                              #foryou #viral#lillu#fyp#status#army...
                            </span>
                          </p>
                          <div className="tab-info">
                            <div className="tab-piccontent">
                              <img src={tabsidepic1} width={35} />
                              <p className="tab-pichead">black_scree..</p>
                            </div>
                            <div className="tab-contentlast">
                              <img src={play} width={24} />
                              <p className="play-para">815.2K</p>
                            </div>
                          </div>
                        </div>
                        {/* Reusable Fullscreen Modal */}
                        <Modal
                          show={show}
                          fullscreen={true}
                          onHide={handleClose}
                        >
                          <Modal.Header>
                            <CloseButton
                              onClick={handleClose}
                              className="custom-close-btn"
                            >
                              <span>&times;</span>
                            </CloseButton>
                            <img src={starlogo} width={150} />

                            {/* <Modal.Title>Full Screen Modal</Modal.Title> */}
                          </Modal.Header>
                          <Modal.Body  >
                            <div className="modal-parent">
                              <div className="modal-left-pic">
                                <img src={correctfullscreenmodalpic} />
                              </div>
                              <div className="modal-right-side">
                                <div className="user-accountinfo">
                                  <div className="hero-link">
                                    <img
                                      src={heropic3}
                                      width={49}
                                      alt="Sid Mr.Rapper"
                                    />
                                    <div className="midhero">
                                      <p className="leftpic-head">
                                        naseer_baloch_37
                                      </p>
                                      <p className="leftpic-para">
                                        Naseer_baloch_006 . 13h Ago
                                      </p>
                                    </div>
                                  </div>
                                  <button className="pink-btn">Follow</button>
                                </div>

                                <p className="accountinfo">
                                  Use headphones and level up your volume and
                                  feel the raat vibes 🖤🦋✨
                                  <span className="bold-txt">
                                    #faizan0915 #faizanedit #foryou
                                    #atifaslamsong #raat #foryoupage #100kviews
                                    #trending #viral#video #grow#account
                                    #tiktokpakistan{" "}
                                  </span>
                                </p>
                                <p className="account-icon">
                                  <i className="ri-music-2-line"></i> original
                                  sound - Janam007
                                </p>

                                <div className="account-buttons">
                                  <div className="account-chaticons">
                                    <button className="account-likebtn">
                                      <i className="ri-heart-line"></i>
                                      2k
                                    </button>
                                    <button className="account-likebtn">
                                      <i className="ri-chat-3-line"></i>
                                      241
                                    </button>
                                  </div>

                                  <div className="socialmedia-icons">
                                    <img
                                      src={whatsapp}
                                      width={30}
                                      height={30}
                                    />
                                    <img
                                      src={messagelogo}
                                      width={30}
                                      height={30}
                                    />
                                    <img src={smslogo} width={30} height={30} />
                                    <img
                                      src={messengerlogo}
                                      width={30}
                                      height={30}
                                    />
                                    <img
                                      src={instalogo}
                                      width={30}
                                      height={30}
                                    />
                                  </div>
                                </div>
                                <div className="copylinkinput">
                                  <input
                                    type="text"
                                    value="https://example.com/page"
                                    id="linkInput"
                                    className="linkinput"
                                  />
                                  <button className="link-btn">
                                    Copy Link
                                  </button>
                                </div>
                                <div className="commentsection">
                                  <div className="user-accountinfo">
                                    <div className="hero-link">
                                      <img
                                        src={heropic3}
                                        width={49}
                                        alt="Sid Mr.Rapper"
                                      />
                                      <div className="midhero">
                                        <p className="leftpic-head">
                                          naseer_baloch_37
                                        </p>
                                        <p className="leftpic-para">
                                          How neatly I write the date in my book
                                        </p>
                                      </div>
                                    </div>
                                    <div className="account-follow">
                                      <i className="ri-heart-line">8098</i>
                                    </div>
                                  </div>
                                  <div className="view-detail">
                                    <p className="view-day">1d ago</p>
                                    <p className="view-reply">Reply</p>
                                  </div>
                                  <div className="morereplies">
                                    <p className="replies-head">
                                      View more replies (64)
                                      <i className="ri-arrow-down-s-line"></i>
                                    </p>
                                  </div>
                                </div>

                                <div className="post">
                                  <div className="input-wrapper">
                                    <input
                                      type="text"
                                      placeholder="Add comment..."
                                    />
                                    <div className="input-icons">😊 😊</div>
                                  </div>
                                  <p className="post-name">Post</p>
                                </div>
                              </div>
                            </div>
                          </Modal.Body>
                        </Modal>
                        {/* jj */}
                      </div>
                      <div className="col-lg-4">
                        <div className="tabtop-parent">
                          <img src={tabpic2} />
                          <p className="tab-head">
                            <span className="tab-headbold">
                              #pakistan_army_zindabad🇵🇰#Foryou_viral_ourpakistaniarmy
                            </span>
                          </p>
                          <div className="tab-info">
                            <div className="tab-piccontent">
                              <img src={tabsidepic2} width={35} />
                              <p className="tab-pichead">pakistan770...</p>
                            </div>
                            <div className="tab-contentlast">
                              <img src={play} width={24} />
                              <p className="play-para">609.9K</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-4">
                        <div className="tabtop-parent">
                          <img src={tabpic3} />
                          <p className="tab-head">
                            <span className="tab-headbold">
                              LOVEYOUPAKISTAN LOVEYOU PAKISTAN ARMY🇵🇰🇵🇰
                            </span>
                          </p>
                          <div className="tab-info">
                            <div className="tab-piccontent">
                              <img src={tabsidepic3} width={35} />
                              <p className="tab-pichead">pakistanihero...</p>
                            </div>
                            <div className="tab-contentlast">
                              <img src={play} width={24} />
                              <p className="play-para">91.3K</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-4">
                        <div className="tabtop-parent">
                          <img src={tabpic4} />
                          <p className="tab-head">
                            <span className="tab-headbold">
                              #pakarmyzindabad #pakistanzindabad#foryoupage
                            </span>
                          </p>
                          <div className="tab-info">
                            <div className="tab-piccontent">
                              <img src={tabsidepic4} width={35} />
                              <p className="tab-pichead">sharoo...</p>
                            </div>
                            <div className="tab-contentlast">
                              <img src={play} width={24} />
                              <p className="play-para">9.7M</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-4">
                        <div className="tabtop-parent">
                          <img src={tabpic5} />
                          <p className="tab-head">
                            <span className="tab-headbold">#pakistanarmy</span>
                          </p>
                          <div className="tab-info">
                            <div className="tab-piccontent">
                              <img src={tabsidepic5} width={35} />
                              <p className="tab-pichead">khalid8852</p>
                            </div>
                            <div className="tab-contentlast">
                              <img src={play} width={24} />
                              <p className="play-para">733.9K</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-4">
                        <div className="tabtop-parent">
                          <img src={tabpic6} />
                          <p className="tab-head">
                            <span className="tab-headbold">
                              Pakistan Army😍 #foryoupage
                              #army#pakistaniarmy#foryou
                            </span>
                          </p>
                          <div className="tab-info">
                            <div className="tab-piccontent">
                              <img src={tabsidepic6} width={35} />
                              <p className="tab-pichead">poetryx2</p>
                            </div>
                            <div className="tab-contentlast">
                              <img src={play} width={24} />
                              <p className="play-para">222.4K</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-4">
                        <div className="tabtop-parent">
                          <img src={tabpic4} />
                          <p className="tab-head">
                            <span className="tab-headbold">
                              #pakarmyzindabad #pakistanzindabad#foryoupage
                            </span>
                          </p>
                          <div className="tab-info">
                            <div className="tab-piccontent">
                              <img src={tabsidepic4} width={35} />
                              <p className="tab-pichead">sharoo...</p>
                            </div>
                            <div className="tab-contentlast">
                              <img src={play} width={24} />
                              <p className="play-para">9.7M</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-4">
                        <div className="tabtop-parent">
                          <img src={tabpic5} />
                          <p className="tab-head">
                            <span className="tab-headbold">#pakistanarmy</span>
                          </p>
                          <div className="tab-info">
                            <div className="tab-piccontent">
                              <img src={tabsidepic5} width={35} />
                              <p className="tab-pichead">khalid8852</p>
                            </div>
                            <div className="tab-contentlast">
                              <img src={play} width={24} />
                              <p className="play-para">733.9K</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-4">
                        <div className="tabtop-parent">
                          <img src={tabpic6} />
                          <p className="tab-head">
                            <span className="tab-headbold">
                              Pakistan Army😍 #foryoupage
                              #army#pakistaniarmy#foryou
                            </span>
                          </p>
                          <div className="tab-info">
                            <div className="tab-piccontent">
                              <img src={tabsidepic6} width={35} />
                              <p className="tab-pichead">poetryx2</p>
                            </div>
                            <div className="tab-contentlast">
                              <img src={play} width={24} />
                              <p className="play-para">222.4K</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Tab>
                  <Tab eventKey="User" title="User">
                    <div className="row">
                      <div className="col-lg-12">
                        <div className="user-info">
                          <img src={userpic1} width={86} />
                          <div className="user-detail">
                            <p className="user-head">pakistanarmy6642</p>
                            <p className="user-name">
                              Pakistan Army .
                              <span className="user-follow">3301</span>Followers
                            </p>

                            <p className="user-name">Pakistan Army Zindabad</p>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-12">
                        <div className="user-info">
                          <img src={userpic2} width={86} />
                          <div className="user-detail">
                            <p className="user-head">pakarmyofficial_</p>
                            <p className="user-name">
                              Pakistan Army .
                              <span className="user-follow">24.2</span>Followers
                            </p>

                            <p className="user-name">Pakistan Army </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-12">
                        <div className="user-info">
                          <img src={userpic8} width={86} />
                          <div className="user-detail">
                            <p className="user-head">pakistan.army786</p>
                            <p className="user-name">
                              Pakistan Army .
                              <span className="user-follow">4574</span>Followers
                            </p>
                            <p className="user-name">Pak Army </p>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-12">
                        <div className="user-info">
                          <img src={userpic4} width={86} />
                          <div className="user-detail">
                            <p className="user-head">pakistanarmy309</p>
                            <p className="user-name">
                              Pakistan Army .
                              <span className="user-follow">3160</span>Followers
                            </p>
                            <p className="user-name">Pakistan Army Zindabad </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-12">
                        <div className="user-info">
                          <img src={userpic5} width={86} />
                          <div className="user-detail">
                            <p className="user-head">pakistanarmy12</p>
                            <p className="user-name">
                              Pakistan Army .
                              <span className="user-follow">294</span>Followers
                            </p>
                            <p className="user-name">Pakistan Army Zindabad </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-12">
                        <div className="user-info">
                          <img src={userpic6} width={86} />
                          <div className="user-detail">
                            <p className="user-head">aftabmalik966</p>
                            <p className="user-name">
                              Pakistan Army .
                              <span className="user-follow">1236</span>Followers
                            </p>
                            <p className="user-name">Pakistan Army Zindabad </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-12">
                        <div className="user-info user-last">
                          <img src={userpic7} width={86} />
                          <div className="user-detail">
                            <p className="user-head">yaseenarmy12</p>
                            <p className="user-name">
                              Pakistan Army .
                              <span className="user-follow">565</span>Followers
                            </p>
                            <p className="user-name">Pakistan Army Zindabad </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Tab>
                  <Tab eventKey="Videos" title="Videos">
                    Tab content for Videos
                  </Tab>
                </Tabs>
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

export default Categories;
