import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { CreditNotesData } from "../../core/json/creditNotesData";
import CreditNotesModal from "./creditNotesModal";
import { all_routes } from "../router/all_routes";
import SearchInput from "../../core/common/dataTable/dataTableSearch";
import Datatable from "../../core/common/dataTable/index";

const CreditNotes = () => {
  const data = CreditNotesData;
  const columns = [
    {
      title: "Credit Note ID",
      dataIndex: "Credit_Note_ID",
      render: (text: string) => (
        <Link
          to="#"
          className="link-default"
          data-bs-toggle="modal"
          data-bs-target="#view_notes"
        >
          {text}
        </Link>
      ),
      sorter: (a: any, b: any) =>
        a.Credit_Note_ID.length - b.Credit_Note_ID.length,
    },
    {
      title: "Customer",
      dataIndex: "Customer",
      render: (text: string, record: any) => (
        <div className="d-flex align-items-center">
          <Link
            to="#"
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
              <Link to="#">{text}</Link>
            </h6>
          </div>
        </div>
      ),
      sorter: (a: any, b: any) => a.Customer.length - b.Customer.length,
    },
    {
      title: "Amount",
      dataIndex: "Amount",
      render: (text: string) => <div className="text-gray-9">{text}</div>,
      sorter: (a: any, b: any) => a.Amount.length - b.Amount.length,
    },
    {
      title: "Related To",
      dataIndex: "Related_To",
      render: (text: string) => (
        <Link
          to="#"
          className="link-default"
          data-bs-toggle="modal"
          data-bs-target="#view_notes"
        >
          {text}
        </Link>
      ),
      sorter: (a: any, b: any) => a.Related_To.length - b.Related_To.length,
    },
    {
      title: "Payment Mode",
      dataIndex: "Payment_Mode",
      render: (text: string) => <div className="text-gray-9">{text}</div>,
      sorter: (a: any, b: any) => a.Payment_Mode.length - b.Payment_Mode.length,
    },
    {
      title: "Created On",
      dataIndex: "Created_On",
      sorter: (a: any, b: any) => a.Created_On.length - b.Created_On.length,
    },
    {
      title: "Status",
      dataIndex: "Status",
      render: (text: string) => (
        <span
          className={`badge ${
            text === "Paid"
              ? "badge-soft-success"
              : text === "Cancelled"
              ? "badge-soft-danger"
              : "badge-soft-warning"
          } d-inline-flex align-items-center`}
        >
          {text} <i className="isax isax-tick-circle ms-1" />
        </span>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
    {
      title: "",
      render: () => (
        <div className="action-item">
          <Link to="#" data-bs-toggle="dropdown">
            <i className="isax isax-more" />
          </Link>
          <ul className="dropdown-menu">
            <li>
              <Link
                to="#"
                className="dropdown-item d-flex align-items-center"
                data-bs-toggle="modal"
                data-bs-target="#view_notes"
              >
                <i className="isax isax-eye me-2" />
                View
              </Link>
            </li>
            <li>
              <Link
                to={all_routes.editCreditNotes}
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
            <li>
              <Link to="#" className="dropdown-item d-flex align-items-center">
                <i className="isax isax-send-2 me-2" />
                Send
              </Link>
            </li>
            <li>
              <Link to="#" className="dropdown-item d-flex align-items-center">
                <i className="isax isax-document-download me-2" />
                Download
              </Link>
            </li>
          </ul>
        </div>
      ),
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
        {/* Start Container */}
        <div className="content content-two">
          {/* Page Header */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Credit Notes (Sales Returns)</h6>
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
              <div>
                <Link
                  to={all_routes.addCreditNotes}
                  className="btn btn-primary d-flex align-items-center"
                >
                  <i className="isax isax-add-circle5 me-1" />
                  New Credit Notes
                </Link>
              </div>
            </div>
          </div>
          {/* End Page Header */}
          {/* Start Table Search */}
          <div className="mb-3">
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
                    className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center"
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
                  <ul className="dropdown-menu  dropdown-menu">
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Credit Note ID</span>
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
                        <span>Customer</span>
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
                        <span>Related To</span>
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
                Customers Selected
                <span className="ms-1 tag-close">
                  <i className="fa-solid fa-x fs-10" />
                </span>
              </span>
              <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                  2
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
        {/* container */}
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

      <CreditNotesModal />
    </>
  );
};

export default CreditNotes;
