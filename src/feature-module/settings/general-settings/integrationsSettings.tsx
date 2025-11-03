import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { all_routes } from "../../router/all_routes";

const IntegrationsSettings = () => {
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
            <div className="col-lg-12">
              {/* start row */}
              <div className=" row settings-wrapper d-flex">
               <SettingsSidebar/>
                {/* end col */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3 pb-3 border-bottom">
                    <h6 className="fw-bold mb-0">Integrations</h6>
                  </div>
                  {/* start row */}
                  <div className="row">
                    <div className="col-md-6">
                      <div className="card shadow-none">
                        <div className="card-body">
                          <div className="d-flex align-items-center border-0 mb-3 pb-0">
                            <div className="d-flex align-items-center">
                              <span className="avatar avatar-lg p-2 bg-light rounded flex-shrink-0 me-2">
                                <ImageWithBasePath
                                  src="assets/img/icons/mail-icon.svg"
                                  alt="Img"
                                />
                              </span>
                              <p className="fw-medium text-gray-9">Gmail</p>
                            </div>
                          </div>
                          <p>
                            Send invoices, payment reminders and customer
                            communication directly{" "}
                          </p>
                        </div>{" "}
                        {/* end card body */}
                        <div className="card-footer bg-light d-flex align-items-center justify-content-between ">
                          <Link
                            className="btn btn-sm btn-dark rounded-2 p-1"
                            to="#"
                            data-bs-toggle="modal"
                            data-bs-target="#delete_modal"
                          >
                            <i className="isax isax-trash" />
                          </Link>
                          <div className="form-check form-switch">
                            <input
                              className="form-check-input m-0"
                              type="checkbox"
                              defaultChecked
                            />
                          </div>
                        </div>{" "}
                        {/* end card footer */}
                      </div>{" "}
                      {/* end card */}
                    </div>{" "}
                    {/* end col */}
                    <div className="col-md-6">
                      <div className="card shadow-none">
                        <div className="card-body">
                          <div className="d-flex align-items-center border-0 mb-3 pb-0">
                            <div className="d-flex align-items-center">
                              <span className="avatar avatar-lg p-2 bg-light rounded flex-shrink-0 me-2">
                                <ImageWithBasePath
                                  src="assets/img/icons/calender-icon.svg"
                                  alt="Img"
                                />
                              </span>
                              <p className="fw-medium text-gray-9">
                                Google Calendar
                              </p>
                            </div>
                          </div>
                          <p>
                            Automatically schedule invoice due dates and set up
                            payment follow-up.
                          </p>
                        </div>{" "}
                        {/* end card body */}
                        <div className="card-footer bg-light d-flex align-items-center justify-content-between ">
                          <Link
                            className="btn btn-sm btn-dark rounded-2 p-1"
                            to="#"
                            data-bs-toggle="modal"
                            data-bs-target="#delete_modal"
                          >
                            <i className="isax isax-trash" />
                          </Link>
                          <div className="form-check form-switch">
                            <input
                              className="form-check-input m-0"
                              type="checkbox"
                              defaultChecked
                            />
                          </div>
                        </div>{" "}
                        {/* end card footer */}
                      </div>{" "}
                      {/* end card */}
                    </div>{" "}
                    {/* end col */}
                  </div>
                  {/* end row */}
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
      {/* Start Delete Modal  */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
              </div>
              <h6 className="mb-1">Delete</h6>
              <p className="mb-3">Are you sure, you want to delete?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link
                  to={all_routes.integrationsSettings}
                  className="btn btn-primary"
                >
                  Yes, Delete
                </Link>
              </div>
            </div>
            {/* End modal body */}
          </div>
          {/* End modal content */}
        </div>
        {/* End modal dialog */}
      </div>
      {/* End Delete Modal  */}
    </>
  );
};

export default IntegrationsSettings;
