import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import PredefinedDatePicker from "../../../core/common/datePicker";
import { all_routes } from "../../router/all_routes";
import ReactApexChart from "react-apexcharts";
import Footer from "../../../core/common/footer/footer";

const SuperAdminDashboard = () => {
  const [registerChart] = useState<any>({
    chart: {
      height: 320,
      type: "area",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
    },
    series: [
      {
        name: "Companies Registered",
        data: [40, 30, 80, 25, 60, 25, 40], // you can adjust this data
      },
    ],
    stroke: {
      curve: "straight", // creates those spiky angles like in the image
      width: 1,
      colors: ["#7539FF"],
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "#7539FF",
        type: "vertical",
        shadeIntensity: 1,
        gradientToColors: ["#ffffff"], // fade into white
        inverseColors: false,
        opacityFrom: 0.9,
        opacityTo: 0,
        stops: [0, 100],
      },
    },
    colors: ["#7539FF"],
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      tickPlacement: "between",
      labels: {
        style: {
          colors: "#051321",
          fontSize: "14px",
        },
      },
    },
    yaxis: {
      max: 100,
      labels: {
        offsetX: -15,
        style: {
          colors: "#051321",
          fontSize: "14px",
        },
      },
    },
    grid: {
      borderColor: "#CED2D4",
      strokeDashArray: 5,
      padding: {
        left: -8,
        right: -15,
      },
    },
    tooltip: {
      y: {
        formatter: function (val: any) {
          return val + " companies";
        },
      },
    },
  });
  const [earningsChart] = useState<any>({
    chart: {
      height: 390,
      type: "bar",
      toolbar: {
        show: false,
      },
    },
    series: [
      {
        name: "Income",
        data: [28, 28, 43, 75, 45, 38, 47, 28, 33, 23, 58, 40],
      },
    ],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "50%",
        borderRadius: 10,
        borderRadiusApplication: "end", // this makes only the top of vertical bars rounded
        endingShape: "rounded",
      },
    },
    colors: ["#7539FF"],
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
      labels: {
        style: {
          colors: "#051321",
          fontSize: "14px",
        },
      },
    },
    yaxis: {
      max: 100,
      labels: {
        offsetX: -15,
        style: {
          colors: "#051321",
          fontSize: "14px",
        },
      },
    },
    grid: {
      borderColor: "#CED2D4",
      strokeDashArray: 5,
      padding: {
        left: -8,
        right: -15,
      },
    },
    fill: {
      opacity: 1,
    },
    tooltip: {
      y: {
        formatter: function (val: any) {
          return "" + val + "%";
        },
      },
    },
  });
  const categories = [
    "Enterprise (Monthly) • Sales: $6,100.00",
    "Basic (Yearly) • Sales: $5,100.00",
    "Advanced (Monthly) • Sales: $4,200.00",
    "Enterprise (Yearly) • Sales: $4,100.00",
    "Basic (Monthly) • Sales: $3,100.00",
    "Advanced (Monthly) • Sales: $2,900.00",
  ];

  const [planeChart] = useState<any>({
    series: [
      {
        data: [400, 325, 312, 294, 254, 254],
      },
    ],
    chart: {
      type: "bar",
      height: 300,
      fontFamily: "Inter, sans-serif",
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        barHeight: "100%",
        distributed: true,
        horizontal: true,
      },
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: "14px",
        fontWeight: "500",
        colors: ["#1D1D1D"],
      },
      formatter: function (val: any, opt: any) {
        return categories[opt.dataPointIndex] + ": " + val;
      },
      offsetX: 10,
      dropShadow: {
        enabled: false,
      },
    },
    grid: {
      padding: {
        left: -10,
        right: 0,
        top: 0,
        bottom: -15,
      },
    },
    legend: {
      show: false,
    },
    colors: ["#FFECEC", "#DDF3FF", "#EADDFF", "#E1FFED", "#EADFF0", "#FFF8E7"],
    stroke: {
      width: 0,
      colors: ["#1D1D1D"],
    },
    xaxis: {
      categories, // Also set categories on xaxis
      labels: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      labels: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    tooltip: {
      x: {
        show: false,
      },
      y: {
        title: {
          formatter: function () {
            return ""; // Hide the title
          },
        },
        formatter: function (val: any, opts: any) {
          return categories[opts.dataPointIndex] + ": " + val;
        },
      },
    },
  });
  return (
    <>
      {/* ========================
        Start Page Content
      ========================= */}
      <div className="page-wrapper">
        <div className="content">
          {/* Breadcrumb Start*/}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-4">
            <div>
              <h6>Dashboard</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
              <div
                id="reportrange"
                className="reportrange-picker d-flex align-items-center"
              >
                <i className="isax isax-calendar text-gray-5 fs-14 me-1" />
                <PredefinedDatePicker />
              </div>
            </div>
          </div>
          {/* Breadcrumb End */}
          {/* row start */}
          <div className="row">
            {/* welcome */}
            <div className="col-xl-4">
              <div className="card bg-primary rounded-3 px-3 position-relative z-0">
                <ImageWithBasePath
                  src="assets/img/icons/dashboard-icon-02.svg"
                  alt="img"
                  className="dashboard-bg-2 d-lg-flex d-none"
                />
                <div className="row">
                  <div className="col-lg-12 py-3">
                    <h5 className="text-white d-inline-flex align-items-center mb-2 text-truncate line-clamb-1">
                      <i className="isax isax-sun-1 fs-20 me-1" />
                      Good Morning, John
                    </h5>
                    <p className="fs-16 text-white mb-lg-5 mb-4 text-truncate">
                      14 New Companies Subscribed Today
                    </p>
                    <div className="d-flex align-items-center">
                      <Link
                        to={all_routes.companies}
                        className="btn btn-sm btn-blue fw-medium me-2 px-xl-2 px-lg-3"
                      >
                        View Companies
                      </Link>
                      <Link
                        to={all_routes.packages}
                        className="btn btn-sm btn-outline-blue fw-medium px-xl-2 px-lg-3"
                      >
                        All Packages
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* welcome */}
            {/* widget */}
            <div className="col-xl-8">
              {/* row start */}
              <div className="row">
                <div className="col-md-3 d-flex">
                  <div className="card bg-light shadow-none flex-fill w-100 rounded-3">
                    <div className="card-body p-3">
                      <div className="avatar avatar-xl bg-white rounded-3 mb-3">
                        <ImageWithBasePath
                          src="assets/img/icons/info-icon-01.svg"
                          alt="img"
                          className="rounded-3 img-fluid w-auto h-auto"
                        />
                      </div>
                      <p className="mb-1 text-gray-9 text-truncate">
                        Total Companies
                      </p>
                      <h6 className="mb-1 fs-16 fw-semibold">987</h6>
                      <p className="fs-13 mb-0 text-truncate">
                        <span className="text-success fs-14">
                          <i className="isax isax-send text-success me-1" />
                          14%
                        </span>{" "}
                        last month
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 d-flex">
                  <div className="card bg-light shadow-none flex-fill w-100 rounded-3">
                    <div className="card-body p-3">
                      <div className="avatar avatar-xl bg-white rounded-3 mb-3">
                        <ImageWithBasePath
                          src="assets/img/icons/info-icon-02.svg"
                          alt="img"
                          className="rounded-3 img-fluid w-auto h-auto"
                        />
                      </div>
                      <p className="mb-1 text-gray-9 text-truncate">
                        Active Companies
                      </p>
                      <h6 className="mb-1 fs-16 fw-semibold">154</h6>
                      <p className="fs-13 mb-0 text-truncate">
                        <span className="text-success fs-14">
                          <i className="isax isax-send text-success me-1" />
                          8.36%
                        </span>{" "}
                        last month
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 d-flex">
                  <div className="card bg-light shadow-none flex-fill w-100 rounded-3">
                    <div className="card-body p-3">
                      <div className="avatar avatar-xl bg-white rounded-3 mb-3">
                        <ImageWithBasePath
                          src="assets/img/icons/info-icon-03.svg"
                          alt="img"
                          className="rounded-3 img-fluid w-auto h-auto"
                        />
                      </div>
                      <p className="mb-1 text-gray-9 text-truncate">
                        Inactive Companies
                      </p>
                      <h6 className="mb-1 fs-16 fw-semibold">2</h6>
                      <p className="fs-13 mb-0 text-truncate">
                        <span className="text-success fs-14">
                          <i className="isax isax-send text-success me-1" />
                          12.8%
                        </span>{" "}
                        last month
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 d-flex">
                  <div className="card bg-light shadow-none flex-fill w-100 rounded-3">
                    <div className="card-body p-3">
                      <div className="avatar avatar-xl bg-white rounded-3 mb-3">
                        <ImageWithBasePath
                          src="assets/img/icons/info-icon-04.svg"
                          alt="img"
                          className="rounded-3 img-fluid w-auto h-auto"
                        />
                      </div>
                      <p className="mb-1 text-gray-9 text-truncate">
                        Total Active Plans
                      </p>
                      <h6 className="mb-1 fs-16 fw-semibold">6</h6>
                      <p className="fs-13 mb-0 text-truncate">
                        <span className="text-success fs-14">
                          <i className="isax isax-send text-success me-1" />
                          16%
                        </span>{" "}
                        last month
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* row end */}
            </div>
            {/* widget */}
          </div>
          {/* row end */}
          {/* row start */}
          <div className="row">
            <div className="col-xl-4 d-flex">
              <div className="card rounded-3 shadow-none flex-fill w-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between pb-3 border-bottom mb-3">
                    <h6 className="fs-16 fw-semibold text-truncate">
                      Most Ordered Plan
                    </h6>
                    <div className="dropdown flex-shrink-0">
                      <Link
                        to="#"
                        className="btn btn-light fw-normal d-inline-flex align-items-center border"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        This Month
                        <i className="isax isax-calendar-2 ms-2 text-gray-9" />
                      </Link>
                      <ul className="dropdown-menu">
                        <li>
                          <Link className="dropdown-item" to="#">
                            Today
                          </Link>
                        </li>
                        <li>
                          <Link className="dropdown-item" to="#">
                            This Week
                          </Link>
                        </li>
                        <li>
                          <Link className="dropdown-item" to="#">
                            This Year
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-light rounded-3 p-3">
                    <div className="d-flex align-items-center mb-2 justify-content-between gap-2 flex-wrap flex-md-nowrap">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-lg bg-white rounded-3">
                          <ImageWithBasePath
                            src="assets/img/icons/company-logo-01.svg"
                            alt="img"
                            className="rounded-3 img-fluid w-auto h-auto"
                          />
                        </span>
                        <div className="ms-2">
                          <p className="mb-1">
                            <span className="text-gray-9 fw-medium">
                              Enterprise
                            </span>{" "}
                            (Monthly)
                          </p>
                          <p className="mb-0">Total Order : 201</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-end">
                      <p className="text-gray-9">$549.00</p>
                    </div>
                  </div>
                </div>
                {/* card body end */}
              </div>
              {/* card end */}
            </div>
            <div className="col-xl-4 d-flex">
              <div className="card rounded-3 shadow-none flex-fill w-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between pb-3 border-bottom mb-3">
                    <h6 className="fs-16 fw-semibold text-truncate">
                      Top Company with Plan
                    </h6>
                    <div className="dropdown flex-shrink-0">
                      <Link
                        to="#"
                        className="btn btn-light border fw-normal d-inline-flex align-items-center"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        Today
                        <i className="isax isax-calendar-2 ms-2 text-gray-9" />
                      </Link>
                      <ul className="dropdown-menu">
                        <li>
                          <Link className="dropdown-item" to="#">
                            This Month
                          </Link>
                        </li>
                        <li>
                          <Link className="dropdown-item" to="#">
                            This Week
                          </Link>
                        </li>
                        <li>
                          <Link className="dropdown-item" to="#">
                            This Year
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-light rounded-3 p-3">
                    <div className="d-flex align-items-center mb-2 justify-content-between gap-2 flex-wrap flex-lg-nowrap">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-lg bg-white rounded-3">
                          <ImageWithBasePath
                            src="assets/img/icons/company-logo-02.svg"
                            alt="img"
                            className="rounded-3 img-fluid w-auto h-auto"
                          />
                        </span>
                        <div className="ms-2">
                          <p className="mb-1 fw-medium text-gray-9">
                            Tech Bazaar
                          </p>
                          <p className="mb-0 text-truncate">
                            rebazaar@example.com
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="text-end">
                      <p className="text-gray-9 flex-shrink-0">10 Plans</p>
                    </div>
                  </div>
                </div>
                {/* card body end */}
              </div>
              {/* card end */}
            </div>
            <div className="col-xl-4 d-flex">
              <div className="card rounded-3 shadow-none flex-fill w-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between pb-3 border-bottom mb-3">
                    <h6 className="fs-16 fw-semibold text-truncate">
                      Most Domains
                    </h6>
                    <div className="dropdown flex-shrink-0">
                      <Link
                        to="#"
                        className="btn btn-light border fw-normal d-inline-flex align-items-center"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        This Week
                        <i className="isax isax-calendar-2 ms-2 text-gray-9" />
                      </Link>
                      <ul className="dropdown-menu">
                        <li>
                          <Link className="dropdown-item" to="#">
                            Today
                          </Link>
                        </li>
                        <li>
                          <Link className="dropdown-item" to="#">
                            This Week
                          </Link>
                        </li>
                        <li>
                          <Link className="dropdown-item" to="#">
                            This Year
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-light rounded-3 p-3">
                    <div className="d-flex align-items-center mb-2 justify-content-between gap-2 flex-wrap">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-lg bg-white rounded-3">
                          <ImageWithBasePath
                            src="assets/img/icons/company-logo-03.svg"
                            alt="img"
                            className="rounded-3 img-fluid w-auto h-auto"
                          />
                        </span>
                        <div className="ms-2">
                          <p className="mb-1 fw-medium text-gray-9">
                            Quick Cart
                          </p>
                          <p className="mb-0">qc.example.com</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-end">
                      <p className="text-gray-9">150 Users</p>
                    </div>
                  </div>
                </div>
                {/* card body end */}
              </div>
              {/* card end */}
            </div>
          </div>
          {/* row end */}
          {/* row start */}
          <div className="row">
            <div className="col-xl-6 d-flex">
              <div className="card shadow-none rounded-3 flex-fill w-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                    <h6>Latest Registered Companies</h6>
                    <Link
                      to={all_routes.companies}
                      className="btn btn-sm btn-dark"
                    >
                      View all
                    </Link>
                  </div>
                  {/* Table List */}
                  <div className="table-responsive no-filter no-paginaion">
                    <table className="table table-nowrap datatable">
                      <thead className="thead-light">
                        <tr>
                          <th>Company</th>
                          <th>Plan</th>
                          <th>Due Date</th>
                          <th className="no-sort">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-01.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Trend Hive</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td>04 Mar 2025</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-02.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Quick Cart</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Basic (Yearly)</td>
                          <td>20 Feb 2025</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-03.svg"
                                  className="rounded-0"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Tech Bazaar</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td>12 Nov 2024</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-04.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Harvest Basket</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td>25 Oct 2024</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-05.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Elite Mart</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Enterprise (Monthly)</td>
                          <td>18 Oct 2024</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-06.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Prime Mart</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td>22 Sep 2024</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-07.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Trend Crafters</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Enterprise (Monthly)</td>
                          <td>15 Sep 2024</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  {/* /Table List */}
                </div>
                {/* card body end */}
              </div>
              {/* card end  */}
            </div>
            {/* earnings */}
            <div className="col-xl-6 d-flex">
              <div className="card shadow-none rounded-3 flex-fill w-100">
                <div className="card-body pb-0">
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="fw-semibold fs-16">Earnings</h6>
                    <div className="d-flex align-items-center">
                      <p className="d-inline-flex align-items-center me-4 mb-0">
                        <i className="fa-solid fa-square text-primary fs-12 me-1" />
                        Income
                      </p>
                      <div className="input-icon-end position-relative">
                        <input
                          type="text"
                          className="form-control form-control-sm yearpicker"
                          defaultValue={2024}
                        />
                        <span className="input-icon-addon text-dark">
                          <i className="isax isax-calendar-2" />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div id="earnings-chart" className="chart-set">
                    <ReactApexChart
                      id="earnings-chart"
                      options={earningsChart}
                      series={earningsChart.series}
                      type="bar"
                      height={390}
                    />
                  </div>
                </div>
                {/* card body end */}
              </div>
              {/* card end */}
            </div>
            {/* earnings */}
          </div>
          {/* row end */}
          {/* row start */}
          <div className="row">
            {/* recent plan */}
            <div className="col-lg-7 d-flex">
              <div className="card shadow-none w-100 rounded-3">
                <div className="card-body">
                  <h6 className="mb-3">Recent Plan Expired</h6>
                  {/* Table List */}
                  <div className="table-responsive no-filter no-paginaion">
                    <table className="table table-nowrap datatable">
                      <thead className="thead-light">
                        <tr>
                          <th>Company</th>
                          <th>Plan</th>
                          <th>Expired On</th>
                          <th className="no-sort">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-08.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Fresh Nest</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td>04 Mar 2025</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex" />
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-09.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Gizmo Mart</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Basic (Yearly)</td>
                          <td>20 Feb 2025</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-10.svg"
                                  className="rounded-0"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Dream Space</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td>12 Nov 2024</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-11.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Mega Mart</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td>25 Oct 2024</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-12.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Decor Ease</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Enterprise (Monthly)</td>
                          <td>18 Oct 2024</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-13.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Electro World</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td>22 Sep 2024</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-14.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Urban Home</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Enterprise (Monthly)</td>
                          <td>15 Sep 2024</td>
                          <td className="action-item">
                            <Link
                              to="#"
                              className="rounded-2 w-auto h-auto bg-light fs-14 border-0 p-1 d-inline-flex align-items-center justify-content-around"
                            >
                              <i className="isax isax-eye d-inline-flex align-item-center justify-content-center" />
                            </Link>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  {/* /Table List */}
                </div>
                {/* card body end */}
              </div>
              {/* card end */}
            </div>
            {/* recent plan */}
            <div className="col-lg-5 d-flex">
              <div className="card shadow-none w-100 rounded-3">
                <div className="card-body">
                  <h6 className="mb-3">Recent Domain</h6>
                  {/* Table List */}
                  <div className="table-responsive no-filter no-paginaion">
                    <table className="table table-nowrap datatable">
                      <thead className="thead-light">
                        <tr>
                          <th>Company</th>
                          <th>Plan</th>
                          <th className="no-sort">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-14.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Urban Home</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td className="action-item">
                            <div className="d-flex align-item-center">
                              <Link
                                to="#"
                                className="btn btn-sm btn-soft-danger d-inline-flex align-item-center justify-content-center p-1 fs-14 border-0 me-2"
                              >
                                <i className="isax isax-close-circle" />
                              </Link>
                              <Link
                                to="#"
                                className="btn btn-sm btn-soft-success d-inline-flex align-item-center justify-content-center p-1 fs-14 border-0"
                              >
                                <i className="isax isax-tick-square" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-01.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Trend Hive</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Basic (Yearly)</td>
                          <td className="action-item">
                            <div className="d-flex align-item-center">
                              <Link
                                to="#"
                                className="btn btn-sm btn-soft-danger d-inline-flex align-item-center justify-content-center p-1 fs-14 border-0 me-2"
                              >
                                <i className="isax isax-close-circle" />
                              </Link>
                              <Link
                                to="#"
                                className="btn btn-sm btn-soft-success d-inline-flex align-item-center justify-content-center p-1 fs-14 border-0"
                              >
                                <i className="isax isax-tick-square" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-09.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Gizmo Mart</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td className="action-item">
                            <div className="d-flex align-item-center">
                              <Link
                                to="#"
                                className="btn p-1 rounded-2 bg-danger-subtle fs-14 border-0 me-1 d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-close-circle" />
                              </Link>
                              <Link
                                to="#"
                                className="btn p-1 rounded-2 bg-success-subtle fs-14 border-0 d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-tick-square" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-04.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Harvest Basket</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td className="action-item">
                            <div className="d-flex align-item-center">
                              <Link
                                to="#"
                                className="btn p-1 rounded-2 bg-danger-subtle fs-14 border-0 me-1 d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-close-circle" />
                              </Link>
                              <Link
                                to="#"
                                className="btn p-1 rounded-2 bg-success-subtle fs-14 border-0 d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-tick-square" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-11.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Mega Mart</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Enterprise (Monthly)</td>
                          <td className="action-item">
                            <div className="d-flex align-item-center">
                              <Link
                                to="#"
                                className="btn p-1 rounded-2 bg-danger-subtle fs-14 border-0 me-1 d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-close-circle" />
                              </Link>
                              <Link
                                to="#"
                                className="btn p-1 rounded-2 bg-success-subtle fs-14 border-0 d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-tick-square" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-06.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Prime Mart</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td className="action-item">
                            <div className="d-flex align-item-center">
                              <Link
                                to="#"
                                className="btn p-1 rounded-2 bg-danger-subtle fs-14 border-0 me-1 d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-close-circle" />
                              </Link>
                              <Link
                                to="#"
                                className="btn p-1 rounded-2 bg-success-subtle fs-14 border-0 d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-tick-square" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-07.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Trend Crafters</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Enterprise (Monthly)</td>
                          <td className="action-item">
                            <div className="d-flex align-item-center">
                              <Link
                                to="#"
                                className="btn p-1 rounded-2 bg-danger-subtle fs-14 border-0 me-1 d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-close-circle" />
                              </Link>
                              <Link
                                to="#"
                                className="btn p-1 rounded-2 bg-success-subtle fs-14 border-0 d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-tick-square" />
                              </Link>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  {/* /Table List */}
                </div>
                {/* card body end */}
              </div>
              {/* card end  */}
            </div>
          </div>
          {/* row end */}
          {/* row start */}
          <div className="row">
            <div className="col-lg-6 d-flex">
              <div className="card shadow-none w-100 rounded-3">
                <div className="card-body pb-0">
                  <div className="d-flex align-items-center justify-content-between">
                    <h6>Companies Registered</h6>
                    <div className="dropdown flex-shrink-0">
                      <Link
                        to="#"
                        className="btn btn-light border fw-normal d-inline-flex align-items-center"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        This Week
                        <i className="isax isax-calendar-2 ms-2" />
                      </Link>
                      <ul className="dropdown-menu">
                        <li>
                          <Link className="dropdown-item" to="#">
                            Today
                          </Link>
                        </li>
                        <li>
                          <Link className="dropdown-item" to="#">
                            This Week
                          </Link>
                        </li>
                        <li>
                          <Link className="dropdown-item" to="#">
                            This Year
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div id="register-chart" className="chart-set">
                    <ReactApexChart
                      id="register-chart"
                      options={registerChart}
                      series={registerChart.series}
                      type="area"
                      height={320}
                    />
                  </div>
                </div>
                {/* card body end */}
              </div>
              {/* card end */}
            </div>
            <div className="col-lg-6 d-flex">
              <div className="card shadow-none w-100 rounded-3">
                <div className="card-body">
                  <div className="d-flex align-item-center justify-content-between mb-2">
                    <h6>Top Plans</h6>
                    <Link
                      to={all_routes.subscriptions}
                      className="btn btn-dark btn-sm"
                    >
                      View all
                    </Link>
                  </div>
                  <div id="plane-chart">
                    <ReactApexChart
                      id="plane-chart"
                      options={planeChart}
                      series={planeChart.series}
                      type="bar"
                      height={300}
                    />
                  </div>
                </div>
                {/* card body end */}
              </div>
              {/* card end */}
            </div>
          </div>
          {/* row end */}
          {/* row start */}
          <div className="row">
            <div className="col-lg-12">
              <div className="card shadow-none w-100 rounded-3">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h6>Invoices</h6>
                    <Link
                      to={all_routes.invoice}
                      className="btn btn-sm btn-dark"
                    >
                      View all Invoices
                    </Link>
                  </div>
                  {/* Table List */}
                  <div className="table-responsive no-filter no-paginaion">
                    <table className="table table-nowrap datatable">
                      <thead className="thead-light">
                        <tr>
                          <th className="no-sort">ID</th>
                          <th>Company</th>
                          <th>Plan</th>
                          <th>Created On</th>
                          <th>Expiring On</th>
                          <th>Amount</th>
                          <th>Payment Mode</th>
                          <th className="no-sort">Status</th>
                          <th className="no-sort" />
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <Link to="#" className="link-default">
                              INV00025
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-01.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Trend Hive</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td>22 Feb 2025</td>
                          <td>22 Mar 2025</td>
                          <td>$200</td>
                          <td>Cash</td>
                          <td>
                            <span className="badge badge-sm badge-soft-success d-inline-flex align-items-center">
                              Paid
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                          <td className="action-item">
                            <Link to="#" data-bs-toggle="dropdown">
                              <i className="isax isax-more" />
                            </Link>
                            <ul className="dropdown-menu">
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-eye me-2" />
                                  View
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-edit me-2" />
                                  Edit
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="isax isax-trash me-2" />
                                  Delete
                                </Link>
                              </li>
                            </ul>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Link to="#" className="link-default">
                              INV00024
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-02.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Quick Cart</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Basic (Yearly)</td>
                          <td>07 Feb 2025</td>
                          <td>07 Feb 2026</td>
                          <td>$600</td>
                          <td>Check</td>
                          <td>
                            <span className="badge badge-sm badge-soft-success d-inline-flex align-items-center">
                              Paid
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                          <td className="action-item">
                            <Link to="#" data-bs-toggle="dropdown">
                              <i className="isax isax-more" />
                            </Link>
                            <ul className="dropdown-menu">
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-eye me-2" />
                                  View
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-edit me-2" />
                                  Edit
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="isax isax-trash me-2" />
                                  Delete
                                </Link>
                              </li>
                            </ul>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Link to="#" className="link-default">
                              INV00023
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-03.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Tech Bazaar</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td>09 Dec 2024</td>
                          <td>09 Jan 2025</td>
                          <td>$400</td>
                          <td>Check</td>
                          <td>
                            <span className="badge badge-sm badge-soft-success d-inline-flex align-items-center">
                              Paid
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                          <td className="action-item">
                            <Link to="#" data-bs-toggle="dropdown">
                              <i className="isax isax-more" />
                            </Link>
                            <ul className="dropdown-menu">
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-eye me-2" />
                                  View
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-edit me-2" />
                                  Edit
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="isax isax-trash me-2" />
                                  Delete
                                </Link>
                              </li>
                            </ul>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Link to="#" className="link-default">
                              INV00022
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-04.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Harvest Basket</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Basic (Monthly)</td>
                          <td>30 Nov 2024</td>
                          <td>30 Dec 2024</td>
                          <td>$50</td>
                          <td>Check</td>
                          <td>
                            <span className="badge badge-sm badge-soft-success d-inline-flex align-items-center">
                              Paid
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                          <td className="action-item">
                            <Link to="#" data-bs-toggle="dropdown">
                              <i className="isax isax-more" />
                            </Link>
                            <ul className="dropdown-menu">
                              <li>
                                <Link
                                  to={all_routes.invoice}
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-eye me-2" />
                                  View
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to={all_routes.editInvoice}
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-edit me-2" />
                                  Edit
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="isax isax-trash me-2" />
                                  Delete
                                </Link>
                              </li>
                            </ul>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Link to="#" className="link-default">
                              INV00016
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-05.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Elite Mart</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td>12 Oct 2024</td>
                          <td>12 Nov 2024</td>
                          <td>$400</td>
                          <td>Cash</td>
                          <td>
                            <span className="badge badge-sm badge-soft-success d-inline-flex align-items-center">
                              Paid
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                          <td className="action-item">
                            <Link to="#" data-bs-toggle="dropdown">
                              <i className="isax isax-more" />
                            </Link>
                            <ul className="dropdown-menu">
                              <li>
                                <Link
                                  to={all_routes.invoice}
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-eye me-2" />
                                  View
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to={all_routes.editInvoice}
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-edit me-2" />
                                  Edit
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="isax isax-trash me-2" />
                                  Delete
                                </Link>
                              </li>
                            </ul>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Link to="#" className="link-default">
                              INV00015
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-06.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Prime Mart</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Advanced (Monthly)</td>
                          <td>05 Oct 2024</td>
                          <td>05 Nov 2024</td>
                          <td>$200</td>
                          <td>Check</td>
                          <td>
                            <span className="badge badge-sm badge-soft-danger d-inline-flex align-items-center">
                              Unpaid
                              <i className="isax isax-close-circle ms-1" />
                            </span>
                          </td>
                          <td className="action-item">
                            <Link to="#" data-bs-toggle="dropdown">
                              <i className="isax isax-more" />
                            </Link>
                            <ul className="dropdown-menu">
                              <li>
                                <Link
                                  to={all_routes.invoice}
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-eye me-2" />
                                  View
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to={all_routes.editInvoice}
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-edit me-2" />
                                  Edit
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="isax isax-trash me-2" />
                                  Delete
                                </Link>
                              </li>
                            </ul>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Link to="#" className="link-default">
                              INV00014
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-09.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Gizmo Mart</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Premium (Yearly)</td>
                          <td>09 Sep 2024</td>
                          <td>09 Sep 2025</td>
                          <td>$3600</td>
                          <td>Cash</td>
                          <td>
                            <span className="badge badge-sm badge-soft-success d-inline-flex align-items-center">
                              Paid
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                          <td className="action-item">
                            <Link to="#" data-bs-toggle="dropdown">
                              <i className="isax isax-more" />
                            </Link>
                            <ul className="dropdown-menu">
                              <li>
                                <Link
                                  to={all_routes.invoice}
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-eye me-2" />
                                  View
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to={all_routes.editInvoice}
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-edit me-2" />
                                  Edit
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="isax isax-trash me-2" />
                                  Delete
                                </Link>
                              </li>
                            </ul>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Link to="#" className="link-default">
                              INV00013
                            </Link>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/icons/company-07.svg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Trend Crafters</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>Premium (Monthly)</td>
                          <td>02 Sep 2024</td>
                          <td>02 Oct 2024</td>
                          <td>$300</td>
                          <td>Check</td>
                          <td>
                            <span className="badge badge-sm badge-soft-success d-inline-flex align-items-center">
                              Paid
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                          <td className="action-item">
                            <Link to="#" data-bs-toggle="dropdown">
                              <i className="isax isax-more" />
                            </Link>
                            <ul className="dropdown-menu">
                              <li>
                                <Link
                                  to={all_routes.invoice}
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-eye me-2" />
                                  View
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to={all_routes.editInvoice}
                                  className="dropdown-item d-flex align-items-center"
                                >
                                  <i className="isax isax-edit me-2" />
                                  Edit
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="#"
                                  className="dropdown-item d-flex align-items-center"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="isax isax-trash me-2" />
                                  Delete
                                </Link>
                              </li>
                            </ul>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  {/* /Table List */}
                </div>
                {/* card body end */}
              </div>
              {/* card end  */}
            </div>
          </div>
          {/* row end */}
        </div>

        <Footer />
      </div>
      {/* ========================
        End Page Content
      ========================= */}

      {/* Delete Modal Start */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath
                  src="assets/img/icons/delete.svg"
                  alt="img"
                />
              </div>
              <h6 className="mb-1">Delete Company</h6>
              <p className="mb-4">Are you sure, you want to delete company?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.companies} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Delete Modal End */}
    </>
  );
};

export default SuperAdminDashboard;
