import { Link } from "react-router"
import ImageWithBasePath from "../../../core/imageWithBasePath"
import Footer from "../../../core/common/footer/footer"

const VoiceCalls = () => {
  return (
    <>
  {/* ========================
			Start Page Content
		========================= */}
  <div className="page-wrapper">
    {/* start container */}
    <div className="content content-two">
      <div className="col-xxl-12">
        <div className="card incoming-call mb-0 shadow-none">
          <div className="card-header">
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center">
                <span className="avatar avatar-lg avatar-rounded me-2">
                  <ImageWithBasePath
                    src="assets/img/users/user-01.jpg"
                    className="img-fluid rounded-circle"
                    alt="img"
                  />
                </span>
                <div>
                  <h6 className="mb-1">
                    <Link to="#">Anthony Lewis</Link>
                  </h6>
                  <span className="d-block">Online</span>
                </div>
              </div>
              <Link
                to="#"
                className="avatar avatar-md rounded-circle bg-light text-dark"
              >
                <i className="ti ti-user-plus fs-20" />
              </Link>
            </div>
          </div>{" "}
          {/* end card-header */}
          <div className="card-body position-relative text-center d-flex flex-column justify-content-center">
            <div className="voice-call-img mb-3">
              <ImageWithBasePath
                src="assets/img/users/user-01.jpg"
                className="img-fluid rounded-circle"
                alt="img"
              />
            </div>
            <h5>Anthony Lewis</h5>
            <p>00:24</p>
            <Link
              to="#"
              className="avatar avatar-xl position-absolute end-0 bottom-0 m-3"
            >
              <ImageWithBasePath src="assets/img/users/user-05.jpg" alt="Img" />
            </Link>
          </div>{" "}
          {/* end card-body */}
          <div className="card-footer">
            <div className="d-flex align-items-center justify-content-center">
              <Link
                to="#"
                className="btn btn-light call-item p-0 d-flex align-items-center justify-content-center me-3"
              >
                <i className="ti ti-video fs-20" />
              </Link>
              <Link
                to="#"
                className="btn btn-danger call-item p-0 d-flex align-items-center justify-content-center me-3"
              >
                <i className="ti ti-phone fs-20" />
              </Link>
              <Link
                to="#"
                className="btn btn-light call-item p-0 d-flex align-items-center justify-content-center"
              >
                <i className="ti ti-microphone fs-20" />
              </Link>
            </div>
          </div>{" "}
          {/* end card-footer */}
        </div>{" "}
        {/* end card */}
      </div>
    </div>
    {/* end container*/}
   <Footer/>
  </div>
  {/* ========================
			Start Page Content
		========================= */}
</>

  )
}

export default VoiceCalls