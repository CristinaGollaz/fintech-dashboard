import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { all_routes } from "../../router/all_routes";
import ReactApexChart from "react-apexcharts";
import SearchInput from "../../../core/common/dataTable/dataTableSearch";
import { TaxReportData } from "../../../core/json/taxReportData";
import Datatable from "../../../core/common/dataTable";
import { Slider } from "antd";
import PredefinedDatePicker from "../../../core/common/datePicker";

const TaxReport = () => {
  const data = TaxReportData;
  const columns = [
    {
      title: "Reference ID",
      dataIndex: "Reference_ID",
      render: (text: string) => (
        <Link to="#" className="link-default">
          {text}
        </Link>
      ),
      sorter: (a: any, b: any) => a.Reference_ID.length - b.Reference_ID.length,
    },
    {
      title: "Customer",
      dataIndex: "Customer",
      render: (text: string, record: any) => (
        <div className="d-flex align-items-center">
          <Link
            to={all_routes.customerDetails}
            className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
          >
            <ImageWithBasePath
              src={`assets/img/profiles/${record.Image}`}
              className="rounded-circle"
              alt="img"
            />
          </Link>
          <div>
            <h6 className="fs-14 fw-medium mb-0">
              <Link to={all_routes.customerDetails}>{text}</Link>
            </h6>
          </div>
        </div>
      ),
      sorter: (a: any, b: any) => a.Customer.length - b.Customer.length,
    },
    {
      title: "Date",
      dataIndex: "Date",
      sorter: (a: any, b: any) => a.Date.length - b.Date.length,
    },
    {
      title: "Category",
      dataIndex: "Category",
      sorter: (a: any, b: any) => a.Category.length - b.Category.length,
    },
    {
      title: "Amount",
      dataIndex: "Amount",
      render: (text: string) => <p className="text-dark">{text}</p>,
      sorter: (a: any, b: any) => a.Amount.length - b.Amount.length,
    },
    {
      title: "Payment Mode",
      dataIndex: "Payment_Mode",
      render: (text: string) => <p className="text-dark">{text}</p>,
      sorter: (a: any, b: any) => a.Payment_Mode.length - b.Payment_Mode.length,
    },
    {
      title: "Discount",
      dataIndex: "Discount",
      render: (text: string) => <p className="text-dark">{text}</p>,
      sorter: (a: any, b: any) => a.Discount.length - b.Discount.length,
    },
    {
      title: "Tax Amount",
      dataIndex: "Tax_Amount",
      render: (text: string) => <p className="text-dark">{text}</p>,
      sorter: (a: any, b: any) => a.Tax_Amount.length - b.Tax_Amount.length,
    },
  ];

  const [timeChart] = useState<any>({
    chart: {
      width: "56",
      height: 70,
      type: "bar",
      toolbar: {
        show: false,
      },
      padding: 0,
    },
    series: [
      {
        name: "Tax Collected",
        data: [4, 6, 9, 9, 7],
      },
    ],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "100%", // Removes space between bars
        barHeight: "100%",
        endingShape: "rounded",
      },
    },
    colors: ["#7539FF", "#EFEEFF"],
    states: {
      hover: {
        filter: {
          type: "darken", // Options: 'none', 'lighten', 'darken'
          value: 0.3, // Adjust hover intensity
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    fill: {
      opacity: 1,
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May"],
      labels: { show: false },
      axisTicks: { show: false },
      axisBorder: { show: false },
    },
    grid: {
      show: false, // Set false to hide all grid lines
      padding: { left: 0, right: 0, top: -15, bottom: -25 },
    },
    yaxis: {
      labels: { show: false }, // Hides Y-axis values
    },
    tooltip: {
      y: {
        formatter: function (val: any) {
          return val;
        },
      },
    },
  });
  const [timeChart02] = useState<any>({
    chart: {
      width: "56",
      height: 70,
      type: "bar",
      toolbar: {
        show: false,
      },
      padding: 0,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "100%", // Removes space between bars
        barHeight: "100%",
        endingShape: "rounded",
      },
    },
    colors: ["#27AE60", "#EFEEFF"],
    states: {
      hover: {
        filter: {
          type: "darken", // Options: 'none', 'lighten', 'darken'
          value: 0.3, // Adjust hover intensity
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    series: [
      {
        name: "GST",
        data: [4, 6, 9, 9, 7],
      },
    ],
    fill: {
      opacity: 1,
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May"],
      labels: { show: false },
      axisTicks: { show: false },
      axisBorder: { show: false },
    },
    grid: {
      show: false, // Set false to hide all grid lines
      padding: { left: 0, right: 0, top: -15, bottom: -25 },
    },
    yaxis: {
      labels: { show: false }, // Hides Y-axis values
    },
    tooltip: {
      y: {
        formatter: function (val: any) {
          return val;
        },
      },
    },
  });
  const [timeChart03] = useState<any>({
    chart: {
      width: "56",
      height: 70,
      type: "bar",
      toolbar: {
        show: false,
      },
      padding: 0,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "100%", // Removes space between bars
        barHeight: "100%",
        endingShape: "rounded",
      },
    },
    colors: ["#E2B93B", "#EFEEFF"],
    states: {
      hover: {
        filter: {
          type: "darken", // Options: 'none', 'lighten', 'darken'
          value: 0.3, // Adjust hover intensity
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    series: [
      {
        name: "VAT",
        data: [4, 6, 9, 9, 7],
      },
    ],
    fill: {
      opacity: 1,
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May"],
      labels: { show: false },
      axisTicks: { show: false },
      axisBorder: { show: false },
    },
    grid: {
      show: false, // Set false to hide all grid lines
      padding: { left: 0, right: 0, top: -15, bottom: -25 },
    },
    yaxis: {
      labels: { show: false }, // Hides Y-axis values
    },
    tooltip: {
      y: {
        formatter: function (val: any) {
          return val;
        },
      },
    },
  });
  const [timeChart04] = useState<any>({
    chart: {
      width: "56",
      height: 70,
      type: "bar",
      toolbar: {
        show: false,
      },
      padding: 0,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "100%", // Removes space between bars
        barHeight: "100%",
        endingShape: "rounded",
      },
    },
    colors: ["#EF1E1E", "#EEEEEE"],
    states: {
      hover: {
        filter: {
          type: "darken", // Options: 'none', 'lighten', 'darken'
          value: 0.3, // Adjust hover intensity
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    series: [
      {
        name: "Other Taxes",
        data: [4, 6, 9, 9, 7],
      },
    ],
    fill: {
      opacity: 1,
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May"],
      labels: { show: false },
      axisTicks: { show: false },
      axisBorder: { show: false },
    },
    grid: {
      show: false, // Set false to hide all grid lines
      padding: { left: 0, right: 0, top: -15, bottom: -25 },
    },
    yaxis: {
      labels: { show: false }, // Hides Y-axis values
    },
    tooltip: {
      y: {
        formatter: function (val: any) {
          return val;
        },
      },
    },
  });

  const [searchText, setSearchText] = useState<string>("");

  const handleSearch = (value: string) => {
    setSearchText(value);
  };
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content content-two">
          {/* Page Header */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6 className="mb-0">Tax Report</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
              <div className="dropdown me-1">
                <Link
                  to="#"
                  className="btn btn-outline-white d-inline-flex align-items-center"
                  data-bs-toggle="dropdown"
                >
                  <i className="isax isax-export-1 me-1" />
                  Export
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="#">
                      Download as PDF
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="#">
                      Download as Excel
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* End Page Header */}
          {/* start row */}
          <div className="row">
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <span className="badge badge-soft-primary border border-primary rounded-2 p-2 d-inline-flex align-items-center justify-content-center">
                        <i className="isax isax-dollar-circle fs-16" />
                      </span>
                    </div>
                    <p className="fs-13 mb-0">
                      <span className="badge badge-soft-success">
                        +5.62%
                        <i className="isax isax-arrow-up5 ms-1" />
                      </span>
                    </p>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <p className="mb-1">Total Tax Collected</p>
                      <h6 className="fs-16 fw-semibold mb-0">$450,000</h6>
                    </div>
                    <div>
                      <div className="time-chart" id="time-chart">
                        <ReactApexChart
                          id="time-chart"
                          options={timeChart}
                          series={timeChart.series}
                          type="bar"
                          height={70}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <span className="badge badge-soft-success border border-success rounded-2 p-2 d-inline-flex align-items-center justify-content-center">
                        <i className="isax isax-money-3 fs-16" />
                      </span>
                    </div>
                    <p className="fs-13 mb-0">
                      <span className="badge badge-soft-success">
                        +11.4%
                        <i className="isax isax-arrow-up5 ms-1" />
                      </span>
                    </p>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <p className="mb-1">GST</p>
                      <h6 className="fs-16 fw-semibold mb-0">$300,000</h6>
                    </div>
                    <div>
                      <div className="time-chart" id="time-chart02">
                        <ReactApexChart
                          id="time-chart"
                          options={timeChart02}
                          series={timeChart02.series}
                          type="bar"
                          height={70}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <span className="badge badge-soft-warning border border-warning rounded-2 p-2 d-inline-flex align-items-center justify-content-center">
                        <i className="isax isax-money-4 fs-16" />
                      </span>
                    </div>
                    <p className="fs-13 mb-0">
                      <span className="badge badge-soft-success">
                        +8.12%
                        <i className="isax isax-arrow-up5 ms-1" />
                      </span>
                    </p>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <p className="mb-1">VAT</p>
                      <h6 className="fs-16 fw-semibold mb-0">$100,000</h6>
                    </div>
                    <div>
                      <div className="time-chart" id="time-chart03">
                        <ReactApexChart
                          id="time-chart03"
                          options={timeChart03}
                          series={timeChart03.series}
                          type="bar"
                          height={70}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <span className="badge badge-soft-danger border border-danger rounded-2 p-2 d-inline-flex align-items-center justify-content-center">
                        <i className="isax isax-money fs-16" />
                      </span>
                    </div>
                    <p className="fs-13 mb-0">
                      <span className="badge badge-soft-success">
                        +7.45%
                        <i className="isax isax-arrow-up5 ms-1" />
                      </span>
                    </p>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <p className="mb-1">Other Taxes</p>
                      <h6 className="fs-16 fw-semibold mb-0">$50,000</h6>
                    </div>
                    <div>
                      <div className="time-chart" id="time-chart04">
                        <ReactApexChart
                          id="time-chart04"
                          options={timeChart04}
                          series={timeChart04.series}
                          type="bar"
                          height={70}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
          </div>
          {/* end row */}
          {/* Table Search Strat*/}
          <div className="mb-3">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <div className="table-search d-flex align-items-center mb-0">
                  <div className="search-input">
                    <Link to="#" className="btn-searchset">
                      <i className="isax isax-search-normal fs-12" />
                    </Link>
                    <SearchInput value={searchText} onChange={handleSearch} />
                  </div>
                </div>
                <div
                  id="reportrange"
                  className="reportrange-picker d-flex align-items-center"
                >
                  <i className="isax isax-calendar text-gray-5 fs-14 me-1" />
                  <PredefinedDatePicker />
                </div>
                <Link
                  className="btn btn-outline-white fw-normal d-inline-flex align-items-center"
                  to="#"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#customcanvas"
                >
                  <i className="isax isax-filter me-1" />
                  Filter
                </Link>
              </div>
              <div className="d-flex align-items-center flex-wrap gap-2">
                <div className="dropdown">
                  <Link
                    to="#"
                    className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center"
                    data-bs-toggle="dropdown"
                    data-bs-auto-close="outside"
                  >
                    <i className="isax isax-grid-3 me-1" />
                    Column
                  </Link>
                  <ul className="dropdown-menu  dropdown-menu">
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>ID</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Date</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Vendor</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Amount</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span>Payment Mode</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span>Status</span>
                      </label>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Filter Info */}
            <div className="align-items-center gap-2 flex-wrap filter-info mt-3">
              <h6 className="fs-13 fw-semibold">Filters</h6>
              <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                  5
                </span>
                Vendors Selected
                <span className="ms-1 tag-close">
                  <i className="fa-solid fa-x fs-10" />
                </span>
              </span>
              <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                  1
                </span>
                Status Selected
                <span className="ms-1 tag-close">
                  <i className="fa-solid fa-x fs-10" />
                </span>
              </span>
              <Link
                to="#"
                className="link-danger fw-medium text-decoration-underline ms-md-1"
              >
                Clear All
              </Link>
            </div>
            {/* /Filter Info */}
          </div>
          {/* Table Search End */}
          {/* Table List Start*/}
          <Datatable
            columns={columns}
            dataSource={data}
            Selection={true}
            searchText={searchText}
          />
          {/* Table List End */}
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
			Start Page Content
		========================= */}

      {/* Start Filter */}
      <div
        className="offcanvas offcanvas-offset offcanvas-end"
        tabIndex={-1}
        id="customcanvas"
      >
        <div className="offcanvas-header d-block pb-0">
          <div className="border-bottom d-flex align-items-center justify-content-between pb-3">
            <h6 className="offcanvas-title">Filter</h6>
            <button
              type="button"
              className="btn-close btn-close-modal custom-btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            >
              <i className="fa-solid fa-x" />
            </button>
          </div>
        </div>
        <div className="offcanvas-body pt-3">
          <form action="#">
            <div className="mb-3">
              <label className="form-label">Customers</label>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="true"
                >
                  Select
                </Link>
                <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                  <div className="mb-3">
                    <div className="input-icon-start position-relative">
                      <span className="input-icon-addon fs-12">
                        <i className="isax isax-search-normal" />
                      </span>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search"
                      />
                    </div>
                  </div>
                  <ul className="mb-3">
                    <li className="d-flex align-items-center justify-content-between mb-3">
                      <label className="d-inline-flex align-items-center text-gray-9">
                        <input
                          className="form-check-input select-all m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Select All
                      </label>
                      <Link
                        to="#"
                        className="link-danger fw-medium text-decoration-underline"
                      >
                        Reset
                      </Link>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span className="avatar avatar-sm rounded-circle me-2">
                          <ImageWithBasePath
                            src="assets/img/profiles/avatar-28.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Emily Clark
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span className="avatar avatar-sm rounded-circle me-2">
                          <ImageWithBasePath
                            src="assets/img/profiles/avatar-29.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        John Carter
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span className="avatar avatar-sm rounded-circle me-2">
                          <ImageWithBasePath
                            src="assets/img/profiles/avatar-12.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Sophia White
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span className="avatar avatar-sm rounded-circle me-2">
                          <ImageWithBasePath
                            src="assets/img/profiles/avatar-06.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Sophia White
                      </label>
                    </li>
                  </ul>
                  <div className="row g-2">
                    <div className="col-6">
                      <Link
                        to="#"
                        className="btn btn-outline-white w-100 close-filter"
                      >
                        Cancel
                      </Link>
                    </div>
                    <div className="col-6">
                      <Link to="#" className="btn btn-primary w-100">
                        Select
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-3">
              <label id="dateRangePicker" className="form-label">
                Date Range
              </label>
              <div className="input-group position-relative form-control rounded-end">
                <PredefinedDatePicker />
                <span className="input-icon-addon fs-16 text-gray-9">
                  <i className="isax isax-calendar-2" />
                </span>
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="true"
                >
                  Select
                </Link>
                <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                  <div className="mb-3">
                    <div className="input-icon-start position-relative">
                      <span className="input-icon-addon fs-12">
                        <i className="isax isax-search-normal" />
                      </span>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search"
                      />
                    </div>
                  </div>
                  <ul className="mb-3">
                    <li className="d-flex align-items-center justify-content-between mb-3">
                      <label className="d-inline-flex align-items-center text-gray-9">
                        <input
                          className="form-check-input select-all m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Select All
                      </label>
                      <Link
                        to="#"
                        className="link-danger fw-medium text-decoration-underline"
                      >
                        Reset
                      </Link>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Smartphones
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Headphones
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Men's Apparel
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Footwear
                      </label>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Amount</label>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="true"
                >
                  Select
                </Link>
                <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                  <div className="filter-range">
                    <Slider
                      range
                      min={0}
                      max={1000}
                      defaultValue={[200, 800]}
                    />
                    <p>
                      Range : <span className="text-gray-9">$200 - $5695</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Payment Mode</label>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="true"
                >
                  Select
                </Link>
                <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                  <div className="mb-3">
                    <div className="input-icon-start position-relative">
                      <span className="input-icon-addon fs-12">
                        <i className="isax isax-search-normal" />
                      </span>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search"
                      />
                    </div>
                  </div>
                  <ul className="mb-3">
                    <li className="d-flex align-items-center justify-content-between mb-3">
                      <label className="d-inline-flex align-items-center text-gray-9">
                        <input
                          className="form-check-input select-all m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Select All
                      </label>
                      <Link
                        to="#"
                        className="link-danger fw-medium text-decoration-underline"
                      >
                        Reset
                      </Link>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Cash
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Cheque
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Bank Transfer
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Paypal
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Stripe
                      </label>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="offcanvas-footer">
              <div className="row g-2">
                <div className="col-6">
                  <Link to="#" className="btn btn-outline-white w-100">
                    Reset
                  </Link>
                </div>
                <div className="col-6">
                  <button
                    data-bs-dismiss="offcanvas"
                    className="btn btn-primary w-100"
                    id="filter-submit"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
      {/* End Filter */}
    </>
  );
};

export default TaxReport;
