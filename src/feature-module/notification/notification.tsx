import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { all_routes } from "../router/all_routes";

const Notification = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content content-two">
          {/* Start Breadcrumb */}
          <div className="mb-3">
            <h6>All Notifications</h6>
          </div>
          {/* End Breadcrumb */}
          <div className="card mb-3">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="d-flex me-2">
                  <Link
                    to={all_routes.profile}
                    className="avatar avatar-lg avatar-rounded"
                  >
                    <ImageWithBasePath
                      src="assets/img/profiles/avatar-19.jpg"
                      alt="Elwis Mathew"
                    />
                  </Link>
                </div>
                <div className="flex-fill ml-3">
                  <p className=" mb-0">
                    <Link to={all_routes.profile} className="fs-14 fw-semibold">
                      Elwis Mathew
                    </Link>{" "}
                    <span>added a new product</span>{" "}
                    <Link to={all_routes.profile} className="fs-14 fw-semibold">
                      Redmi Pro 7 Mobile
                    </Link>
                  </p>
                  <span>
                    <i className="ti ti-clock me-1" />
                    Just Now
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="card mb-3">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="d-flex me-2">
                  <Link
                    to={all_routes.profile}
                    className="avatar avatar-lg avatar-rounded"
                  >
                    <ImageWithBasePath
                      src="assets/img/profiles/avatar-18.jpg"
                      alt="Elizabeth Olsen"
                    />
                  </Link>
                </div>
                <div className="flex-fill ml-3">
                  <p className=" mb-0">
                    <Link to={all_routes.profile} className="fs-14 fw-semibold">
                      Elizabeth Olsen
                    </Link>{" "}
                    <span>added a new product category</span>{" "}
                    <Link to={all_routes.profile} className="fs-14 fw-semibold">
                      Desktop Computers
                    </Link>
                  </p>
                  <span className="fs-12 d-flex align-items-center">
                    <i className="ti ti-clock me-1" />4 min ago
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="card mb-3">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="d-flex me-2">
                  <Link
                    to={all_routes.profile}
                    className="avatar avatar-lg avatar-rounded"
                  >
                    <ImageWithBasePath
                      src="assets/img/profiles/avatar-17.jpg"
                      alt="William Smith"
                    />
                  </Link>
                </div>
                <div className="flex-fill ml-3">
                  <p className=" mb-0">
                    <Link to={all_routes.profile} className="fs-14 fw-semibold">
                      William Smith
                    </Link>{" "}
                    <span>added a new sales list for</span>{" "}
                    <Link to={all_routes.profile} className="fs-14 fw-semibold">
                      January Month
                    </Link>
                  </p>
                  <span className="fs-12 d-flex align-items-center">
                    <i className="ti ti-clock me-1" />6 min ago
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="card mb-3">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="d-flex me-2">
                  <Link
                    to={all_routes.profile}
                    className="avatar avatar-lg avatar-rounded"
                  >
                    <ImageWithBasePath
                      src="assets/img/profiles/avatar-15.jpg"
                      alt="Lesley Grauer"
                    />
                  </Link>
                </div>
                <div className="flex-fill ml-3">
                  <p className=" mb-0">
                    <Link to={all_routes.profile} className="fs-14 fw-semibold">
                      Lesley Grauer
                    </Link>{" "}
                    <span>has updated invoice</span>{" "}
                    <Link to={all_routes.profile} className="fs-14 fw-semibold">
                      #987654
                    </Link>
                  </p>
                  <span className="fs-12 d-flex align-items-center">
                    <i className="ti ti-clock me-1" />
                    12 min ago
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="card mb-3">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="d-flex me-2">
                  <Link
                    to={all_routes.profile}
                    className="avatar avatar-lg bg-success avatar-rounded"
                  >
                    <span className="avatar-title text-white">CE</span>
                  </Link>
                </div>
                <div className="flex-fill ml-3">
                  <p className=" mb-0">
                    <Link to={all_routes.profile} className="fs-14 fw-semibold">
                      Carl Evans
                    </Link>{" "}
                    <span>adjust the stock</span>{" "}
                    <Link to={all_routes.profile} className="fs-14 fw-semibold">
                      Apple Series 5 Watch
                    </Link>
                  </p>
                  <span className="fs-12 d-flex align-items-center">
                    <i className="ti ti-clock me-1" />2 days ago
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="card mb-0">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="d-flex me-2">
                  <Link
                    to={all_routes.profile}
                    className="avatar avatar-lg bg-primary avatar-rounded"
                  >
                    <span className="avatar-title text-white">MR</span>
                  </Link>
                </div>
                <div className="flex-fill ml-3">
                  <p className=" mb-0">
                    <Link to={all_routes.profile} className="fs-14 fw-semibold">
                      Minerva Rameriz
                    </Link>{" "}
                    <span>accepted Quotation</span>
                    <Link to={all_routes.profile} className="fs-14 fw-semibold">
                      {" "}
                      #QUO0001
                    </Link>
                  </p>
                  <span className="fs-12 d-flex align-items-center">
                    <i className="ti ti-clock me-1" />1 month ago
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End Content */}
        {/* Start Footer*/}
        <div className="footer d-sm-flex align-items-center justify-content-between bg-white py-2 px-4 border-top">
          <p className="text-dark mb-0">
            © 2025{" "}
            <Link to="#" className="link-primary">
              Kanakku
            </Link>
            , All Rights Reserved
          </p>
          <p className="text-dark">Version : 1.3.8</p>
        </div>
        {/* End Footer*/}
      </div>
      {/* ========================
			End Page Content
		========================= */}
    </>
  );
};

export default Notification;
