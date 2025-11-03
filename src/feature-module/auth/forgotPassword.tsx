import ImageWithBasePath from "../../core/imageWithBasePath";
import { Link } from "react-router";
import { all_routes } from "../router/all_routes";

const ForgotPassword = () => {
  return (
    <>
      {/* Start Content */}
      <div className="container-fuild">
        <div className="w-100 overflow-hidden position-relative flex-wrap d-block vh-100">
          {/* start row */}
          <div className="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap ">
            <div className="col-lg-4 mx-auto">
              <form
                
                className="d-flex justify-content-center align-items-center"
              >
                <div className="d-flex flex-column justify-content-lg-center p-4 p-lg-0 pb-0 flex-fill">
                  <div className=" mx-auto mb-5 text-center">
                    <ImageWithBasePath
                      src="assets/img/logo.svg"
                      className="img-fluid"
                      alt="Logo"
                    />
                  </div>
                  <div className="card border-0 p-lg-3 shadow-lg rounded-2">
                    <div className="card-body">
                      <div className="text-center mb-3">
                        <h5 className="mb-2">Forgot Paassword</h5>
                        <p className="mb-0">
                          No worries, we’ll send you reset instructions
                        </p>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Email Address</label>
                        <div className="input-group">
                          <span className="input-group-text border-end-0">
                            <i className="isax isax-sms-notification" />
                          </span>
                          <input
                            type="text"
                            defaultValue=""
                            className="form-control border-start-0 ps-0"
                            placeholder="Enter Email Address"
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <button
                          type="submit"
                          className="btn bg-primary-gradient text-white w-100"
                        >
                          Reset Password
                        </button>
                      </div>
                      <div className="text-center">
                        <h6 className="fw-normal fs-14 text-dark mb-0">
                          Return to
                          <Link to={all_routes.login} className="hover-a">
                            {" "}
                            Sign In
                          </Link>
                        </h6>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                  {/* end card */}
                </div>
              </form>
            </div>
            {/* end col */}
          </div>
          {/* end row */}
        </div>
      </div>
      {/* End Content */}
    </>
  );
};

export default ForgotPassword;
