import { useState } from "react";
import { Link } from "react-router";
import { all_routes } from "../router/all_routes";
import { MembershipAddonsData } from "../../core/json/membershipAddonsData";
import MembershipAddonsModal from "./modal";
import Datatable from "../../core/common/dataTable/index";
import SearchInput from "../../core/common/dataTable/dataTableSearch";

const MembershipAddons = () => {
    const data = MembershipAddonsData;
      const columns = [
        {
          title: "Addon Name",
          dataIndex: "Addon_Name",
          render: (text: string) => (
            <p className="text-dark fw-medium">{text}</p>
          ),
          sorter: (a: any, b: any) => a.Addon_Name.length - b.Addon_Name.length,
        },
        {
          title: "Plan Name",
          dataIndex: "Plan_Name",
          render: (text: string) => (
            <p className="text-dark fw-medium">{text}</p>
          ),
          sorter: (a: any, b: any) => a.Plan_Name.length - b.Plan_Name.length,
        },
        {
            title: "Created On",
            dataIndex: "Created_On",
            sorter: (a: any, b: any) => a.Created_On.length - b.Created_On.length,
        },
        {
          title: "Price",
          dataIndex: "Price",
          render: (text: string) => (
            <p className="text-dark">{text}</p>
          ),
          sorter: (a: any, b: any) => a.Price.length - b.Price.length,
        },
        {
          title: "Status",
          dataIndex: "Status",
          render: (text: string, ) => (
            <span
              className={`d-inline-flex align-items-center badge ${
                text === "Active"
                  ? "badge-soft-success text-success "
                  : "badge-soft-danger text-danger "
              } fs-10`}
            >
              <i className="ti ti-point-filled ms-1" />
              {text}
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
                          className="dropdown-item d-flex d-flex align-items-center"
                          data-bs-toggle="modal"
                          data-bs-target="#edit_addon"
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
        {/* Start Conatiner */}
        <div className="content content-two">
          {/* Start Breadcrumb */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Membership</h6>
            </div>
          </div>
          {/* End Breadcrumb */}
          <ul className="nav nav-tabs nav-bordered mb-3">
            <li className="nav-item">
              <Link className="nav-link " to={all_routes.membershipPlans}>
                Membership Plans
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" to={all_routes.membershipAddons}>
                Membership Add-ons
              </Link>
            </li>
          </ul>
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
                <Link
                  to=""
                  className="btn btn-primary d-flex align-items-center"
                  data-bs-toggle="modal"
                  data-bs-target="#add_addon"
                >
                  <i className="isax isax-add-circle5 me-1" />
                  New Addon
                </Link>
              </div>
            </div>
            {/* Filter Info */}
            <div className="align-items-center gap-2 flex-wrap filter-info mt-3">
              <h6 className="fs-13 fw-semibold">Filters</h6>
              <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                  5
                </span>
                Plan Selected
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
        {/* Start Conatiner */}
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

        <MembershipAddonsModal />
    </>
  );
};

export default MembershipAddons;
