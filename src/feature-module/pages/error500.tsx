import { all_routes } from "../router/all_routes";
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";

const Error500 = () => {
  return (
    <>
      {/* Start Content */}
      <div className="container-fuild">
        <div className="w-100 overflow-hidden position-relative flex-wrap d-block vh-100">
          <div className="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap ">
            <div className="col-lg-6">
              <div className="d-flex flex-column align-items-center justify-content-center">
                <div className="error-images mb-5">
                  <ImageWithBasePath
                    src="assets/img/error-500.svg"
                    alt="image"
                    className="img-fluid"
                  />
                </div>
                <div className="text-center">
                  <h4 className="mb-3 fw-bold">Oops, something went wrong</h4>
                  <p className="fs-16 text-center">
                    Server Error 500. We apologise and are fixing the problem
                    <br />
                    Please try again at a later stage
                  </p>
                  <div className="d-flex justify-content-center pb-3">
                    <Link
                      to={all_routes.adminDashboard}
                      className="btn btn-primary d-flex align-items-center "
                    >
                      <i className="isax isax-arrow-left me-2" />
                      Back to Dashboard
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Content */}
    </>
  );
};

export default Error500;
