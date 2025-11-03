import { Link } from "react-router"
import { all_routes } from "../../../router/all_routes"
import ImageWithBasePath from "../../../../core/imageWithBasePath"


const ShipmentDetails = () => {
  return (
   <>
  {/* ========================
			Start Page Content
		========================= */}
  <div className="page-wrapper">
    <div className="content content-two">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <div className="mb-3">
            <h6 className="fs-16 fw-semibold">
              <Link to={all_routes.shipment}>
                <i className="isax isax-arrow-left fs-16 me-2" />
                Shipment
              </Link>
            </h6>
          </div>
          <div className="card">
            <div className="card-body">
              <div className="border-bottom mb-3 pb-3 d-flex align-items-center justify-content-between flex-wrap row-gap-3">
                <div>
                  <h5 className="text-danger mb-2">Out For Delivery</h5>
                  <p className="mb-0">
                    <i className="isax isax-calendar me-1" />
                    <span className="text-dark">Expected Delivery : </span> Fri,
                    12 Jun 2025, 04:12 AM
                  </p>
                </div>
                <div>
                  <p className="mb-1">
                    <span className="text-dark">Order ID : </span> #OR98564
                  </p>
                  <p className="mb-0">
                    <span className="text-dark">Order Placed On : </span> 15 Jan
                    2025, 10:25 AM
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <p className="mb-1">
                    Your package is out for delivery and will arrive today{" "}
                    <span>(Update 10 Mins Ago)</span>
                  </p>
                  <p className="text-dark">
                    Tracking ID :{" "}
                    <span className="text-primary fw-medium">#TR56699887</span>
                  </p>
                </div>
                <div className="text-end">
                  <h6 className="mb-1">Ship to</h6>
                  <p> 25, 2nd street, Prinkle avenue, USA 641202</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <h6 className="mb-3">Shipment Status</h6>
              <div className="shipment-status d-sm-flex align-items-center justify-content-between">
                <div className="status-stage active activate">
                  <span>
                    <i className="isax isax-shopping-cart5 fs-16" />
                  </span>
                  <p className="text-dark">Order Placed</p>
                </div>
                <div className="status-stage active activate">
                  <span>
                    <i className="isax isax-repeate-music5 fs-16" />
                  </span>
                  <p className="text-dark">Processing</p>
                </div>
                <div className="status-stage active activate">
                  <span>
                    <i className="isax isax-send-2 fs-16" />
                  </span>
                  <p className="text-dark">Preparing to ship</p>
                </div>
                <div className="status-stage active">
                  <span>
                    <i className="isax isax-ship5 fs-16" />
                  </span>
                  <p className="text-dark">Shipped</p>
                </div>
                <div className="status-stage">
                  <span>
                    <i className="isax isax-archive-tick5 fs-16" />
                  </span>
                  <p className="text-dark">Delivered</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <h6 className="mb-3">Order Details</h6>
              <div className="card mb-2">
                <div className="card-body p-2">
                  <div className="row gy-3">
                    <div className="col-sm-6">
                      <div className="d-flex align-items-center">
                        <Link
                          to="javascript:void(0);"
                          className="avatar rounded-circle me-2 flex-shrink-0"
                        >
                          <ImageWithBasePath
                            src="assets/img/stocks/stock-01.jpg"
                            className="rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div>
                          <h6 className="fs-14 fw-medium mb-0">
                            <Link to="javascript:void(0);">
                              Energizer AA Batteries
                            </Link>
                          </h6>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-3">
                      <div>
                        <p className="fs-13 mb-1">Quantity</p>
                        <h6 className="fs-14">2</h6>
                      </div>
                    </div>
                    <div className="col-sm-3">
                      <div>
                        <p className="fs-13 mb-1">Price</p>
                        <h6 className="fs-14">$400</h6>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card mb-2">
                <div className="card-body p-2">
                  <div className="row gy-3">
                    <div className="col-sm-6">
                      <div className="d-flex align-items-center">
                        <Link
                          to="javascript:void(0);"
                          className="avatar rounded-circle me-2 flex-shrink-0"
                        >
                          <ImageWithBasePath
                            src="assets/img/stocks/stock-02.jpg"
                            className="rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div>
                          <h6 className="fs-14 fw-medium mb-0">
                            <Link to="javascript:void(0);">
                              Nestlé Chocolate Bar
                            </Link>
                          </h6>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-3">
                      <div>
                        <p className="fs-13 mb-1">Quantity</p>
                        <h6 className="fs-14">2</h6>
                      </div>
                    </div>
                    <div className="col-sm-3">
                      <div>
                        <p className="fs-13 mb-1">Price</p>
                        <h6 className="fs-14">$400</h6>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card mb-0">
                <div className="card-body p-2">
                  <div className="row gy-3">
                    <div className="col-sm-6">
                      <div className="d-flex align-items-center">
                        <Link
                          to="javascript:void(0);"
                          className="avatar rounded-circle me-2 flex-shrink-0"
                        >
                          <ImageWithBasePath
                            src="assets/img/stocks/stock-03.jpg"
                            className="rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div>
                          <h6 className="fs-14 fw-medium mb-0">
                            <Link to="javascript:void(0);">Colgate Toothpaste</Link>
                          </h6>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-3">
                      <div>
                        <p className="fs-13 mb-1">Quantity</p>
                        <h6 className="fs-14">2</h6>
                      </div>
                    </div>
                    <div className="col-sm-3">
                      <div>
                        <p className="fs-13 mb-1">Price</p>
                        <h6 className="fs-14">$400</h6>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-6 d-flex">
              <div className="card flex-fill mb-xl-0">
                <div className="card-body">
                  <h6 className="mb-3">Payment Summary</h6>
                  <div>
                    <div className="mb-3">
                      <h6 className="fs-14 fw-semibold">Total to be Paid</h6>
                      <p>$569</p>
                    </div>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div>
                        <h6 className="fs-14 fw-semibold">Pay In </h6>
                        <p>Cash on Delivery</p>
                      </div>
                      <span className="badge badge-soft-primary">Pending</span>
                    </div>
                    <div>
                      <h6 className="fs-14 fw-semibold mb-1">Bills To</h6>
                      <h6 className="fs-14 fw-semibold mb-1">Jamie Anderson</h6>
                      <p className="mb-1">
                        {" "}
                        25, 2nd street, Prinkle avenue, USA 641202
                      </p>
                      <p className="mb-1">info@example.com</p>
                      <p>+1 32456 46656</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-6 d-flex">
              <div className="card flex-fill mb-0">
                <div className="card-body">
                  <h6 className="mb-3">Tracking Details</h6>
                  <div className="tracking-detail">
                    <ul className="activity-feed tracking-stage p-0">
                      <li className="feed-item timeline-item">
                        <h6 className="fw-semibold fs-14 mb-1">
                          Fri, 12 Jun 2025, 04:12 AM, Las Vegas USA
                        </h6>
                        <p>Out for delivery</p>
                      </li>
                      <li className="feed-item timeline-item">
                        <h6 className="fw-semibold fs-14 mb-1">
                          Thur, 11 Jun 2025, 04:12 AM, Seattle USA
                        </h6>
                        <p>Out for delivery</p>
                      </li>
                      <li className="feed-item timeline-item">
                        <h6 className="fw-semibold fs-14 mb-1">
                          Wed, 10 Jun 2025, 04:12 AM, Seattle USA
                        </h6>
                        <p>Out for delivery</p>
                      </li>
                      <li className="feed-item timeline-item">
                        <h6 className="fw-semibold fs-14 mb-1">
                          Tue 9, Jun 2025, 04:12 AM, Seattle USA
                        </h6>
                        <p>Package Arrived at a Carrier Facility</p>
                      </li>
                      <li className="feed-item timeline-item">
                        <h6 className="fw-semibold fs-14 mb-1">
                          Mon 8, Jun 2025, 04:12 AM, Seattle USA
                        </h6>
                        <p>
                          Package has left seller facility and is in transit to
                          Carrier
                        </p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Start Footer*/}
    <div className="footer d-sm-flex align-items-center justify-content-between bg-white py-2 px-4 border-top">
      <p className="text-dark mb-0">
        © 2025{" "}
        <Link to="javascript:void(0);" className="link-primary">
          Kanakku
        </Link>
        , All Rights Reserved
      </p>
      <p className="text-dark">Version : 1.3.8</p>
    </div>
    {/* Start Footer*/}
  </div>
  {/* ========================
			Start Page Content
		========================= */}
</>

  )
}

export default ShipmentDetails