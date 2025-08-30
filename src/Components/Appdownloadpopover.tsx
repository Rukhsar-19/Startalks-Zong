import React, { useState } from "react";
import "../Styles/Appdownloadpopover.css";
import popoverleft from "../Assests/popoverleft.webp";
import footerlogo1 from "../Assests/footerlogo1.webp";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
type Props = {
  // handleShow: () => void;
  setShowPopover: React.Dispatch<React.SetStateAction<boolean>>;
};
// const Appdownloadpopover: React.FC<AppdownloadpopoverProps> = ({ onClose }) => {
const Appdownloadpopover = (props: Props) => {
  const [show, setShow] = useState(true);

  const handleClose = () => {
    setShow(false);
    props.setShowPopover(false);
  };
  const handleShow = () => setShow(true);
  return (
    <>
      <Modal show={show} onHide={handleClose}>
        {/* <Modal.Header closeButton>
          {/* <Modal.Title>Modal heading</Modal.Title> */}
        {/* </Modal.Header>  */}
        <Modal.Body>
          <div className="popover-box">
            <button className="popover-close">×</button>
            <div className="row align-items-center">
              <div className="col-lg-6">
                <img src={popoverleft} alt="Download Info" />
              </div>
              <div className="col-lg-6">
                <div className="popover-content">
                  <p className="popover-head">To Get the Full Experience</p>
                  <p className="popover-para">Download the App on app store</p>
                  <img src={footerlogo1} width={150} />
                  <div className="popover-downloadbtn">
                    <button className="pink-btn download-btn">
                      Download Now <i className="ri-arrow-right-line"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        {/* <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleClose}>
            Save Changes
          </Button>
        </Modal.Footer> */}
      </Modal>
    </>
  );
};

export default Appdownloadpopover;
