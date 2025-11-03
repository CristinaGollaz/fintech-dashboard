import { Link } from "react-router";
import { city, country, Currency, state } from "../../core/common/selectOption";
import CommonSelect from "../../core/common/common-select/commonSelect";
import { all_routes } from "../router/all_routes";
import ImageWithBasePath from "../../core/imageWithBasePath";

const EditCustomer = () => {
  return (
    <>
      {/* ========================
        Start Page Content
      ========================= */}
      <div className="page-wrapper">
        <div className="content">
          {/* start row */}
          <div className="row">
            <div className="col-md-10 mx-auto">
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h6>
                    <Link to={all_routes.customers}>
                      <i className="isax isax-arrow-left me-2" />
                      Customer
                    </Link>
                  </h6>
                  <Link
                    to="#"
                    className="btn btn-outline-white d-inline-flex align-items-center"
                  >
                    <i className="isax isax-eye me-1" />
                    Preview
                  </Link>
                </div>
                <div className="card">
                  <div className="card-body">
                    <h6 className="mb-3">Basic Details</h6>
                    <form>
                      <div className="mb-3">
                        <span className="text-gray-9 fw-bold mb-2 d-flex">
                          Project Image <span className="text-danger">*</span>
                        </span>
                        <div className="d-flex align-items-center">
                          <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                            <div className="position-relative d-flex align-items-center">
                              <ImageWithBasePath
                                src="assets/img/profiles/avatar-16.jpg"
                                className="avatar avatar-xl "
                                alt=""
                              />
                              <Link
                                to="#"
                                className="rounded-trash trash-top d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-trash" />
                              </Link>
                            </div>
                          </div>
                          <div className="d-inline-flex flex-column align-items-start">
                            <div className="drag-upload-btn btn btn-sm btn-primary position-relative mb-2">
                              <i className="isax isax-image me-1" />
                              Upload Image
                              <input
                                type="file"
                                className="form-control image-sign"
                                multiple
                              />
                            </div>
                            <span className="text-gray-9">
                              JPG or PNG format, not exceeding 5MB.
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="row gx-3">
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Name <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="Mitchel Johnson"
                            />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Email <span className="text-danger">*</span>
                            </label>
                            <input
                              type="email"
                              className="form-control"
                              defaultValue="mitchel@example.com"
                            />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Phone Number{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="+1 9876543210"
                            />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Currency</label>
                            <CommonSelect
                              options={Currency}
                              className="select"
                              defaultValue={Currency[1]}
                            />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Website</label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="https://www.example.com"
                            />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Notes</label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="Ensure all details are accurate."
                            />
                          </div>
                        </div>
                      </div>
                      <div className="border-top my-2">
                        <div className="row gx-5">
                          <div className="col-md-6 ">
                            <h6 className="mb-3 pt-4">Billing Address</h6>
                            <div className="row">
                              <div className="col-12">
                                <div className="mb-3">
                                  <label className="form-label">Name</label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="Mitchel Johnson"
                                  />
                                </div>
                              </div>
                              <div className="col-12">
                                <div className="mb-3">
                                  <label className="form-label">
                                    Address Line 1
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="1234, Sunset Boulevard"
                                  />
                                </div>
                              </div>
                              <div className="col-12">
                                <div className="mb-3">
                                  <label className="form-label">
                                    Address Line 2
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="Los Angeles, CA 900026, USA"
                                  />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="mb-3">
                                  <label className="form-label">Country</label>
                                  <CommonSelect
                                    options={country}
                                    className="select"
                                    defaultValue={country[1]}
                                  />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="mb-3">
                                  <label className="form-label">State</label>
                                  <CommonSelect
                                    options={state}
                                    className="select"
                                    defaultValue={state[1]}
                                  />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="mb-3">
                                  <label className="form-label">City</label>
                                  <CommonSelect
                                    options={city}
                                    className="select"
                                    defaultValue={city[1]}
                                  />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="mb-3">
                                  <label className="form-label">Pincode</label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue={900026}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="d-flex align-items-center justify-content-between mb-3 pt-4">
                              <h6>Shipping Address</h6>
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center text-primary text-decoration-underline fs-13"
                              >
                                <i className="isax isax-document-copy me-1" />
                                Copy From Billing
                              </Link>
                            </div>
                            <div className="row">
                              <div className="col-12">
                                <div className="mb-3">
                                  <label className="form-label">Name</label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="Mitchel Johnson"
                                  />
                                </div>
                              </div>
                              <div className="col-12">
                                <div className="mb-3">
                                  <label className="form-label">
                                    Address Line 1
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="1234, Sunset Boulevard"
                                  />
                                </div>
                              </div>
                              <div className="col-12">
                                <div className="mb-3">
                                  <label className="form-label">
                                    Address Line 2
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="Los Angeles, CA 900026, USA"
                                  />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="mb-3">
                                  <label className="form-label">Country</label>
                                  <CommonSelect
                                    options={country}
                                    className="select"
                                    defaultValue={country[0]}
                                  />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="mb-3">
                                  <label className="form-label">State</label>
                                  <CommonSelect
                                    options={state}
                                    className="select"
                                    defaultValue={state[0]}
                                  />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="mb-3">
                                  <label className="form-label">City</label>
                                  <CommonSelect
                                    options={city}
                                    className="select"
                                    defaultValue={city[0]}
                                  />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="mb-3">
                                  <label className="form-label">Pincode</label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue={900026}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="border-top my-2">
                        <h6 className="mb-3 pt-4">Banking Details</h6>
                        <div className="row gx-3">
                          <div className="col-lg-4 col-md-6">
                            <div className="mb-3">
                              <label className="form-label">Bank Name</label>
                              <input
                                type="text"
                                className="form-control"
                                defaultValue="ABCD International Bank"
                              />
                            </div>
                          </div>
                          <div className="col-lg-4 col-md-6">
                            <div className="mb-3">
                              <label className="form-label">Branch</label>
                              <input
                                type="text"
                                className="form-control"
                                defaultValue="MNOP Branch"
                              />
                            </div>
                          </div>
                          <div className="col-lg-4 col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Account Holder
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                defaultValue="Mitchel Johnson"
                              />
                            </div>
                          </div>
                          <div className="col-lg-4 col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Account Number
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                defaultValue={988722543618}
                              />
                            </div>
                          </div>
                          <div className="col-lg-4 col-md-6">
                            <div className="mb-3">
                              <label className="form-label">IFSC</label>
                              <input
                                type="text"
                                className="form-control"
                                defaultValue="ABCD00001234"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between pt-4 border-top">
                        <button type="button" className="btn btn-outline-white">
                          Cancel
                        </button>
                        <button type="button" className="btn btn-primary">
                          Save Changes
                        </button>
                      </div>
                    </form>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
            </div>
            {/* end col */}
          </div>
          {/* end row */}
        </div>
        {/* Footer Start */}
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
        {/* Footer End */}
        {/* Start Footer */}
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
        {/* End Footer */}
      </div>
      {/* ========================
        End Page Content
      ========================= */}
    </>
  );
};

export default EditCustomer;
