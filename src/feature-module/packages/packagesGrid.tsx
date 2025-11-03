
import { Link } from "react-router";
import { all_routes } from "../router/all_routes";
import PackagesModal from "./modal";

const PackagesGrid = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Container */}
        <div className="content content-two">
          {/* Start Breadcrumb */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-4">
            <div>
              <h6>Packages</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
              <div className="me-2">
                <div className="d-flex align-items-center">
                  <Link
                    to={all_routes.packages}
                    className="btn btn-icon btn-sm border rounded me-1"
                  >
                    <i className="isax isax-menu-1" />
                  </Link>
                  <Link
                    to={all_routes.packagesGrid}
                    className="btn btn-icon border rounded btn-sm active bg-primary text-white"
                  >
                    <i className="isax isax-grid-2" />
                  </Link>
                </div>
              </div>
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
                  to="#"
                  className="btn btn-primary d-flex align-items-center"
                  data-bs-toggle="modal"
                  data-bs-target="#add_plans"
                >
                  <i className="isax isax-add-circle5 me-1" />
                  New Plan
                </Link>
              </div>
            </div>
          </div>
          {/* End Breadcrumb */}
          {/* start row */}
          <div className="row">
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="card flex-fill">
                <div className="card-body d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center overflow-hidden">
                    <div>
                      <p className="fs-12 fw-medium mb-1 text-truncate">
                        Total Plans
                      </p>
                      <h4>08</h4>
                    </div>
                  </div>
                  <div>
                    <span className="avatar avatar-lg bg-warning flex-shrink-0">
                      <i className="isax isax-box5 fs-32" />
                    </span>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="card flex-fill">
                <div className="card-body d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center overflow-hidden">
                    <div>
                      <p className="fs-12 fw-medium mb-1 text-truncate">
                        Active Plans
                      </p>
                      <h4>07</h4>
                    </div>
                  </div>
                  <div>
                    <span className="avatar avatar-lg bg-success flex-shrink-0">
                      <i className="isax isax-box-tick5 fs-32" />
                    </span>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            {/* Start Inactive Plans */}
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="card flex-fill">
                <div className="card-body d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center overflow-hidden">
                    <div>
                      <p className="fs-12 fw-medium mb-1 text-truncate">
                        Inactive Plans
                      </p>
                      <h4>0</h4>
                    </div>
                  </div>
                  <div>
                    <span className="avatar avatar-lg bg-danger flex-shrink-0">
                      <i className="isax isax-box-remove5 fs-32" />
                    </span>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            {/* End Inactive Companies */}
            {/* Start No of Plans  */}
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="card flex-fill">
                <div className="card-body d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center overflow-hidden">
                    <div>
                      <p className="fs-12 fw-medium mb-1 text-truncate">
                        No of Plan Types
                      </p>
                      <h4>04</h4>
                    </div>
                  </div>
                  <div>
                    <span className="avatar avatar-lg bg-info flex-shrink-0">
                      <i className="isax isax-box-25 fs-32" />
                    </span>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            {/* End No of Plans */}
          </div>
          {/* end row */}
          {/* Start Pricing */}
          <div>
            <div className="d-flex justify-content-center align-items-center mb-4">
              <p className="mb-0 me-2">Monthly</p>
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  defaultChecked
                />
              </div>
              <p>Yearly</p>
            </div>
            {/* start row */}
            <div className="row justify-content-center">
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12 px-0">
                <div className="card border rounded mb-3">
                  <div className="card-body">
                    <div className="pricing-content mb-3">
                      <div className="mb-3">
                        <h6 className="fs-14">Basic</h6>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <h3>
                          $99
                          <span className="fs-14 fw-normal text-gray me-2">
                            /month
                          </span>
                        </h3>
                        <span className="p-1 bg-info rounded text-white">
                          Only 10 Users
                        </span>
                      </div>
                      <p className="mb-2">
                        Best for Freelancers &amp; small businesses needs simple
                        invoicing.
                      </p>
                      <Link
                        to="#"
                        className="btn btn-white border w-100 mb-3"
                      >
                        <i className="isax isax-shopping-cart me-1" /> Buy Plan
                      </Link>
                      <div className="price-hdr">
                        <h6 className="fs-14 fw-medium text-gray me-2 ms-2">
                          FEATURES
                        </h6>
                      </div>
                    </div>
                    <div className="border-bottom mt-3 mb-3">
                      <div>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          1 Business Account + 1 User
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          14+ Invoice templates
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Collect Online Payments
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          40+ Reports &amp; Insights
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Variants
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Add custom fields &amp; charges
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Convert documents
                        </span>
                      </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-center">
                      <Link
                        to="#"
                        className="btn btn-sm btn-light d-inline-flex align-items-center justify-content-center p-1 me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_plans"
                      >
                        <i className="isax isax-edit" />
                      </Link>
                      <Link
                        to="#"
                        className="btn btn-sm btn-light d-inline-flex align-items-center justify-content-center p-1"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="isax isax-trash" />
                      </Link>
                    </div>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
              {/* end col */}
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12 px-1">
                <div className="card border rounded mb-3">
                  <div className="card-body">
                    <div className="pricing-content mb-3">
                      <div className="mb-3">
                        <h6 className="fs-14">Standard</h6>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <h3>
                          $199
                          <span className="fs-14 fw-normal text-gray me-2">
                            /month
                          </span>
                        </h3>
                        <span className="p-1 bg-info rounded text-white">
                          Only 50 Users
                        </span>
                      </div>
                      <p className="mb-2">
                        Growing businesses managing recurring invoices &amp;
                        reports.
                      </p>
                      <Link
                        to="#"
                        className="btn btn-white border w-100 mb-3"
                      >
                        <i className="isax isax-shopping-cart me-1" /> Buy Plan
                      </Link>
                      <div className="price-hdr">
                        <h6 className="fs-14 fw-medium text-gray me-2 ms-2">
                          FEATURES
                        </h6>
                      </div>
                    </div>
                    <div className="border-bottom mt-3 mb-3">
                      <div>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          1 Business Account + 1 User
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Bulk downloads
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Multiple Price lists
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          User Activity
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Bulk edits
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Multiple Warehouses
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Online Store
                        </span>
                      </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-center">
                      <Link
                        to="#"
                        className="btn btn-sm btn-light d-inline-flex align-items-center justify-content-center p-1 me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_plans"
                      >
                        <i className="isax isax-edit" />
                      </Link>
                      <Link
                        to="#"
                        className="btn btn-sm btn-light d-inline-flex align-items-center justify-content-center p-1"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="isax isax-trash" />
                      </Link>
                    </div>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
              {/* end col */}
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12 px-0">
                <div className="card border rounded mb-3">
                  <div className="card-body">
                    <div className="pricing-content mb-3">
                      <div className="mb-3">
                        <h6 className="fs-14">Business</h6>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <h3>
                          $299
                          <span className="fs-14 fw-normal text-gray me-2">
                            /month
                          </span>
                        </h3>
                        <span className="p-1 bg-info rounded text-white">
                          Only 75 Users
                        </span>
                      </div>
                      <p className="mb-2">
                        Best for Large sales teams requiring automation &amp;
                        integrations.
                      </p>
                      <Link
                        to="#"
                        className="btn btn-white border w-100 mb-3"
                      >
                        <i className="isax isax-shopping-cart me-1" /> Buy Plan
                      </Link>
                      <div className="price-hdr">
                        <h6 className="fs-14 fw-medium text-gray me-2 ms-2">
                          FEATURES
                        </h6>
                      </div>
                    </div>
                    <div className="border-bottom mt-3 mb-3">
                      <div>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          POS Billing
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Batch &amp; Expiry
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Serial Number/ IMEI Tracking
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Subscription/ Recurring
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Product Grouping
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Additional CESS
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Bank Reconciliation
                        </span>
                      </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-center">
                      <Link
                        to="#"
                        className="btn btn-sm btn-light d-inline-flex align-items-center justify-content-center p-1 me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_plans"
                      >
                        <i className="isax isax-edit" />
                      </Link>
                      <Link
                        to="#"
                        className="btn btn-sm btn-light d-inline-flex align-items-center justify-content-center p-1"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="isax isax-trash" />
                      </Link>
                    </div>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
              {/* end col */}
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12 px-1">
                <div className="card border rounded mb-3">
                  <div className="card-body">
                    <div className="pricing-content mb-3">
                      <div className="mb-3">
                        <h6 className="fs-14">Enterprice</h6>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <h3>
                          $399
                          <span className="fs-14 fw-normal text-gray me-2">
                            /month
                          </span>
                        </h3>
                        <span className="p-1 bg-info rounded text-white">
                          Unlimited
                        </span>
                      </div>
                      <p className="mb-2">
                        Enterprises with AI insights &amp; advanced workflows.
                      </p>
                      <Link
                        to="#"
                        className="btn btn-white border w-100 mb-3"
                      >
                        <i className="isax isax-shopping-cart me-1" /> Buy Plan
                      </Link>
                      <div className="price-hdr">
                        <h6 className="fs-14 fw-medium text-gray me-2 ms-2">
                          FEATURES
                        </h6>
                      </div>
                    </div>
                    <div className="border-bottom mt-3 mb-3">
                      <div>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Add Custom Features
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Custom Column Linking
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Multi Businesses / Branches
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Online Store
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Shiprocket Integration
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Multiple Users
                        </span>
                        <span className="text-dark d-flex align-items-center mb-3">
                          <i className="isax isax-tick-circle text-success me-2" />
                          Multiple Warehouses
                        </span>
                      </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-center">
                      <Link
                        to="#"
                        className="btn btn-sm btn-light d-inline-flex align-items-center justify-content-center p-1 me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#edit_plans"
                      >
                        <i className="isax isax-edit" />
                      </Link>
                      <Link
                        to="#"
                        className="btn btn-sm btn-light d-inline-flex align-items-center justify-content-center p-1"
                        data-bs-toggle="modal"
                        data-bs-target="#delete_modal"
                      >
                        <i className="isax isax-trash" />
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
          {/* End Pricing */}
        </div>
        {/* End Container */}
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

    <PackagesModal />
    </>
  );
};

export default PackagesGrid;
