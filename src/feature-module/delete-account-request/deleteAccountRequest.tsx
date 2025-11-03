import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import SearchInput from "../../core/common/dataTable/dataTableSearch";
import { DeleteAccountRequestData } from "../../core/json/deleteAccountRequestData";
import Datatable from "../../core/common/dataTable";
import { all_routes } from "../router/all_routes";

const DeleteAccountRequest = () => {
  const data = DeleteAccountRequestData;
  const columns = [
    {
      title: "User",
      dataIndex: "User",
      render: (text: string, record: any) => (
        <div className="d-flex align-items-center">
          <ImageWithBasePath
            src={`assets/img/users/${record.Image}`}
            className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
            alt="img"
          />
          <div>
            <h6 className="fs-14 fw-medium mb-0">{text}</h6>
          </div>
        </div>
      ),
      sorter: (a: any, b: any) => a.User.length - b.User.length,
    },
    {
      title: "Delete Request Date",
      dataIndex: "Delete_Request_Date",
      sorter: (a: any, b: any) =>
        a.Delete_Request_Date.length - b.Delete_Request_Date.length,
    },
    {
      title: "",
      render: () => (
        <div>
          <Link
            to="#"
            className="btn btn-outline-white d-inline-flex align-items-center me-2"
            data-bs-toggle="modal"
            data-bs-target="#cancel_modal"
          >
            <i className="isax isax-close-circle me-1" /> Cancel
          </Link>
          <Link
            to="#"
            className="btn btn-outline-white d-inline-flex align-items-center"
            data-bs-toggle="modal"
            data-bs-target="#confirm_modal"
          >
            <i className="isax isax-tick-circle me-1" /> Confirm
          </Link>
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
        {/* Start Container */}
        <div className="content content-two">
          {/* Page Header */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Delete Account Request</h6>
            </div>
          </div>
          {/* End Page Header */}
          {/* Table Search Start */}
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
              </div>
            </div>
            {/* Filter Info */}
            <div className="align-items-center gap-2 flex-wrap filter-info mt-3">
              <h6 className="fs-13 fw-semibold">Filters</h6>
              <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                  5
                </span>
                Users Selected
                <span className="ms-1 tag-close">
                  <i className="fa-solid fa-x fs-10" />
                </span>
              </span>
              <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                  5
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
          {/* Table List Start */}
          <Datatable
            columns={columns}
            dataSource={data}
            Selection={false}
            searchText={searchText}
          />
          {/* /Table List End */}
        </div>
        {/* container */}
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

        {/* Confirm Modal Start */}
  <div className="modal fade" id="confirm_modal">
    <div className="modal-dialog modal-dialog-centered modal-sm">
      <div className="modal-content">
        <div className="modal-body text-center">
          <div className="mb-3">
            <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
          </div>
          <h6 className="mb-1">Confirm Request</h6>
          <p className="mb-3">Are you sure, you want to confirm request?</p>
          <div className="d-flex justify-content-center">
            <Link
              to="#"
              className="btn btn-outline-white me-3"
              data-bs-dismiss="modal"
            >
              Cancel
            </Link>
            <Link to={all_routes.deleteAccountRequest} className="btn btn-primary">
              Yes, Confirm
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* /Confirm Modal End */}
  {/* Cancel Modal Start */}
  <div className="modal fade" id="cancel_modal">
    <div className="modal-dialog modal-dialog-centered modal-sm">
      <div className="modal-content">
        <div className="modal-body text-center">
          <div className="mb-3">
            <ImageWithBasePath src="assets/img/icons/cancel.svg" alt="img" />
          </div>
          <h6 className="mb-1">Cancel Request</h6>
          <p className="mb-3">Are you sure, you want to cancel request?</p>
          <div className="d-flex justify-content-center">
            <Link
              to="#"
              className="btn btn-outline-white me-3"
              data-bs-dismiss="modal"
            >
              Cancel
            </Link>
            <Link to={all_routes.deleteAccountRequest} className="btn btn-primary">
              Yes, Cancel
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* /Cancel Modal End */}
    </>
  );
};

export default DeleteAccountRequest;
