import { Link } from "react-router"
import { all_routes } from "../../../router/all_routes"


const RewardPointsDetails = () => {
  return (
   <>
  {/* ========================
			Start Page Content
		========================= */}
  <div className="page-wrapper">
    <div className="content content-two">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <div className="mb-3">
            <h6 className="fs-16 fw-semibold">
              <Link to={all_routes.rewardpoints}>
                <i className="isax isax-arrow-left fs-16 me-2" />
                Reward Points
              </Link>
            </h6>
          </div>
          <div className="card bg-light position-relative overflow-hidden">
            <div className="card-body position-relative z-1">
              <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-3">
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                  <div className="avatar avatar-xxl rounded-circle flex-shrink-0">
                    <img
                      src="assets/img/users/user-08.jpg"
                      alt="user-01"
                      className="img-fluid rounded-circle border border-white border-2"
                    />
                  </div>
                  <div className="">
                    <p className="text-primary fs-14 fw-medium mb-1">
                      Cl-12345{" "}
                      <span className="badge badge-soft-success d-inline-flex align-items-center ms-1">
                        Active <i className="isax isax-tick-circle ms-1" />
                      </span>
                    </p>
                    <h6 className="mb-2">
                      {" "}
                      Robert George{" "}
                      <img
                        src="assets/img/icons/confirme.svg"
                        alt="confirme"
                        className="ms-1"
                      />
                    </h6>
                    <p className="fs-14 fw-regular">
                      <i className="isax isax-location fs-14 me-1 text-gray-9" />{" "}
                      4712 Cherry Ridge Drive Rochester, NY 14620.
                    </p>
                  </div>
                </div>
                <Link
                  to="#"
                  className="btn btn-outline-white border border-1 border-grey border-sm bg-white"
                >
                  <i className="isax isax-edit-2 fs-13 fw-semibold text-dark me-1" />{" "}
                  Edit Profile{" "}
                </Link>
              </div>
              <div className="card border-0 shadow shadow-none mb-0 bg-white">
                <div className="card-body border-0 shadow shadow-none">
                  <ul className="d-flex justify-content-between align-items-center flex-wrap gap-2 p-0 m-0 list-unstyled">
                    <li>
                      <h6 className="mb-1 fs-14 fw-semibold">
                        {" "}
                        <i className="isax isax-sms fs-14 me-2" />
                        Email Address
                      </h6>
                      <p> john@example.com </p>
                    </li>
                    <li>
                      <h6 className="mb-1 fs-14 fw-semibold">
                        {" "}
                        <i className="isax isax-call fs-14 me-2" />
                        Phone
                      </h6>
                      <p> +158578 54840 </p>
                    </li>
                    <li>
                      <h6 className="mb-1 fs-14 fw-semibold">
                        {" "}
                        <i className="isax isax-building fs-14 me-2" />
                        Total Points
                      </h6>
                      <p> 1200</p>
                    </li>
                    <li>
                      <h6 className="mb-1 fs-14 fw-semibold">
                        {" "}
                        <i className="isax isax-building fs-14 me-2" />
                        Points Used
                      </h6>
                      <p className="d-flex align-items-center"> 45</p>
                    </li>
                    <li>
                      <h6 className="mb-1 fs-14 fw-semibold">
                        {" "}
                        <i className="isax isax-global fs-14 me-2" />
                        Points Available
                      </h6>
                      <p className="d-flex align-items-center"> 700</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* end card body */}
            <img
              src="assets/img/icons/elements-01.svg"
              alt="elements-01"
              className="img-fluid customer-details-bg"
            />
          </div>
          <div className="card mb-0">
            <div className="card-body">
              <h6 className="mb-3 pb-3 border-bottom">Reward Points</h6>
              <div className="table-responsive">
                <table className="table table-nowrap border">
                  <thead className="thead-light">
                    <tr>
                      <th>Transaction Date</th>
                      <th>Description</th>
                      <th>Points Earned</th>
                      <th>Points Used</th>
                      <th>Balance Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>22 Feb 2025</td>
                      <td>Purchasing Products</td>
                      <td>+300</td>
                      <td>-</td>
                      <td>700</td>
                    </tr>
                    <tr>
                      <td>07 Feb 2025</td>
                      <td>Redemption on Checkout</td>
                      <td>-</td>
                      <td className="text-danger">-100</td>
                      <td>400</td>
                    </tr>
                    <tr>
                      <td>30 Jan 2025</td>
                      <td>Purchasing Products</td>
                      <td>+100</td>
                      <td>-</td>
                      <td>500</td>
                    </tr>
                    <tr>
                      <td>17 Jan 2025</td>
                      <td>Purchasing Products</td>
                      <td>+200</td>
                      <td>-</td>
                      <td>400</td>
                    </tr>
                    <tr>
                      <td>02 Dec 2024</td>
                      <td>Redemption on Checkout</td>
                      <td>-</td>
                      <td className="text-danger">-100</td>
                      <td>200</td>
                    </tr>
                    <tr>
                      <td>30 Nov 2024</td>
                      <td>Purchasing Products</td>
                      <td>+100</td>
                      <td>-</td>
                      <td>300</td>
                    </tr>
                    <tr>
                      <td>07 Aug 2024</td>
                      <td>Signup Bonus</td>
                      <td>+200</td>
                      <td>-</td>
                      <td>200</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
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
    {/* Start Footer*/}
  </div>
  {/* ========================
			Start Page Content
		========================= */}
</>

  )
}

export default RewardPointsDetails