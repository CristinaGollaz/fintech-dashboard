
import { all_routes } from "../router/all_routes";
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";

const Success = () => {
  return (
    <>
      {/* ========================
      Start Page Content
		========================= */}
      <div className="container-fuild">
        <div className="w-100 overflow-hidden position-relative flex-wrap d-block vh-100">
          {/* start row */}
          <div className="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap ">
            <div className="col-lg-4 mx-auto">
              <div className="d-flex justify-content-center align-items-center">
                <div className="d-flex flex-column justify-content-lg-center p-4 p-lg-0 pb-0 flex-fill">
                  <div className=" mx-auto mb-5 text-center">
                    <ImageWithBasePath
                      src="assets/img/logo.svg"
                      className="img-fluid"
                      alt="Logo"
                    />
                  </div>
                  <div className="card border-0 p-lg-3">
                    <div className="card-body">
                      <div className="mb-3 text-center">
                        <span>
                          <i className="isax isax-tick-circle5 text-success fs-48" />
                        </span>
                      </div>
                      <div className="text-center mb-3">
                        <h5 className="mb-2">Success</h5>
                        <p className="mb-0">
                          Your new password has been successfully saved.
                        </p>
                      </div>
                      <div>
                        <Link
                          to={all_routes.login}
                          className="btn btn-primary bg-gradient w-100"
                        >
                          Back to Sign In
                        </Link>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                  {/* end card */}
                </div>
              </div>
            </div>
            {/* end col */}
          </div>
          {/* end row */}
        </div>
      </div>
      {/* ========================
			End Page Content
		========================= */}
    </>
  );
};

export default Success;
