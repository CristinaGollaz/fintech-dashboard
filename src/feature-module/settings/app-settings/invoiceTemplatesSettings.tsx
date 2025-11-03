
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import SettingsSidebar from "../settingsSidebar";
import { all_routes } from "../../router/all_routes";
import InvoiceTemplateModal from "../../invoices/invoiceTemplateModal";

const InvoiceTemplatesSettings = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* start row */}
          <div className="row justify-content-center">
            <div className="col-xl-12">
              {/* start row */}
              <div className="row settings-wrapper d-flex">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-0">
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Invoice Templates</h6>
                    </div>
                    <form>
                      <ul className="nav nav-tabs nav-tabs-bottom border-bottom mb-3">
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
                          {/* start row */}
                          <div className="row gx-3">
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-01.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-02.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-03.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-04.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-05.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-06.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-07.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-08.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-09.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-10.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                          </div>
                          {/* end row */}
                        </div>
                        <div
                          className="tab-pane"
                          id="purchases_tab"
                          role="tabpanel"
                          aria-labelledby="purchases-tab"
                          tabIndex={0}
                        >
                          {/* start row */}
                          <div className="row gx-3">
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-11.svg"
                                        alt="invoice"
                                        className="w-100"
                                      />
                                    </Link>
                                    <Link
                                      to="#"
                                      className="invoice-view-icon"
                                      data-bs-toggle="modal"
                                      data-bs-target="#invoice_view_11"
                                    >
                                      <i className="isax isax-eye" />
                                    </Link>
                                  </div>
                                  <div className="d-flex justify-content-between align-items-center">
                                    <Link to={all_routes.busBookingInvoice}>
                                      Bus Booking
                                    </Link>
                                    <Link
                                      to="#"
                                      className="invoice-star d-flex align-items-center justify-content-center"
                                    >
                                      <i className="isax isax-star" />
                                    </Link>
                                  </div>
                                </div>
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-12.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                    <Link to={all_routes.carBookingInvoice}>
                                      Car Booking
                                    </Link>
                                    <Link
                                      to="#"
                                      className="invoice-star d-flex align-items-center justify-content-center"
                                    >
                                      <i className="isax isax-star" />
                                    </Link>
                                  </div>
                                </div>
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-13.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                    <Link to={all_routes.coffeeShopInvoice}>
                                      Coffee Shop
                                    </Link>
                                    <Link
                                      to="#"
                                      className="invoice-star d-flex align-items-center justify-content-center"
                                    >
                                      <i className="isax isax-star" />
                                    </Link>
                                  </div>
                                </div>
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-14.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-15.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                    <Link to={all_routes.ecommerceInvoice}>
                                      Ecommerce
                                    </Link>
                                    <Link
                                      to="#"
                                      className="invoice-star d-flex align-items-center justify-content-center"
                                    >
                                      <i className="isax isax-star" />
                                    </Link>
                                  </div>
                                </div>
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-16.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                    <Link to={all_routes.fitnessCenterInvoice}>
                                      Fitness
                                    </Link>
                                    <Link
                                      to="#"
                                      className="invoice-star d-flex align-items-center justify-content-center"
                                    >
                                      <i className="isax isax-star" />
                                    </Link>
                                  </div>
                                </div>
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-17.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-18.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-19.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-20.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-21.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-22.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-23.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                    <Link to={all_routes.restaurantsInvoice}>
                                      Restaurant
                                    </Link>
                                    <Link
                                      to="#"
                                      className="invoice-star d-flex align-items-center justify-content-center"
                                    >
                                      <i className="isax isax-star" />
                                    </Link>
                                  </div>
                                </div>
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-24.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-25.svg"
                                        alt="invoice"
                                        className="w-100"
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
                                    <Link to={all_routes.trainTicketInvoice}>
                                      Train Ticket
                                    </Link>
                                    <Link
                                      to="#"
                                      className="invoice-star d-flex align-items-center justify-content-center"
                                    >
                                      <i className="isax isax-star" />
                                    </Link>
                                  </div>
                                </div>
                                {/* end card body */}
                              </div>
                              {/* end card */}
                            </div>
                            {/* end col */}
                          </div>
                          {/* end row */}
                        </div>
                        <div
                          className="tab-pane"
                          id="receipt_tab"
                          role="tabpanel"
                          aria-labelledby="receipt-tab"
                          tabIndex={0}
                        >
                          <div className="row gx-3">
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-26.svg"
                                        alt="invoice"
                                        className="w-100"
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
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-27.svg"
                                        alt="invoice"
                                        className="w-100"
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
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-28.svg"
                                        alt="invoice"
                                        className="w-100"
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
                            <div className="col-xl-3 col-md-6">
                              <div className="card invoice-template">
                                <div className="card-body p-2">
                                  <div className="invoice-img">
                                    <Link to="#">
                                      <ImageWithBasePath
                                        src="assets/img/invoice/general-invoice-29.svg"
                                        alt="invoice"
                                        className="w-100"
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
                {/* end col */}
              </div>
              {/* end row */}
            </div>
            {/* end col */}
          </div>
          {/* end row */}
        </div>
        {/* End Content */}
        {/* Start Footer */}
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
        {/* End Footer */}
      </div>
      {/* ========================
			End Page Content
		========================= */}

        <InvoiceTemplateModal />
    </>
  );
};

export default InvoiceTemplatesSettings;
