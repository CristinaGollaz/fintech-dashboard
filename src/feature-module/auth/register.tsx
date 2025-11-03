import { Link } from "react-router";
import { all_routes } from "../router/all_routes";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { useState } from "react";
type PasswordField = "password" | "confirmPassword";

const Register = () => {
  const [passwordVisibility, setPasswordVisibility] = useState({
    password: false,
    confirmPassword: false,
  });

  const togglePasswordVisibility = (field: PasswordField) => {
    setPasswordVisibility((prevState) => ({
      ...prevState,
      [field]: !prevState[field],
    }));
  };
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
                <div className="d-flex flex-column justify-content-lg-center p-4 p-lg-0 pt-lg-4 pb-0 flex-fill">
                  <div className="mx-auto mb-5 text-center">
                    <ImageWithBasePath
                      src="assets/img/logo.svg"
                      className="img-fluid"
                      alt="Logo"
                    />
                  </div>
                  <div className="card border-0 p-lg-3 shadow-lg rounded-2">
                    <div className="card-body">
                      <div className="text-center mb-3">
                        <h5 className="mb-2">Sign Up</h5>
                        <p className="mb-0">
                          Please enter your details to create account
                        </p>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <div className="input-group">
                          <span className="input-group-text border-end-0">
                            <i className="isax isax-profile" />
                          </span>
                          <input
                            type="text"
                            defaultValue=""
                            className="form-control border-start-0 ps-0"
                            placeholder="Name"
                          />
                        </div>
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
                        <label className="form-label">Password</label>
                        <div className="pass-group input-group">
                          <span className="input-group-text border-end-0">
                            <i className="isax isax-lock" />
                          </span>
                          <span
                            className={`isax toggle-password ${passwordVisibility.password
                              ? "isax-eye"
                              : "isax-eye-slash"
                              }`}
                            onClick={() =>
                              togglePasswordVisibility("password")
                            }
                          ></span>
                          <input
                            type={
                              passwordVisibility.password
                                ? "text"
                                : "password"
                            }
                            className="pass-input form-control border-start-0 ps-0"
                            placeholder="****************"
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Confirm Password</label>
                        <div className="pass-group input-group">
                          <span className="input-group-text border-end-0">
                            <i className="isax isax-lock" />
                          </span>
                          <span
                            className={`isax toggle-password ${passwordVisibility.confirmPassword
                              ? "isax-eye"
                              : "isax-eye-slash"
                              }`}
                            onClick={() =>
                              togglePasswordVisibility("confirmPassword")
                            }
                          ></span>
                          <input
                            type={
                              passwordVisibility.confirmPassword
                                ? "text"
                                : "password"
                            }
                            className="pass-input form-control border-start-0 ps-0"
                            placeholder="****************"
                          />
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center">
                          <div className="form-check form-check-md mb-0">
                            <input
                              className="form-check-input"
                              id="remember_me"
                              type="checkbox"
                            />
                            <label
                              htmlFor="remember_me"
                              className="form-check-label mt-0"
                            >
                              I agree to the
                            </label>
                            <div className="d-inline-flex">
                              <Link
                                to="#"
                                className="text-decoration-underline me-1"
                              >
                                Terms of Service
                              </Link>{" "}
                              and{" "}
                              <Link
                                to="#"
                                className="text-decoration-underline ms-1"
                              >
                                {" "}
                                Privacy Policy
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mb-1">
                        <Link to={all_routes.login}
                          type="submit"
                          className="btn bg-primary-gradient text-white w-100"
                        >
                          Sign Up
                        </Link>
                      </div>
                      <div className="login-or">
                        <span className="span-or">Or</span>
                      </div>
                      <div className="mb-3">
                        <div className="d-flex align-items-center justify-content-center flex-wrap">
                          <div className="text-center me-2 flex-fill">
                            <Link
                              to="#"
                              className="br-10 p-1 btn btn-light d-flex align-items-center justify-content-center"
                            >
                              <ImageWithBasePath
                                className="img-fluid m-1"
                                src="assets/img/icons/facebook-logo.svg"
                                alt="Facebook"
                              />
                            </Link>
                          </div>
                          <div className="text-center me-2 flex-fill">
                            <Link
                              to="#"
                              className="br-10 p-1 btn btn-light d-flex align-items-center justify-content-center"
                            >
                              <ImageWithBasePath
                                className="img-fluid m-1"
                                src="assets/img/icons/google-logo.svg"
                                alt="Google"
                              />
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="text-center">
                        <h6 className="fw-normal fs-14 text-dark mb-0">
                          Already have an account?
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

export default Register;
