import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { subscriptionsListData } from "../../core/json/subscriptionsListData";
import SubscriptionsModal from "./modal";
import Datatable from "../../core/common/dataTable/index";
import SearchInput from "../../core/common/dataTable/dataTableSearch";

const Subscriptions = () => {
  const data = subscriptionsListData;
  const columns = [
    {
      title: "Company",
      dataIndex: "Company",
      render: (text: string, record: any) => (
        <div className="d-flex align-items-center">
          <Link
            to="#"
            className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
          >
            <ImageWithBasePath
              src={`assets/img/icons/${record.Image}`}
              className="rounded-circle"
              alt="img"
            />
          </Link>
          <div>
            <h6 className="fs-14 fw-medium mb-0">
              <Link to="#">{text}</Link>
            </h6>
          </div>
        </div>
      ),
      sorter: (a: any, b: any) => a.Company.length - b.Company.length,
    },
    {
      title: "Plan",
      dataIndex: "Plan",
      sorter: (a: any, b: any) => a.Plan.length - b.Plan.length,
    },
    {
      title: "Billing Cycle",
      dataIndex: "Billing_Cycle",
      sorter: (a: any, b: any) =>
        a.Billing_Cycle.length - b.Billing_Cycle.length,
    },
    {
      title: "Payment Mode",
      dataIndex: "Payment_Mode",
      render: (text: string) => <p className="text-dark">{text}</p>,
      sorter: (a: any, b: any) => a.Payment_Mode.length - b.Payment_Mode.length,
    },
    {
      title: "Amount",
      dataIndex: "Amount",
      render: (text: string) => <p className="text-dark">{text}</p>,
      sorter: (a: any, b: any) => a.Amount.length - b.Amount.length,
    },
    {
      title: "Created On",
      dataIndex: "Created_On",
      sorter: (a: any, b: any) => a.Created_On.length - b.Created_On.length,
    },
    {
      title: "Expiring On",
      dataIndex: "Expiring_On",
      sorter: (a: any, b: any) => a.Expiring_On.length - b.Expiring_On.length,
    },
    {
      title: "Status",
      dataIndex: "Status",
      render: (text: string) => (
        <span className="badge badge-soft-success d-inline-flex align-items-center">
          {text}
          <i className="isax isax-tick-circle ms-1" />
        </span>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
    {
      title: "",
      render: () => (
        <div className="action-item">
          <Link to="#" data-bs-toggle="dropdown">
            <i className="fa-solid fa-ellipsis" />
          </Link>
          <ul className="dropdown-menu">
            <li>
              <Link
                to="#"
                className="dropdown-item d-flex align-items-center"
                data-bs-toggle="modal"
                data-bs-target="#view_invoice_modal"
              >
                <i className="isax isax-eye me-2" />
                View
              </Link>
            </li>
            <li>
              <Link to="#" className="dropdown-item d-flex align-items-center">
                <i className="isax isax-document-download me-2" />
                Download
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
        </div>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
  ];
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
        <div className="content content-two">
          {/* Start Breadcrumb */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-4">
            <div>
              <h6>Subscriptions</h6>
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
          {/* End Breadcrumb */}
          {/* row start */}
          <div className="row">
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-1">
                    <div>
                      <p className="mb-1">Total Transactions</p>
                      <h6 className="fs-16 fw-semibold">$5,340</h6>
                    </div>
                    <div>
                      <p className="data-attributes">
                        <span data-peity='{ "fill": ["#7539FF", "rgba(67, 87, 133, .09)"], "innerRadius": 16, "radius": 32 }'>
                          6/7
                        </span>
                      </p>
                    </div>
                  </div>
                  <p className="fs-13 text-center border rounded-1 p-2 bg-light mb-0">
                    <span className="text-success">
                      <i className="isax isax-send text-success me-1" />
                      5.62%
                    </span>{" "}
                    from last month
                  </p>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-1">
                    <div>
                      <p className="mb-1">Total Subscribers</p>
                      <h6 className="fs-16 fw-semibold">600</h6>
                    </div>
                    <div>
                      <p className="data-attributes">
                        <span data-peity='{ "fill": ["#3F8BFE", "rgba(67, 87, 133, .09)"], "innerRadius": 16, "radius": 32 }'>
                          4/7
                        </span>
                      </p>
                    </div>
                  </div>
                  <p className="fs-13 text-center border rounded-1 p-2 bg-light mb-0">
                    <span className="text-success">
                      <i className="isax isax-send text-success me-1" />
                      11.4%
                    </span>{" "}
                    from last month
                  </p>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-1">
                    <div>
                      <p className="mb-1">Active Subscribers</p>
                      <h6 className="fs-16 fw-semibold">560</h6>
                    </div>
                    <div>
                      <p className="data-attributes">
                        <span data-peity='{ "fill": ["#27AE60", "rgba(67, 87, 133, .09)"], "innerRadius": 16, "radius": 32 }'>
                          2/7
                        </span>
                      </p>
                    </div>
                  </div>
                  <p className="fs-13 text-center border rounded-1 p-2 bg-light mb-0">
                    <span className="text-success">
                      <i className="isax isax-send text-success me-1" />
                      8.12%
                    </span>{" "}
                    from last month
                  </p>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-1">
                    <div>
                      <p className="mb-1">Expired Subscribers</p>
                      <h6 className="fs-16 fw-semibold">40</h6>
                    </div>
                    <div>
                      <p className="data-attributes">
                        <span data-peity='{ "fill": ["#EF1E1E", "rgba(67, 87, 133, .09)"], "innerRadius": 16, "radius": 32 }'>
                          1/7
                        </span>
                      </p>
                    </div>
                  </div>
                  <p className="fs-13 text-center border rounded-1 p-2 bg-light mb-0">
                    <span className="text-success">
                      <i className="isax isax-send text-success me-1" />
                      7.15%
                    </span>{" "}
                    from last month
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* row end */}
          {/* Start Table Search */}
          <div className="mb-4">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
              <div className="d-flex align-items-center flex-wrap gap-2">
                <div className="table-search d-flex align-items-center mb-0">
                  <div className="search-input">
                    <Link to="#" className="btn-searchset">
                      <i className="isax isax-search-normal fs-12" />
                    </Link>
                    <SearchInput value={searchText} onChange={handleSearch} />
                  </div>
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
                <div className="dropdown me-2">
                  <Link
                    to="#"
                    className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center fw-medium"
                    data-bs-toggle="dropdown"
                  >
                    <i className="isax isax-sort me-1" />
                    Sort By : <span className="fw-normal ms-1">Latest</span>
                  </Link>
                  <ul className="dropdown-menu  dropdown-menu-end">
                    <li>
                      <Link to="#" className="dropdown-item">
                        Latest
                      </Link>
                    </li>
                    <li>
                      <Link to="#" className="dropdown-item">
                        Oldest
                      </Link>
                    </li>
                  </ul>
                </div>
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
                  <ul className="dropdown-menu  dropdown-menu-lg">
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Company</span>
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
                        <span>Plan</span>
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
                        <span>Billing Cycle</span>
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
                          defaultChecked
                        />
                        <span>Created On</span>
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
                        <span>Expiring Date</span>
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
                Companies Selected
                <span className="ms-1 tag-close">
                  <i className="fa-solid fa-x fs-10" />
                </span>
              </span>
              <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                  2
                </span>
                Plans Selected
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
          {/* End Table Search */}
          {/* Start Table List */}
          <Datatable
            columns={columns}
            dataSource={data}
            Selection={true}
            searchText={searchText}
          />
          {/* End Table List */}
        </div>
        {/* Start Footer*/}
        <div className="footer d-sm-flex align-items-center justify-content-between bg-white py-2 px-4">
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

      <SubscriptionsModal />
    </>
  );
};

export default Subscriptions;
