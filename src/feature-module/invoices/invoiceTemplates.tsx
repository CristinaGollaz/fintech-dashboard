
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import InvoiceTemplateModal from "./invoiceTemplateModal";
import { all_routes } from "../router/all_routes";

const InvoiceTemplates = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        <div className="content">
          <div className="mb-3">
            <div className="pb-3 border-bottom mb-3">
              <h6 className="mb-0">Invoice Templates</h6>
            </div>
            <form>
              <ul className="nav nav-tabs nav-bordered mb-3">
                <li className="nav-item">
                  <Link
                    id="invoice-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#invoice_tab"
                    type="button"
                    role="tab"
                    aria-controls="invoice_tab"
                    aria-selected="true"
                    to="#"
                    className="nav-link active"
                  >
                    Invoice
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    id="purchases-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#purchases_tab"
                    type="button"
                    role="tab"
                    aria-controls="purchases_tab"
                    aria-selected="true"
                    className="nav-link"
                    to="#"
                  >
                    Purchases
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    id="receipt-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#receipt_tab"
                    type="button"
                    role="tab"
                    aria-controls="receipt_tab"
                    aria-selected="true"
                    className="nav-link"
                    to="#"
                  >
                    Receipt
                  </Link>
                </li>
              </ul>
              <div className="tab-content">
                <div
                  className="tab-pane active"
                  id="invoice_tab"
                  role="tabpanel"
                  aria-labelledby="invoice-tab"
                  tabIndex={0}
                >
                  <div className="row gx-3">
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-31.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_1"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.generalInvoice1}>
                              General Invoice 1
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-32.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_2"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.generalInvoice2}>
                              General Invoice 2
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-33.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_3"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.generalInvoice3}>
                              General Invoice 3
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-34.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_4"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.generalInvoice4}>
                              General Invoice 4
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-35.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_5"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.generalInvoice5}>
                              General Invoice 5
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-36.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_6"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.generalInvoice6}>
                              General Invoice 6
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-37.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_7"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.generalInvoice7}>
                              General Invoice 7
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-38.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_8"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.generalInvoice8}>
                              General Invoice 8
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-39.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_9"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.generalInvoice9}>
                              General Invoice 9
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-40.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_10"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.generalInvoice10}>
                              General Invoice 10
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane"
                  id="purchases_tab"
                  role="tabpanel"
                  aria-labelledby="purchases-tab"
                  tabIndex={0}
                >
                  <div className="row gx-3">
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-41.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view11"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.busBookingInvoice}>Bus Booking</Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-42.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_12"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.carBookingInvoice}>Car Booking</Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-43.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_13"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.coffeeShopInvoice}>Coffee Shop</Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-44.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_14"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.domainHostingInvoice}>
                              Domain &amp; Hosting
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-45.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_15"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.ecommerceInvoice}>Ecommerce</Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-46.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_16"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.fitnessCenterInvoice}>Fitness</Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-47.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_17"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.flightBookingInvoice}>
                              Dream Flights
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-48.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_18"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.hotelBookingInvoice}>
                              Hotel Booking
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-49.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_19"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.internetBillingInvoice}>
                              Internet Billing
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-50.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_20"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.invoiceMedical}>Medical</Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-51.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_21"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.moneyExchangeInvoice}>
                              Money Exchange
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-52.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_22"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.movieTicketBookingInvoice}>
                              Movie Ticket
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-53.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_23"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.restaurantsInvoice}>Restaurant</Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-54.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_24"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.studentBillingInvoice}>
                              Student Billing
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-55.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_25"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.trainTicketInvoice}>Train Ticket</Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane"
                  id="receipt_tab"
                  role="tabpanel"
                  aria-labelledby="receipt-tab"
                  tabIndex={0}
                >
                  <div className="row gx-3">
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-56.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_26"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.receiptInvoice1}>
                              Receipt Invoice 1
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-57.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_27"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.receiptInvoice2}>
                              Receipt Invoice 2
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-58.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_28"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.receiptInvoice3}>
                              Receipt Invoice 3
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="card invoice-template">
                        <div className="card-body p-2">
                          <div className="invoice-img">
                            <Link to="#">
                              <ImageWithBasePath
                                className="w-100"
                                src="assets/img/invoice/general-invoice-59.svg"
                                alt="invoice"
                              />
                            </Link>
                            <Link
                              to="#"
                              className="invoice-view-icon"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view_29"
                            >
                              <i className="isax isax-eye" />
                            </Link>
                          </div>
                          <div className="d-flex justify-content-between align-items-center">
                            <Link to={all_routes.receiptInvoice4}>
                              Receipt Invoice 4
                            </Link>
                            <Link
                              to="#"
                              className="invoice-star d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-star" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
        {/* Footer*/}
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
        {/* /Footer*/}
      </div>
      {/* ========================
			End Page Content
		========================= */}

    <InvoiceTemplateModal />
    </>
  );
};

export default InvoiceTemplates;
