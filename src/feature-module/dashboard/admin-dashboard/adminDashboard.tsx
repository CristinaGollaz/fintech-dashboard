import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import ReactApexChart from "react-apexcharts";
import { DatePicker } from "antd";
import PredefinedDatePicker from "../../../core/common/datePicker";
import { all_routes } from "../../router/all_routes";

const AdminDashboard = () => {
  const [revenueChart] = useState<any>({
    chart: {
      height: 360,
      type: "bar",
      stacked: true,
      toolbar: {
        show: false,
      },
    },
    series: [
      {
        name: "Outstanding",
        data: [0, 10, 30, 50, 25, 38, 40],
      },
      {
        name: "Received ",
        data: [30, 30, 80, 70, 80, 80, 80],
      },
    ],
    responsive: [
      {
        breakpoint: 480,
        options: {},
      },
    ],
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 5,
        borderRadiusWhenStacked: "all",
        endingShape: "rounded",
      },
    },
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    label: {
      show: false,
    },
    colors: ["#7539FF", "#F8F5FF"],
    grid: {
      borderColor: "#E2E4E6",
      strokeDashArray: 5,
      padding: {
        right: -10,
        left: -10,
      },
    },
    xaxis: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    },
    yaxis: {
      min: 0,
      max: 100,
      labels: { show: false },
    },
    fill: {
      opacity: 1,
    },
  });
  const [invoiceIncome] = useState<any>({
    chart: {
      height: 60,
      type: "area",
      background: "#ffffff",
      toolbar: {
        show: false,
      },
    },
    series: [
      {
        name: "Income",
        data: [30, 35, 45, 40, 55, 45, 56, 53, 68, 63, 70, 80],
      },
    ],
    colors: ["#27AE60"],
    fill: {
      type: "solid",
      opacity: 0, // Ensure solid fill
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
    },
    grid: {
      show: false, // Set false to hide all grid lines
      padding: { left: -10, right: -10, top: -30, bottom: -28 },
    },
    yaxis: {
      min: 0,
      max: 80,
      labels: { show: false }, // Hides Y-axis values
    },
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "June",
        "July",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      labels: { show: false },
    },
  });
  const [totalSales] = useState<any>({
    series: [35, 40, 25], // Percentages for each section
    chart: {
      type: "donut",
      height: 300,
    },
    labels: ["Dell XPS 13", "Nike T-shirt", "Apple iPhone 15"], // Labels for the data
    colors: ["#F38BBB", "#5297FE", "#7DCEA0"], // Colors from the image
    plotOptions: {
      pie: {
        startAngle: -110, // Start from the top
        endAngle: 110, // End at the bottom
        donut: {
          size: "60%",
          labels: {
            show: false,
            total: {
              show: true,
              label: "Leads",
              formatter: function () {
                return "589";
              },
            },
          },
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false,
    },
    label: {
      show: false,
    },
  });

  return (
    <>
      <div className="page-wrapper">
        <div className="content">
          {/* Start Breadcrumb */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Dashboard</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
              <div
                id="reportrange"
                className="reportrange-picker d-flex align-items-center"
              >
                <i className="isax isax-calendar text-gray-5 fs-14 me-1" />
                <PredefinedDatePicker/>
              </div>
              <div className="dropdown me-1">
                <Link
                  className="btn btn-primary d-flex align-items-center justify-content-center dropdown-toggle"
                  data-bs-toggle="dropdown"
                  to="#;"
                  role="button"
                >
                  Create New
                </Link>
                <ul className="dropdown-menu dropdown-menu-start">
                  <li>
                    <Link
                      to={all_routes.addInvoice}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-document-text-1 me-2" />
                      Invoice
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={all_routes.expenses}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-money-send me-2" />
                      Expense
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={all_routes.addCreditNotes}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-money-add me-2" />
                      Credit Notes
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={all_routes.addDebitNotes}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-money-recive me-2" />
                      Debit Notes
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={all_routes.purchaseOrders}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-document me-2" />
                      Purchase Order
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={all_routes.addquotations}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-document-download me-2" />
                      Quotation
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={all_routes.addDeliveryChallans}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-document-forward me-2" />
                      Delivery Challan
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="dropdown">
                <Link
                  to="#;"
                  className="btn btn-outline-white d-inline-flex align-items-center"
                  data-bs-toggle="dropdown"
                >
                  <i className="isax isax-export-1 me-1" />
                  Export
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="#;">
                      Download as PDF
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="#;">
                      Download as Excel
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* End Breadcrumb */}

          {/* Start row */}
          <div className="bg-primary rounded welcome-wrap position-relative mb-4">
            <div className="row">
              <div className="col-lg-8 col-md-9 col-sm-7">
                <div>
                  <h5 className="text-white mb-1">
                    Good Morning, Jafna Cremson
                  </h5>
                  <p className="text-white mb-3">
                    You have 15+ invoices saved to draft that has to send to
                    customers
                  </p>
                  <div className="d-flex align-items-center flex-wrap gap-3">
                    <p className="d-flex align-items-center fs-13 text-white mb-0">
                      <i className="isax isax-calendar5 me-1" />
                      Friday, 24 Mar 2025
                    </p>
                    <p className="d-flex align-items-center fs-13 text-white mb-0">
                      <i className="isax isax-clock5 me-1" />
                      11:24 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="position-absolute end-0 top-50 translate-middle-y p-2 d-none d-sm-block">
              <ImageWithBasePath
                src="assets/img/icons/dashboard.svg"
                alt="img"
              />
            </div>
          </div>
          {/* End row */}
          {/* Start row */}
          <div className="row">
            <div className="col-md-4 d-flex">
              <div className="card flex-fill">
                <div className="card-body">
                  <div className="mb-3">
                    <h6 className="d-flex align-items-center mb-1">
                      <i className="isax isax-category5 text-default me-2" />
                      Overview
                    </h6>
                  </div>
                  <div className="row g-4">
                    <div className="col-xl-6">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-44 avatar-rounded bg-primary-subtle text-primary flex-shrink-0 me-2">
                          <i className="isax isax-document-text-1 fs-20" />
                        </span>
                        <div>
                          <p className="mb-1 text-truncate">Invoices</p>
                          <h6 className="fs-16 fw-semibold mb-0 text-truncate">
                            1,041
                          </h6>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div className="d-flex align-items-center me-2">
                        <span className="avatar avatar-44 avatar-rounded bg-success-subtle text-success-emphasis flex-shrink-0 me-2">
                          <i className="isax isax-profile-2user fs-20" />
                        </span>
                        <div>
                          <p className="mb-1 text-truncate">Customers</p>
                          <h6 className="fs-16 fw-semibold mb-0 text-truncate">
                            3,462
                          </h6>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-44 avatar-rounded bg-warning-subtle text-warning-emphasis flex-shrink-0 me-2">
                          <i className="isax isax-dcube fs-20" />
                        </span>
                        <div>
                          <p className="mb-1 text-truncate">Amount Due</p>
                          <h6 className="fs-16 fw-semibold mb-0 text-truncate">
                            $1,642
                          </h6>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div className="d-flex align-items-center me-2">
                        <span className="avatar avatar-44 avatar-rounded bg-info-subtle text-info-emphasis flex-shrink-0 me-2">
                          <i className="isax isax-document-text fs-20" />
                        </span>
                        <div>
                          <p className="mb-1 text-truncate">Quotations</p>
                          <h6 className="fs-16 fw-semibold mb-0 text-truncate">
                            2,150
                          </h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
            <div className="col-md-4 d-flex">
              <div className="card flex-fill">
                <div className="card-body">
                  <div className="mb-3">
                    <h6 className="d-flex align-items-center mb-1">
                      <i className="isax isax-chart-215 text-default me-2" />
                      Sales Analytics
                    </h6>
                  </div>
                  <div className="row g-4">
                    <div className="col-xl-6">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-44 avatar-rounded bg-primary-subtle text-primary flex-shrink-0 me-2">
                          <i className="isax isax-document-forward fs-20" />
                        </span>
                        <div>
                          <p className="mb-1 text-truncate">Total Sales</p>
                          <h6 className="fs-16 fw-semibold mb-0">$40,569</h6>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div className="d-flex align-items-center me-2">
                        <span className="avatar avatar-44 avatar-rounded bg-success-subtle text-success-emphasis flex-shrink-0 me-2">
                          <i className="isax isax-programming-arrow fs-20" />
                        </span>
                        <div>
                          <p className="mb-1 text-truncate">Purchase</p>
                          <h6 className="fs-16 fw-semibold mb-0 text-truncate">
                            $1,54,220
                          </h6>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-44 avatar-rounded bg-warning-subtle text-warning-emphasis flex-shrink-0 me-2">
                          <i className="isax isax-dollar-circle fs-20" />
                        </span>
                        <div>
                          <p className="mb-1 mb-0">Expenses</p>
                          <h6 className="fs-16 fw-semibold text-truncate">
                            $10,041
                          </h6>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div className="d-flex align-items-center me-2">
                        <span className="avatar avatar-44 avatar-rounded bg-info-subtle text-info-emphasis flex-shrink-0 me-2">
                          <i className="isax isax-flag fs-20" />
                        </span>
                        <div>
                          <p className="mb-1 text-truncate">Credits</p>
                          <h6 className="fs-16 fw-semibold mb-0 text-truncate">
                            $12,150
                          </h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
            <div className="col-md-4 d-flex">
              <div className="card flex-fill">
                <div className="card-body">
                  <div className="mb-3">
                    <h6 className="d-flex align-items-center mb-1">
                      <i className="isax isax-chart-success5 text-default me-2" />
                      Invoice Statistics
                    </h6>
                  </div>
                  <div className="row g-4">
                    <div className="col-xl-6">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-44 avatar-rounded bg-primary-subtle text-primary flex-shrink-0 me-2">
                          <i className="isax isax-document fs-20" />
                        </span>
                        <div>
                          <p className="mb-1 text-truncate">Invoiced</p>
                          <h6 className="fs-16 fw-semibold mb-0">$21,132</h6>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div className="d-flex align-items-center me-2">
                        <span className="avatar avatar-44 avatar-rounded bg-success-subtle text-success-emphasis flex-shrink-0 me-2">
                          <i className="isax isax-document-forward fs-20" />
                        </span>
                        <div>
                          <p className="mb-1 text-truncate">Received</p>
                          <h6 className="fs-16 fw-semibold mb-0 text-truncate">
                            $10,763
                          </h6>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-44 avatar-rounded bg-warning-subtle text-warning-emphasis flex-shrink-0 me-2">
                          <i className="isax isax-document-previous fs-20" />
                        </span>
                        <div>
                          <p className="mb-1 text-truncate">Outstanding</p>
                          <h6 className="fs-16 fw-semibold mb-0 text-truncate">
                            $8041
                          </h6>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-6">
                      <div className="d-flex align-items-center me-2">
                        <span className="avatar avatar-44 avatar-rounded bg-info-subtle text-info-emphasis flex-shrink-0 me-2">
                          <i className="isax isax-dislike fs-20" />
                        </span>
                        <div>
                          <p className="mb-1 text-truncate">Overdue</p>
                          <h6 className="fs-16 fw-semibold text-truncate mb-0">
                            $41,811.2
                          </h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
          </div>
          {/* End row */}
          {/* Start row */}
          <div className="row">
            <div className="col-md-6 col-xl-4 d-flex flex-column">
              <div className="card overflow-hidden z-1 flex-fill">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between border-bottom mb-2 pb-2">
                    <div>
                      <p className="mb-1">Total Products</p>
                      <div className="d-flex align-items-center">
                        <h6 className="fs-16 fw-semibold me-2">897</h6>
                        <span className="badge badge-sm badge-soft-success">
                          +45
                          <i className="isax isax-arrow-up-15 ms-1" />
                        </span>
                      </div>
                    </div>
                    <span className="avatar avatar-lg bg-light text-dark avatar-rounded">
                      <i className="isax isax-document-text fs-16" />
                    </span>
                  </div>
                  <Link
                    to={all_routes.inventory}
                    className="fw-medium text-decoration-underline"
                  >
                    View Inventory
                  </Link>
                </div>{" "}
                {/* end card body */}
                <div className="position-absolute end-0 bottom-0 z-n1">
                  <ImageWithBasePath
                    src="assets/img/bg/card-bg-01.svg"
                    alt="img"
                  />
                </div>
              </div>{" "}
              {/* end card */}
              <div className="card overflow-hidden z-1 flex-fill">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between border-bottom mb-2 pb-2">
                    <div>
                      <p className="mb-1">Total Sales</p>
                      <div className="d-flex align-items-center">
                        <h6 className="fs-16 fw-semibold me-2">645</h6>
                        <span className="badge badge-sm badge-soft-success">
                          +45
                          <i className="isax isax-arrow-up-15 ms-1" />
                        </span>
                      </div>
                    </div>
                    <span className="avatar avatar-lg bg-light text-dark avatar-rounded">
                      <i className="isax isax-document-text fs-16" />
                    </span>
                  </div>
                  <Link
                    to={all_routes.invoice}
                    className="fw-medium text-decoration-underline"
                  >
                    View Invoices
                  </Link>
                </div>{" "}
                {/* end card body */}
                <div className="position-absolute end-0 bottom-0 z-n1">
                  <ImageWithBasePath
                    src="assets/img/bg/card-bg-02.svg"
                    alt="img"
                  />
                </div>
              </div>{" "}
              {/* end card */}
              <div className="card overflow-hidden z-1 flex-fill">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between border-bottom mb-2 pb-2">
                    <div>
                      <p className="mb-1">Total Quotations</p>
                      <div className="d-flex align-items-center">
                        <h6 className="fs-16 fw-semibold me-2">128</h6>
                        <span className="badge badge-sm badge-soft-success">
                          +45
                          <i className="isax isax-arrow-up-15 ms-1" />
                        </span>
                      </div>
                    </div>
                    <span className="avatar avatar-lg bg-light text-dark avatar-rounded">
                      <i className="isax isax-document-text fs-16" />
                    </span>
                  </div>
                  <Link
                    to={all_routes.quotations}
                    className="fw-medium text-decoration-underline"
                  >
                    View All
                  </Link>
                </div>{" "}
                {/* end card body */}
                <div className="position-absolute end-0 bottom-0 z-n1">
                  <ImageWithBasePath
                    src="assets/img/bg/card-bg-03.svg"
                    alt="img"
                  />
                </div>
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
            <div className="col-md-6 col-xl-4 d-flex">
              <div className="card flex-fill">
                <div className="card-body pb-0">
                  <div className="mb-3">
                    <h6 className="mb-1">Revenue</h6>
                  </div>
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                    <div>
                      <p className="mb-1">Total Revenue</p>
                      <div className="d-flex align-items-center">
                        <h6 className="fs-16 fw-semibold me-2">897</h6>
                        <span className="badge badge-sm badge-soft-success">
                          +45
                          <i className="isax isax-arrow-up-15 ms-1" />
                        </span>
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <p className="fs-13 text-dark d-flex align-items-center mb-0">
                        <i className="fa-solid fa-circle text-primary-transparent fs-12 me-1" />
                        Received{" "}
                      </p>
                      <p className="fs-13 text-dark d-flex align-items-center mb-0">
                        <i className="fa-solid fa-circle text-primary fs-12 me-1" />
                        Outstanding
                      </p>
                    </div>
                  </div>
                  <div id="revenue_chart">
                    <ReactApexChart
                      id="revenue-chart"
                      options={revenueChart}
                      series={revenueChart.series}
                      type="bar"
                      height={360}
                    />
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
            <div className="col-xl-4 d-flex">
              <div className="card flex-fill">
                <div className="card-body">
                  <div className="mb-3">
                    <h6 className="mb-1">Customers</h6>
                  </div>
                  <div className="table-responsive">
                    <table className="table table-nowrap table-borderless custom-table">
                      <tbody>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-lg rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-06.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-1">
                                  <Link to={all_routes.customerDetails}>
                                    Emily Clark
                                  </Link>
                                </h6>
                                <p className="fs-13">No of Invoices : 45</p>
                              </div>
                            </div>
                          </td>
                          <td>
                            <p className="mb-1">Outstanding </p>
                            <h6 className="fs-14 fw-semibold">$3589</h6>
                          </td>
                          <td>
                            <div className="d-flex align-items-center justify-content-end gap-2">
                              <Link
                                to={all_routes.addInvoice}
                                className="btn btn-icon btn-sm btn-light"
                                data-bs-toggle="tooltip"
                                data-bs-title="New Invoice"
                              >
                                <i className="isax isax-add-circle" />
                              </Link>
                              <div
                                data-bs-toggle="tooltip"
                                data-bs-title="Add Ledger"
                              >
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-light"
                                  data-bs-toggle="modal"
                                  data-bs-target="#add_ledger"
                                >
                                  <i className="isax isax-document-text-1" />
                                </Link>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-lg rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-01.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-1">
                                  <Link to={all_routes.customerDetails}>
                                    John Smith
                                  </Link>
                                </h6>
                                <p className="fs-13">No of Invoices : 16</p>
                              </div>
                            </div>
                          </td>
                          <td>
                            <p className="mb-1">Outstanding </p>
                            <h6 className="fs-14 fw-semibold">$5426</h6>
                          </td>
                          <td>
                            <div className="d-flex align-items-center justify-content-end gap-2">
                              <Link
                                to={all_routes.addInvoice}
                                className="btn btn-icon btn-sm btn-light"
                                data-bs-toggle="tooltip"
                                data-bs-title="New Invoice"
                              >
                                <i className="isax isax-add-circle" />
                              </Link>
                              <div
                                data-bs-toggle="tooltip"
                                data-bs-title="Add Ledger"
                              >
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-light"
                                  data-bs-toggle="modal"
                                  data-bs-target="#add_ledger"
                                >
                                  <i className="isax isax-document-text-1" />
                                </Link>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-lg rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-38.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-1">
                                  <Link to={all_routes.customerDetails}>
                                    Olivia Harris
                                  </Link>
                                </h6>
                                <p className="fs-13">No of Invoices : 23</p>
                              </div>
                            </div>
                          </td>
                          <td>
                            <p className="mb-1">Outstanding </p>
                            <h6 className="fs-14 fw-semibold">$1493</h6>
                          </td>
                          <td>
                            <div className="d-flex align-items-center justify-content-end gap-2">
                              <Link
                                to={all_routes.addInvoice}
                                className="btn btn-icon btn-sm btn-light"
                                data-bs-toggle="tooltip"
                                data-bs-title="New Invoice"
                              >
                                <i className="isax isax-add-circle" />
                              </Link>
                              <div
                                data-bs-toggle="tooltip"
                                data-bs-title="Add Ledger"
                              >
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-light"
                                  data-bs-toggle="modal"
                                  data-bs-target="#add_ledger"
                                >
                                  <i className="isax isax-document-text-1" />
                                </Link>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-lg rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-12.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-1">
                                  <Link to={all_routes.customerDetails}>
                                    William Parker
                                  </Link>
                                </h6>
                                <p className="fs-13">No of Invoices : 58</p>
                              </div>
                            </div>
                          </td>
                          <td>
                            <p className="mb-1">Outstanding </p>
                            <h6 className="fs-14 fw-semibold">$7854</h6>
                          </td>
                          <td>
                            <div className="d-flex align-items-center justify-content-end gap-2">
                              <Link
                                to={all_routes.addInvoice}
                                className="btn btn-icon btn-sm btn-light"
                                data-bs-toggle="tooltip"
                                data-bs-title="New Invoice"
                              >
                                <i className="isax isax-add-circle" />
                              </Link>
                              <div
                                data-bs-toggle="tooltip"
                                data-bs-title="Add Ledger"
                              >
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-light"
                                  data-bs-toggle="modal"
                                  data-bs-target="#add_ledger"
                                >
                                  <i className="isax isax-document-text-1" />
                                </Link>
                              </div>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-lg rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-02.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-1">
                                  <Link to={all_routes.customerDetails}>
                                    Charlotte Brown
                                  </Link>
                                </h6>
                                <p className="fs-13">No of Invoices : 09</p>
                              </div>
                            </div>
                          </td>
                          <td>
                            <p className="mb-1">Outstanding </p>
                            <h6 className="fs-14 fw-semibold">$4989</h6>
                          </td>
                          <td>
                            <div className="d-flex align-items-center justify-content-end gap-2">
                              <Link
                                to={all_routes.addInvoice}
                                className="btn btn-icon btn-sm btn-light"
                                data-bs-toggle="tooltip"
                                data-bs-title="New Invoice"
                              >
                                <i className="isax isax-add-circle" />
                              </Link>
                              <div
                                data-bs-toggle="tooltip"
                                data-bs-title="Add Ledger"
                              >
                                <Link
                                  to="#"
                                  className="btn btn-icon btn-sm btn-light"
                                  data-bs-toggle="modal"
                                  data-bs-target="#add_ledger"
                                >
                                  <i className="isax isax-document-text-1" />
                                </Link>
                              </div>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <Link
                    to={all_routes.customers}
                    className="btn btn-light btn-lg w-100 text-decoration-underline mt-3"
                  >
                    All Customers
                  </Link>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
          </div>
          {/* End row */}
          {/* Start row */}
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap mb-3">
                    <h6 className="mb-1">Invoices</h6>
                    <Link to={all_routes.invoice} className="btn btn-primary mb-1">
                      View all Invoices
                    </Link>
                  </div>
                  <div className="table-responsive no-filter no-pagination">
                    <table className="table table-nowrap border datatable">
                      <thead>
                        <tr>
                          <th className="position-relative overflow-hidden">
                            ID
                          </th>
                          <th className="position-relative overflow-hidden">
                            Customer
                          </th>
                          <th className="position-relative overflow-hidden">
                            Created On
                          </th>
                          <th className="position-relative overflow-hidden">
                            Amount
                          </th>
                          <th className="position-relative overflow-hidden">
                            Paid
                          </th>
                          <th className="position-relative overflow-hidden">
                            Payment Mode
                          </th>
                          <th className="position-relative overflow-hidden">
                            Due Date
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00025
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-22.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to={all_routes.customerDetails}>
                                    Emily Clark
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>22 Feb 2025</td>
                          <td className="text-dark">$10,000</td>
                          <td>$5,000</td>
                          <td className="text-dark">Cash</td>
                          <td>04 Mar 2025</td>
                        </tr>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00024
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-07.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to={all_routes.customerDetails}>
                                    John Carter
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>07 Feb 2025</td>
                          <td className="text-dark">$25,750</td>
                          <td>$5,000</td>
                          <td className="text-dark">Check</td>
                          <td>20 Feb 2025</td>
                        </tr>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00023
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-16.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to={all_routes.customerDetails}>
                                    Sophia White
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>09 Dec 2024</td>
                          <td className="text-dark">$1,20,500</td>
                          <td>$60,000</td>
                          <td className="text-dark">Check</td>
                          <td>12 Nov 2024</td>
                        </tr>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00022
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-08.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to={all_routes.customerDetails}>
                                    Michael Johnson
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>30 Nov 2024</td>
                          <td className="text-dark">$7,50,300</td>
                          <td>$60,000</td>
                          <td className="text-dark">Check</td>
                          <td>25 Oct 2024</td>
                        </tr>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00016
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-15.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to={all_routes.customerDetails}>
                                    Daniel Martinez
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>12 Oct 2024</td>
                          <td className="text-dark">$9,99,999</td>
                          <td>$4,00,000</td>
                          <td className="text-dark">Cash</td>
                          <td>18 Oct 2024</td>
                        </tr>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00015
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-27.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to={all_routes.customerDetails}>
                                    Charlotte Brown
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>05 Oct 2024</td>
                          <td className="text-dark">$87,650</td>
                          <td>$40,000</td>
                          <td className="text-dark">Check</td>
                          <td>22 Sep 2024</td>
                        </tr>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00014
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-14.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to={all_routes.customerDetails}>
                                    William Parker
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>09 Sep 2024</td>
                          <td className="text-dark">$69,420</td>
                          <td>$30,000</td>
                          <td className="text-dark">Cash</td>
                          <td>15 Sep 2024</td>
                        </tr>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00013
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to={all_routes.customerDetails}
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-25.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to={all_routes.customerDetails}>
                                    Mia Thompson
                                  </Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>02 Sep 2024</td>
                          <td className="text-dark">$33,210</td>
                          <td>$15,000</td>
                          <td className="text-dark">Check</td>
                          <td>20 Aug 2024</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
          </div>
          {/* End row */}
          {/* Start row */}
          <div className="row">
            <div className="col-lg-12 col-xl-4 d-flex">
              <div className="card flex-fill">
                <div className="card-body pb-1">
                  <div className="mb-3">
                    <h6 className="mb-1">Recent Transactions</h6>
                  </div>
                  <h6 className="fs-14 fw-semibold mb-3">Today</h6>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to="#"
                        className="avatar avatar-md flex-shrink-0 me-2"
                      >
                        <ImageWithBasePath
                          src="assets/img/icons/transaction-01.svg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </Link>
                      <div>
                        <h6 className="fs-14 fw-semibold mb-1">
                          <Link to="#">Andrew James</Link>
                        </h6>
                        <p className="fs-13">
                          <Link
                            to={all_routes.invoiceDetails}
                            className="link-default"
                          >
                            #INV45478
                          </Link>
                        </p>
                      </div>
                    </div>
                    <div className="text-end">
                      <span className="badge badge-lg badge-soft-success">
                        + $989.15
                      </span>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to="#"
                        className="avatar avatar-md flex-shrink-0 me-2"
                      >
                        <ImageWithBasePath
                          src="assets/img/icons/transaction-02.svg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </Link>
                      <div>
                        <h6 className="fs-14 fw-semibold mb-1">
                          <Link to="#">John Carter</Link>
                        </h6>
                        <p className="fs-13">
                          <Link
                            to={all_routes.invoiceDetails}
                            className="link-default"
                          >
                            #INV45477
                          </Link>
                        </p>
                      </div>
                    </div>
                    <div className="text-end">
                      <span className="badge badge-lg badge-soft-danger">
                        - $300.12
                      </span>
                    </div>
                  </div>
                  <hr />
                  <h6 className="fs-14 fw-semibold mb-3">Yesterday</h6>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to="#"
                        className="avatar avatar-md flex-shrink-0 me-2"
                      >
                        <ImageWithBasePath
                          src="assets/img/icons/transaction-02.svg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </Link>
                      <div>
                        <h6 className="fs-14 fw-semibold mb-1">
                          <Link to="#">Sophia White</Link>
                        </h6>
                        <p className="fs-13">
                          <Link
                            to={all_routes.invoiceDetails}
                            className="link-default"
                          >
                            #INV45476
                          </Link>
                        </p>
                      </div>
                    </div>
                    <div className="text-end">
                      <span className="badge badge-lg badge-soft-success">
                        {" "}
                        + $669
                      </span>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to="#"
                        className="avatar avatar-md flex-shrink-0 me-2"
                      >
                        <ImageWithBasePath
                          src="assets/img/icons/transaction-02.svg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </Link>
                      <div>
                        <h6 className="fs-14 fw-semibold mb-1">
                          <Link to="#">Daniel Martinez</Link>
                        </h6>
                        <p className="fs-13">
                          <Link
                            to={all_routes.invoiceDetails}
                            className="link-default"
                          >
                            #INV45475
                          </Link>
                        </p>
                      </div>
                    </div>
                    <div className="text-end">
                      <span className="badge badge-lg badge-soft-success">
                        {" "}
                        + $474.22
                      </span>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to="#"
                        className="avatar avatar-md flex-shrink-0 me-2"
                      >
                        <ImageWithBasePath
                          src="assets/img/icons/transaction-01.svg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </Link>
                      <div>
                        <h6 className="fs-14 fw-semibold mb-1">
                          <Link to="#">Amelia Robinson</Link>
                        </h6>
                        <p className="fs-13">
                          <Link
                            to={all_routes.invoiceDetails}
                            className="link-default"
                          >
                            #INV45474
                          </Link>
                        </p>
                      </div>
                    </div>
                    <div className="text-end">
                      <span className="badge badge-lg badge-soft-success">
                        {" "}
                        + $339.79
                      </span>
                    </div>
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
            <div className="col-md-6 col-xl-4 d-flex">
              <div className="card flex-fill">
                <div className="card-body">
                  <div className="mb-3">
                    <h6 className="mb-1">Quotations</h6>
                  </div>
                  <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.customerDetails}
                        className="avatar avatar-lg flex-shrink-0 me-2"
                      >
                        <ImageWithBasePath
                          src="assets/img/users/user-02.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </Link>
                      <div>
                        <h6 className="fs-14 fw-semibold mb-1">
                          <Link to={all_routes.customerDetails}>Emily Clark</Link>
                        </h6>
                        <p className="fs-13">QU0014</p>
                      </div>
                    </div>
                    <div className="text-end">
                      <span className="badge badge-sm badge-soft-success d-inline-flex align-items-center mb-1">
                        Accepted
                        <i className="isax isax-tick-circle ms-1" />
                      </span>
                      <p className="fs-13">25 Mar 2025</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.customerDetails}
                        className="avatar avatar-lg flex-shrink-0 me-2"
                      >
                        <ImageWithBasePath
                          src="assets/img/users/user-07.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </Link>
                      <div>
                        <h6 className="fs-14 fw-semibold mb-1">
                          <Link to={all_routes.customerDetails}>David Anderson</Link>
                        </h6>
                        <p className="fs-13">QU0147</p>
                      </div>
                    </div>
                    <div className="text-end">
                      <span className="badge badge-sm badge-soft-info d-inline-flex align-items-center mb-1">
                        Sent
                        <i className="isax isax-arrow-right-24 ms-1" />
                      </span>
                      <p className="fs-13">12 Feb 2025</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.customerDetails}
                        className="avatar avatar-lg flex-shrink-0 me-2"
                      >
                        <ImageWithBasePath
                          src="assets/img/users/user-16.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </Link>
                      <div>
                        <h6 className="fs-14 fw-semibold mb-1">
                          <Link to={all_routes.customerDetails}>Sophia White</Link>
                        </h6>
                        <p className="fs-13">QU1947</p>
                      </div>
                    </div>
                    <div className="text-end">
                      <span className="badge badge-sm badge-soft-light d-inline-flex align-items-center text-dark mb-1">
                        Expired
                        <i className="isax isax-timer-pause ms-1" />
                      </span>
                      <p className="fs-13">08 Mar 2025</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.customerDetails}
                        className="avatar avatar-lg flex-shrink-0 me-2"
                      >
                        <ImageWithBasePath
                          src="assets/img/users/user-08.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </Link>
                      <div>
                        <h6 className="fs-14 fw-semibold mb-1">
                          <Link to={all_routes.customerDetails}>
                            Michael Johnson
                          </Link>
                        </h6>
                        <p className="fs-13">QU2842</p>
                      </div>
                    </div>
                    <div className="text-end">
                      <span className="badge badge-sm badge-soft-danger d-inline-flex align-items-center mb-1">
                        Declined
                        <i className="isax isax-close-circle ms-1" />
                      </span>
                      <p className="fs-13">31 Jan 2025</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.customerDetails}
                        className="avatar avatar-lg flex-shrink-0 me-2"
                      >
                        <ImageWithBasePath
                          src="assets/img/users/user-22.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </Link>
                      <div>
                        <h6 className="fs-14 fw-semibold mb-1">
                          <Link to={all_routes.customerDetails}>Emily Clark</Link>
                        </h6>
                        <p className="fs-13">QU7868</p>
                      </div>
                    </div>
                    <div className="text-end">
                      <span className="badge badge-sm badge-soft-success d-inline-flex align-items-center mb-1">
                        Accepted
                        <i className="isax isax-tick-circle ms-1" />
                      </span>
                      <p className="fs-13">18 Jan 2025</p>
                    </div>
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
            <div className="col-md-6 col-xl-4 d-flex flex-column">
              <div className="card d-flex">
                <div className="card-body flex-fill">
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <p className="mb-1">Total Income on Invoice</p>
                      <h6 className="fs-16 fw-semibold">$98,545</h6>
                    </div>
                    <div>
                      <h6 className="fs-14 fw-semibold mb-1">
                        30.2{" "}
                        <i className="isax isax-arrow-circle-up4 text-success" />
                      </h6>
                      <p className="fs-13">Vs Last Week</p>
                    </div>
                  </div>
                </div>{" "}
                {/* end card body */}
                <div id="invoice_income">
                  <ReactApexChart
                    id="income-invoice"
                    options={invoiceIncome}
                    series={invoiceIncome.series}
                    type="area"
                    height={60}
                  />
                </div>
              </div>{" "}
              {/* end card */}
              <div className="card d-flex">
                <div className="card-body flex-fill">
                  <h6 className="mb-3">Top Sales Statistics</h6>
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-1 mb-3">
                    <p className="d-flex align-items-center fs-13 text-dark mb-0">
                      <i className="fa-solid fa-circle fs-8 me-1 text-pink" />
                      Dell XPS 13
                    </p>
                    <p className="d-flex align-items-center fs-13 text-dark mb-0">
                      <i className="fa-solid fa-circle fs-8 me-1 text-secondary" />
                      Nike T-shirt
                    </p>
                    <p className="d-flex align-items-center fs-13 text-dark mb-0">
                      <i className="fa-solid fa-circle fs-8 me-1 text-success" />
                      Apple iPhone 15
                    </p>
                  </div>
                  <div id="total_sales">
                    <ReactApexChart
                      id="total-sales"
                      options={totalSales}
                      series={totalSales.series}
                      type="donut"
                      height={300}
                    />
                  </div>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
            {/* end col */}
          </div>
          {/* End row */}
        </div>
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

      {/* Start Add Ledger  */}
      <div id="add_ledger" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add New Ledger</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <form>
              <div className="modal-body pb-1">
                <div className="mb-3">
                  <label className="form-label">Amount</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">Date</label>
                  <div className="input-group position-relative">
                    <DatePicker
                      format={{
                        format: "DD-MM-YYYY",
                        type: "mask",
                      }}
                      className="form-control datetimepicker rounded-end"
                      placeholder="dd/mm/yyyy"
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label">Mode</label>
                  <div className="d-flex align-items-center">
                    <div className="form-check me-3">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="Radio"
                        id="Radio-sm-1"
                      />
                      <label className="form-check-label" htmlFor="Radio-sm-1">
                        Credit
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="Radio"
                        id="Radio-sm-2"
                        defaultChecked
                      />
                      <label className="form-check-label" htmlFor="Radio-sm-2">
                        Debit
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer d-flex align-items-center justify-content-between gap-1">
                <button
                  type="button"
                  className="btn btn-outline-white"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* End Add Ledger */}
    </>
  );
};

export default AdminDashboard;
