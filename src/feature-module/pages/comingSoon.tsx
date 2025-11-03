import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";

const ComingSoon = () => {
  return (
    <>
      {/* Start Content */}
      <div className="container-fuild">
        <div className="w-100 overflow-hidden position-relative flex-wrap d-block vh-100">
          {/* start row */}
          <div className="row justify-content-center align-items-center vh-100 overflow-auto flex-wrap ">
            <div className="col-lg-6 mx-auto">
              <div className="card">
                <div className="comming-soon-pg d-flex flex-column align-items-center justify-content-center">
                  <div className="mb-2 p-4">
                    <ImageWithBasePath
                      src="assets/img/favicon.png"
                      alt="logo"
                      className="img-fluid"
                    />
                  </div>
                  <div>
                    <p className="mb-2">Our Website is</p>
                  </div>
                  <div className="d-flex align-items-center justify-content-center mb-2">
                    <h1 className="text-primary text-center">
                      COMING <span className="text-dark">SOON</span>
                    </h1>
                  </div>
                  <p className="fs-16 text-gray text-center">
                    Please check back later, We are working hard to get
                    <br /> everything just right.
                  </p>
                  <ul className="d-inline-flex list-unstyled align-items-center justify-content-center mb-3">
                    <li className="me-sm-3 me-2">
                      <div className="d-flex flex-column align-items-center">
                        <div className="d-fle align-items-center mb-2 justify-content-center flex-column border rounded bg-light px-sm-4 py-sm-3 p-2">
                          <h3 className="days fs-sm-30 text-dark fs-24">54</h3>
                          <p className="text-gray fw-medium fs-16">Days</p>
                        </div>
                      </div>
                    </li>
                    <li className="text-dark fw-normal fs-18 me-sm-3 mb-2 me-2">
                      :
                    </li>
                    <li className="me-sm-3 me-2">
                      <div className="d-flex flex-column align-items-center">
                        <div className="d-flex align-items-center mb-2 justify-content-center flex-column border rounded bg-light px-sm-4 py-sm-3 p-2">
                          <h3 className="hours fs-sm-30 text-dark fs-24">2</h3>
                          <p className="text-gray fw-medium fs-16">Hrs</p>
                        </div>
                      </div>
                    </li>
                    <li className="text-dark fw-normal fs-18 me-sm-3 mb-2 me-2">
                      :
                    </li>
                    <li className="me-sm-3 me-2">
                      <div className="d-flex flex-column align-items-center">
                        <div className="d-flex align-items-center mb-2 justify-content-center flex-column border rounded bg-light px-sm-4 py-sm-3 p-2">
                          <h3 className="minutes fs-sm-30 text-dark fs-24">
                            54
                          </h3>
                          <p className="text-gray fw-medium fs-16">Min</p>
                        </div>
                      </div>
                    </li>
                    <li className="text-dark fw-normal fs-18 me-sm-3 mb-2 me-2">
                      :
                    </li>
                    <li>
                      <div className="d-flex flex-column align-items-center">
                        <div className="d-flex align-items-center mb-2 justify-content-center flex-column border rounded bg-light px-sm-4 py-sm-3 p-2">
                          <h3 className="seconds fs-sm-30 text-dark fs-24">
                            10
                          </h3>
                          <p className="text-gray fw-medium fs-16">Sec</p>
                        </div>
                      </div>
                    </li>
                  </ul>
                  <div className="w-75">
                    <div className="subscribe-form w-100">
                      <div className="mb-3">
                        <p className="d-flex text-gray-9 text-center justify-content-center fw-normal fs-16">
                          Subscribe to get notified!
                        </p>
                      </div>
                      <div className="bg-transparent border p-2 d-flex align-items-center rounded ps-0 mb-3">
                        <input
                          type="email"
                          className="form-control bg-transparent border-0"
                          placeholder="Enter Your Email"
                        />
                        <Link
                          to="#"
                          className="btn btn-primary"
                        >
                          Subscribe
                        </Link>
                      </div>
                    </div>
                    <div className="d-flex flex-wrap justify-content-center align-items-center pb-3">
                      <Link
                        to="#"
                        className="btn btn-dark rounded-circle btn-icon btn-sm me-2 d-flex align-items-center justify-content-center"
                      >
                        <ImageWithBasePath
                          src="assets/img/icons/facebook-white.svg"
                          className="img-fluid"
                        />
                      </Link>
                      <Link
                        to="#"
                        className="btn btn-dark rounded-circle btn-icon btn-sm me-2 d-flex align-items-center justify-content-center"
                      >
                        <ImageWithBasePath
                          src="assets/img/icons/instagram.svg"
                          className="img-fluid"
                        />
                      </Link>
                      <Link
                        to="#"
                        className="btn btn-dark rounded-circle btn-icon btn-sm me-2 d-flex align-items-center justify-content-center"
                      >
                        <ImageWithBasePath
                          src="assets/img/icons/twitter.svg"
                          className="img-fluid"
                        />
                      </Link>
                      <Link
                        to="#"
                        className="btn btn-dark rounded-circle btn-icon btn-sm me-2 d-flex align-items-center justify-content-center"
                      >
                        <ImageWithBasePath
                          src="assets/img/icons/pinterest.svg"
                          className="img-fluid"
                        />
                      </Link>
                      <Link
                        to="#"
                        className="btn btn-dark rounded-circle btn-icon btn-sm d-flex align-items-center justify-content-center"
                      >
                        <ImageWithBasePath
                          src="assets/img/icons/linkedin.svg"
                          className="img-fluid"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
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

export default ComingSoon;
