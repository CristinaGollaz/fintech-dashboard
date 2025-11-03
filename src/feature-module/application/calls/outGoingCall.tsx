import { Link } from "react-router";
import Footer from "../../../core/common/footer/footer";
import ImageWithBasePath from "../../../core/imageWithBasePath";

const OutGoingCall = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Container  */}
        <div className="content content-two">
          {/* start row  */}
          <div className="row">
            <div className="col-xxl-12">
              <div className="card incoming-call mb-0 shadow-none">
                <div className="card-body text-center d-flex flex-column justify-content-center">
                  <div className="voice-call-img mb-3">
                    <ImageWithBasePath
                      src="assets/img/users/user-01.jpg"
                      className="img-fluid rounded-circle"
                      alt="img"
                    />
                  </div>
                  <h5>Anthony Lewis</h5>
                  <p>Calling...</p>
                  <div className="d-flex align-items-center justify-content-center">
                    <Link
                      to="#"
                      className="btn btn-light call-item p-0 d-flex align-items-center justify-content-center me-3"
                    >
                      <i className="ti ti-video fs-20" />
                    </Link>
                    <Link
                      to="#"
                      className="btn btn-light call-item p-0 d-flex align-items-center justify-content-center me-3"
                    >
                      <i className="ti ti-microphone fs-20" />
                    </Link>
                    <Link
                      to="#"
                      className="btn btn-danger call-item p-0 d-flex align-items-center justify-content-center me-3"
                    >
                      <i className="ti ti-phone-off fs-20" />
                    </Link>
                    <Link
                      to="#"
                      className="btn btn-light call-item p-0 d-flex align-items-center justify-content-center me-3"
                    >
                      <i className="ti ti-user-plus fs-20" />
                    </Link>
                    <Link
                      to="#"
                      className="btn btn-light call-item p-0 d-flex align-items-center justify-content-center"
                    >
                      <i className="ti ti-volume fs-20" />
                    </Link>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
          </div>
          {/* end row  */}
        </div>
        {/* End Container  */}
        {/* Start Footer*/}
       <Footer/>
        {/* End Footer*/}
      </div>
      {/* ========================
			End Page Content
		========================= */}
    </>
  );
};

export default OutGoingCall;
