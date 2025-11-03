import { useState } from "react";
import { Link } from "react-router";
import PredefinedDatePicker from "../../../core/common/datePicker";
import SearchInput from "../../../core/common/dataTable/dataTableSearch";
import ReactApexChart from "react-apexcharts";
import { TrialBalanceData } from "../../../core/json/trialBalanceData";
import Datatable from "../../../core/common/dataTable";
import { Slider } from "antd";

const TrialBalance = () => {
  const data = TrialBalanceData;
  const columns = [
    {
      title: "Account_Name",
      dataIndex: "Account_Name",
      sorter: (a: any, b: any) => a.Account_Name.length - b.Account_Name.length,
    },
    {
      title: "Credit",
      dataIndex: "Credit",
      sorter: (a: any, b: any) => a.Credit.length - b.Credit.length,
    },
    {
      title: "Debit",
      dataIndex: "Debit",
      sorter: (a: any, b: any) => a.Debit.length - b.Debit.length,
    },
  ];

  const [radialChart3] = useState<any>({
    chart: {
      type: "donut",
      height: 49,
      width: 49,
    },
    series: [75, 25], // Adjust this for progress percentage
    labels: ["Completed", "Remaining"],
    colors: ["#7539FF", "#EFEEFF"],
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false,
    },
    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          size: "80%", // Adjust for better inner circle spacing
          labels: {
            show: true,
            name: {
              show: false,
            },
            value: {
              show: true,
              fontSize: "10px", // Small font to fit the size
              fontWeight: 600,
              offsetY: 0,
              color: "#7539FF",
              formatter: function () {
                return "75%"; // or any other center label
              },
            },
          },
        },
      },
    },
    tooltip: {
      enabled: false,
    },
  });
  const [radialChart4] = useState<any>({
    chart: {
      type: "donut",
      height: 49,
      width: 49,
    },
    series: [75, 25], // Adjust this for progress percentage
    labels: ["Completed", "Remaining"],
    colors: ["#27AE60", "#E9F7EF"],
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false,
    },
    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          size: "80%", // Adjust for better inner circle spacing
          labels: {
            show: true,
            name: {
              show: false,
            },
            value: {
              show: true,
              fontSize: "10px", // Small font to fit the size
              fontWeight: 600,
              offsetY: 0,
              color: "#7539FF",
              formatter: function () {
                return "75%"; // or any other center label
              },
            },
          },
        },
      },
    },
    tooltip: {
      enabled: false,
    },
  });
  const [radialChart5] = useState<any>({
    chart: {
      type: "donut",
      height: 49,
      width: 49,
    },
    series: [75, 25], // Adjust this for progress percentage
    labels: ["Completed", "Remaining"],
    colors: ["#E2B93B", "#FCF8EB"],
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false,
    },
    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          size: "80%", // Adjust for better inner circle spacing
          labels: {
            show: true,
            name: {
              show: false,
            },
            value: {
              show: true,
              fontSize: "10px", // Small font to fit the size
              fontWeight: 600,
              offsetY: 0,
              color: "#7539FF",
              formatter: function () {
                return "75%"; // or any other center label
              },
            },
          },
        },
      },
    },
    tooltip: {
      enabled: false,
    },
  });
  const [radialChart6] = useState<any>({
    chart: {
      type: "donut",
      height: 49,
      width: 49,
    },
    series: [75, 25], // Adjust this for progress percentage
    labels: ["Completed", "Remaining"],
    colors: ["#EF1E1E", "#FDE9E9"],
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false,
    },
    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          size: "80%", // Adjust for better inner circle spacing
          labels: {
            show: true,
            name: {
              show: false,
            },
            value: {
              show: true,
              fontSize: "10px", // Small font to fit the size
              fontWeight: 600,
              offsetY: 0,
              color: "#7539FF",
              formatter: function () {
                return "75%"; // or any other center label
              },
            },
          },
        },
      },
    },
    tooltip: {
      enabled: false,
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
              <h6 className="mb-0">Trial Balance Report</h6>
            </div>
            <div className="my-xl-auto">
              <div className="dropdown">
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
          <div className="border-bottom mb-3">
            {/* start row */}
            <div className="row">
              <div className="col-xl-3 col-lg-4 col-md-6">
                <div className="card position-relative shadow-lg">
                  <div className="card-body">
                    <div className="mb-1">
                      <span className="p-2 badge badge-soft-primary d-inline-flex align-items-center justify-content-center rounded border border-primary">
                        <i className="isax isax-dollar-circle fs-16" />
                      </span>
                    </div>
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <div className="mb-0">
                          <p className="mb-1 text-truncate">Total Debits</p>
                          <div>
                            <h6 className="fs-16 fw-semibold me-2 mb-1">
                              $750,000
                            </h6>
                            <span className="badge badge-soft-success">
                              +5.62%
                              <i className="isax isax-arrow-up-15" />
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="chart-set" id="radial-chart3">
                        <ReactApexChart
                          className="chart-set"
                          id="radial-chart3"
                          options={radialChart3}
                          series={radialChart3.series}
                          type="donut"
                          height={49}
                        />
                      </div>
                    </div>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
              {/* end col */}
              <div className="col-xl-3 col-lg-4 col-md-6">
                <div className="card position-relative shadow-lg">
                  <div className="card-body">
                    <div className="mb-1">
                      <span className="p-2 badge badge-soft-success d-inline-flex align-items-center justify-content-center rounded border border-success">
                        <i className="isax isax-money-2 fs-16" />
                      </span>
                    </div>
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <div className="mb-0">
                          <p className="mb-1 text-truncate">Total Credits</p>
                          <div>
                            <h6 className="fs-16 fw-semibold me-2 mb-1">
                              $550,000
                            </h6>
                            <span className="badge badge-soft-success">
                              +11.4%
                              <i className="isax isax-arrow-up-15" />
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="chart-set" id="radial-chart4">
                        <ReactApexChart
                          className="chart-set"
                          id="radial-chart4"
                          options={radialChart4}
                          series={radialChart4.series}
                          type="donut"
                          height={49}
                        />
                      </div>
                    </div>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
              {/* end col */}
              <div className="col-xl-3 col-lg-4 col-md-6">
                <div className="card position-relative shadow-lg">
                  <div className="card-body">
                    <div className="mb-1">
                      <span className="p-2 badge badge-soft-warning d-inline-flex align-items-center justify-content-center rounded border border-warning">
                        <i className="isax isax-wallet-3 fs-16" />
                      </span>
                    </div>
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <div className="mb-0">
                          <p className="mb-1 text-truncate">
                            Cash &amp; Bank Balance
                          </p>
                          <div>
                            <h6 className="fs-16 fw-semibold me-2 mb-1">
                              $150,000
                            </h6>
                            <span className="badge badge-soft-success">
                              +8.12%
                              <i className="isax isax-arrow-up-15" />
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="chart-set" id="radial-chart5">
                        <ReactApexChart
                          className="chart-set"
                          id="radial-chart5"
                          options={radialChart5}
                          series={radialChart5.series}
                          type="donut"
                          height={49}
                        />
                      </div>
                    </div>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
              {/* end col */}
              <div className="col-xl-3 col-lg-4 col-md-6">
                <div className="card position-relative shadow-lg">
                  <div className="card-body">
                    <div className="mb-1">
                      <span className="p-2 badge badge-soft-danger d-inline-flex align-items-center justify-content-center rounded border border-danger">
                        <i className="isax isax-dollar-circle fs-16" />
                      </span>
                    </div>
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <div className="mb-0">
                          <p className="mb-1 text-truncate">
                            Cash &amp; Bank Balance
                          </p>
                          <div>
                            <h6 className="fs-16 fw-semibold me-2 mb-1">
                              $50,000
                            </h6>
                            <span className="badge badge-soft-success">
                              7.45%
                              <i className="isax isax-arrow-up-15" />
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="chart-set" id="radial-chart6">
                        <ReactApexChart
                          className="chart-set"
                          id="radial-chart6"
                          options={radialChart6}
                          series={radialChart6.series}
                          type="donut"
                          height={49}
                        />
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
          </div>
          {/* Table Search */}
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
                        <span>Account Holder Name</span>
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
                        <span>Bank &amp; Account No</span>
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
                        <span>Credit</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span>Debit</span>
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
                        <span>Balance</span>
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
                  6
                </span>
                Account Holders Selected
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
          {/* /Table Search */}
          {/* Table List */}
          <Datatable
            columns={columns}
            dataSource={data}
            Selection={true}
            searchText={searchText}
          />
          {/* /Table List */}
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
              <label className="form-label">Account Holder</label>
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
                        ETB - 4324356677889
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        NPB - 2343547586900
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        SDB - 3354456565687
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        MFB - 1597534682597
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        ETB - 4324356677889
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
                      Range :{" "}
                      <span className="text-gray-9">Range : $200 - $5695</span>
                    </p>
                  </div>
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

export default TrialBalance;
