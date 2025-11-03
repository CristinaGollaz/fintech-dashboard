
import ImageWithBasePath from "../../core/imageWithBasePath";
import { Link } from "react-router";
import { all_routes } from "../router/all_routes";

const GeneralInvoice1 = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      {/* Start Content */}
      <div className="content p-4">
        {/* start row */}
        <div className="row">
          <div className="col-md-10 mx-auto">
            <div className="mb-3">
              <h6>
                <Link to={all_routes.invoiceTemplates}>
                  <i className="isax isax-arrow-left me-1" />
                  Back
                </Link>
              </h6>
            </div>
            <div>
              <div className="d-flex align-items-center justify-content-between border-bottom flex-wrap row-gap-3 mb-3 pb-3">
                <div>
                  <div className="mb-1">
                    <ImageWithBasePath src="assets/img/invoice-logo.svg" alt="User Img" />
                  </div>
                  <p>Original For Recipient</p>
                </div>
                <div>
                  <h5 className="mb-1">TAX INVOICE</h5>
                  <div className="d-flex align-items-center">
                    <p className="mb-0 me-3">
                      Date : <span className="text-dark"> 05/12/2024</span>
                    </p>
                    <p>
                      Invoice No : <span className="text-dark"> INV 00001</span>
                    </p>
                  </div>
                </div>
              </div>
              {/* start row */}
              <div className="row">
                <div className="col-lg-7">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <h6 className="fs-16 text-primary mb-2">
                          Invoice To :
                        </h6>
                        <div>
                          <p className="mb-0 text-dark">Walter Roberson</p>
                          <p className="mb-0 text-dark">
                            299 Star Trek Drive, Panama City, <br /> Florida,
                            32405, USA.
                          </p>
                          <p className="mb-0 text-dark">walter@gmail.com</p>
                          <p className="mb-0 text-dark">+45 5421 4523</p>
                        </div>
                      </div>
                    </div>{" "}
                    {/* end col */}
                    <div className="col-md-6">
                      <div className="mb-3">
                        <h6 className="fs-16 text-primary mb-2">Pay To :</h6>
                        <div>
                          <p className="mb-0 text-dark">Lowell H. Dominguez</p>
                          <p className="mb-0 text-dark">
                            84 Spilman Street, London <br /> United King
                          </p>
                          <p className="mb-0 text-dark">domlowell@gmail.com</p>
                          <p className="mb-0 text-dark">+45 5421 2154</p>
                        </div>
                      </div>
                    </div>{" "}
                    {/* end col */}
                  </div>{" "}
                  {/* end row */}
                </div>{" "}
                {/* end col */}
                <div className="col-lg-5">
                  <div className="mb-3">
                    <h6 className="fs-16 text-primary mb-2">
                      Dreamstechnologies
                    </h6>
                    <div>
                      <p className="mb-1">
                        GST IN :{" "}
                        <span className="text-dark"> 22AABCU9603R1ZX</span>
                      </p>
                      <p className="mb-1">
                        Address :{" "}
                        <span className="text-dark">
                          {" "}
                          15 Hodges Mews, High Wycombe HP12 3JL, United Kingdom
                        </span>
                      </p>
                      <p className="mb-0">
                        Mobile :{" "}
                        <span className="text-dark"> +91 98765 43210</span>
                      </p>
                    </div>
                  </div>
                </div>{" "}
                {/* end col */}
              </div>
              {/* end row */}
              <div className="table-responsive">
                <table className="table">
                  <thead className="thead-light">
                    <tr>
                      <th>#</th>
                      <th>Item</th>
                      <th>Tax Value</th>
                      <th>Qty</th>
                      <th>Price</th>
                      <th className="text-end">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="text-dark">1</td>
                      <td className="text-dark">Website Design</td>
                      <td className="text-dark">
                        Four plus web pages design and two rivision
                      </td>
                      <td className="text-dark">1</td>
                      <td className="text-dark">$350</td>
                      <td className="text-dark text-end">$350</td>
                    </tr>
                    <tr>
                      <td className="text-dark">2</td>
                      <td className="text-dark">Web Development</td>
                      <td className="text-dark">Dynamic frontend design</td>
                      <td className="text-dark">1</td>
                      <td className="text-dark">$600</td>
                      <td className="text-dark text-end">$600</td>
                    </tr>
                    <tr>
                      <td className="text-dark">3</td>
                      <td className="text-dark">App Development</td>
                      <td className="text-dark">Android and Ios App design</td>
                      <td className="text-dark">2</td>
                      <td className="text-dark">$200</td>
                      <td className="text-dark text-end">$400</td>
                    </tr>
                    <tr>
                      <td className="text-dark">4</td>
                      <td className="text-dark">Digital Marketing</td>
                      <td className="text-dark">
                        Facebook and instagram marketing
                      </td>
                      <td className="text-dark">3</td>
                      <td className="text-dark">$100</td>
                      <td className="text-dark text-end">$300</td>
                    </tr>
                    <tr>
                      <td colSpan={3} className="border-0" />
                      <td colSpan={2} className="text-dark fw-medium border-0">
                        Taxable Amount
                      </td>
                      <td className="text-dark text-end fw-medium border-0">
                        $1650.00
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={3} />
                      <td colSpan={2} className="text-dark fw-medium">
                        IGST 18.0%
                      </td>
                      <td className="text-dark text-end fw-medium">$165.00</td>
                    </tr>
                    <tr>
                      <td colSpan={3} className="text-dark">
                        Total Items / Qty : 4 / 4.00
                      </td>
                      <td colSpan={2} className="text-dark fw-medium">
                        <h6>Total</h6>
                      </td>
                      <td className="text-dark text-end fw-medium">
                        <h6>$1,815.00</h6>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="py-3 border-bottom mb-3">
                <p className="text-dark">
                  Total amount ( in words): One Thousand Eight Hundred Fifteen
                  Dollars Only.
                </p>
              </div>
              <div className="d-flex align-items-center justify-content-between flex-wrap border-bottom mb-3">
                <div className="mb-3">
                  <h6 className="mb-2">Bank Details</h6>
                  <div>
                    <p className="mb-1">
                      Bank Name : <span className="text-dark">YES Bank</span>
                    </p>
                    <p className="mb-1">
                      Account # :{" "}
                      <span className="text-dark">6677889944551</span>
                    </p>
                    <p className="mb-1">
                      IFSC : <span className="text-dark">YESBBIN4567</span>
                    </p>
                    <p className="mb-0">
                      BRANCH : <span className="text-dark">RS Puram</span>
                    </p>
                  </div>
                </div>
                <div className="text-center mb-3">
                  <p className="mb-1">For Dreamstechnologies</p>
                  <span>
                    <ImageWithBasePath src="assets/img/icons/sign-01.png" alt="User Img" />
                  </span>
                </div>
              </div>
              <div className="border-bottom mb-3 pb-3">
                <h6 className="mb-2">Terms &amp; Conditions : </h6>
                <p className="mb-1">
                  1. Goods Once sold cannot be taken back or exchanged.
                </p>
                <p>
                  2. We are not the manufactures, company will stand for
                  warrenty as per their terms and conditions.
                </p>
              </div>
              <div className="border-bottom pb-3">
                <p>Thanks for your Business</p>
              </div>
            </div>
          </div>{" "}
          {/* end col */}
        </div>
        {/* end row */}
      </div>
      {/* End Content */}
      {/* ========================
			End Page Content
		========================= */}
    </>
  );
};

export default GeneralInvoice1;
