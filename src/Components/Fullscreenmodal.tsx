import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import "../Styles/Fullscreenmodal.css";
import heropic3 from "../Assests/heropic3.webp";
import starlogo from "../Assests/starlogo.webp";
import whatsapp from "../Assests/whatsapp.webp";
import messagelogo from "../Assests/messagelogo.webp";
import smslogo from "../Assests/smslogo.webp";
import messengerlogo from "../Assests/messengerlogo.webp";
import instalogo from "../Assests/instalogo.webp";
import correctfullscreenmodalpic from "../Assests/correctfullscreenmodalpic.webp";
import { CloseButton } from "react-bootstrap";
interface FullscreenModalProps {
  show: boolean;
  handleClose: () => void;
}
const Fullscreenmodal: React.FC = () => {
  const [show, setShow] = useState(false);

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  return (
    <>
      <Button variant="primary" onClick={handleShow}>
        Open Fullscreen Modal
      </Button>

      <Modal show={show} fullscreen={true} onHide={handleClose}>
        <Modal.Header>
          <CloseButton onClick={handleClose} className="custom-close-btn">
            <span>&times;</span>
          </CloseButton>
          <img src={starlogo} width={150} />

          {/* <Modal.Title>Full Screen Modal</Modal.Title> */}
        </Modal.Header>
        <Modal.Body>
          <div className="modal-parent">
            <div className="modal-left-pic">
              <img src={correctfullscreenmodalpic} />
            </div>
            <div className="modal-right-side">
              <div className="user-accountinfo">
                <div className="hero-link">
                  <img src={heropic3} width={49} alt="Sid Mr.Rapper" />
                  <div className="midhero">
                    <p className="leftpic-head">naseer_baloch_37</p>
                    <p className="leftpic-para">Naseer_baloch_006 . 13h Ago</p>
                  </div>
                </div>
                <button className="pink-btn">Follow</button>
              </div>

              <p className="accountinfo">
                Use headphones and level up your volume and feel the raat vibes
                🖤🦋✨
                <span className="bold-txt">
                  #faizan0915 #faizanedit #foryou #atifaslamsong #raat
                  #foryoupage #100kviews #trending #viral#video #grow#account
                  #tiktokpakistan{" "}
                </span>
              </p>
              <p className="account-icon">
                <i className="ri-music-2-line"></i> original sound - Janam007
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
                  <img src={whatsapp} width={30} height={30} />
                  <img src={messagelogo} width={30} height={30} />
                  <img src={smslogo} width={30} height={30} />
                  <img src={messengerlogo} width={30} height={30} />
                  <img src={instalogo} width={30} height={30} />
                </div>
              </div>
              <div className="copylinkinput">
                <input
                  type="text"
                  value="https://example.com/page"
                  id="linkInput"
                  className="linkinput"
                />
                <button className="link-btn">Copy Link</button>
              </div>
              <div className="commentsection">
                <div className="user-accountinfo">
                  <div className="hero-link">
                    <img src={heropic3} width={49} alt="Sid Mr.Rapper" />
                    <div className="midhero">
                      <p className="leftpic-head">naseer_baloch_37</p>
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
                  <input type="text" placeholder="Add comment..." />
                  <div className="input-icons">😊 😊</div>
                </div>
                <p className="post-name">Post</p>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Fullscreenmodal;
