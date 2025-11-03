
import ImageWithBasePath from "../../core/imageWithBasePath";

const InvoiceMedical = () => {
  return (
    <>
      {/* start row */}
      <div className="content p-4">
        {/* start row */}
        <div className="row">
          <div className="col-md-10 mx-auto">
            <div>
              <div className="bg-primary-gradient p-1 mb-3 w-100"></div>
              <div className="d-flex align-items-start justify-content-between flex-wrap pb-3 overflow-hidden">
                <div>
                  <h1 className="mb-1 text-primary fs-48">TAX INVOICE</h1>
                  <div className="d-inline-block inv-medical position-relative">
                    <p className="mb-0 text-white">
                      Address : 15 Hodges Mews, High Wycombe HP12 3JL, United
                      Kingdom.
                    </p>
                    <span className="position-absolute end-0 top-0">
                      <ImageWithBasePath src="assets/img/bg/inv-medical-bg.png" alt="bg" />
                    </span>
                  </div>
                </div>
                <div>
                  <div className="mb-1">
                    <ImageWithBasePath src="assets/img/invoice-logo.svg" alt="User Img" />
                  </div>
                  <p className="mb-1 fs-13 text-end">Original For Recipient</p>
                  <h5 className="fs-20 font-bold text-end">Dreams Medicals</h5>
                </div>
              </div>
              <div className="bg-primary-gradient p-1 mb-3 w-100"></div>
              <div className="mb-3">
                <div className="d-block bg-light p-2 ps-3">
                  <h5 className="fs-18 fw-bold">Patient Information</h5>
                </div>
                {/* start row */}
                <div className="row justify-content-between align-items-start">
                  <div className="col-lg-6">
                    <div className="d-flex align-items-center justify-content-between p-3">
                      <div>
                        <p className="mb-1 text-dark fw-medium">
                          Patient Name :
                        </p>
                        <p className="mb-1 text-dark fw-medium">
                          Patient Birth Date :
                        </p>
                        <p className="mb-1 text-dark fw-medium">
                          Insurance Billed :
                        </p>
                        <p className="mb-0 text-dark fw-medium">Patient No :</p>
                      </div>
                      <div className="text-end">
                        <p className="mb-1 text-dark fw-bold">Micle Richard</p>
                        <p className="mb-1 text-dark fw-bold">
                          32 Years Old - 22 July 1991
                        </p>
                        <p className="mb-1 text-dark fw-bold">WPS</p>
                        <p className="mb-0 text-dark fw-bold">123456789</p>
                      </div>
                    </div>
                  </div>
                  {/* end col */}
                  <div className="col-lg-6">
                    <div className="d-flex align-items-center justify-content-between p-3">
                      <div>
                        <p className="mb-1 text-dark fw-medium">Service :</p>
                        <p className="mb-1 text-dark fw-medium">Due Date :</p>
                        <p className="mb-0 text-dark fw-medium">Address :</p>
                      </div>
                      <div className="text-end">
                        <p className="mb-1 text-dark fw-bold">
                          Dental Treatment
                        </p>
                        <p className="mb-1 text-dark fw-bold">25 Jan 2024</p>
                        <p className="mb-0 text-dark fw-bold">
                          4 Balmy Beach Road, Owen Sound, Ontario, Canada
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* end col */}
                </div>
                {/* end row */}
              </div>
              <div className="table-responsive w-100">
                <table className="table">
                  <thead className="thead-light">
                    <tr>
                      <th>#</th>
                      <th>Item</th>
                      <th className="text-end">Price</th>
                      <th className="text-end">Qty</th>
                      <th className="text-end">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="text-dark">1</td>
                      <td className="text-dark">Dental Treatment</td>
                      <td className="text-dark text-end">$350</td>
                      <td className="text-dark text-end">1</td>
                      <td className="text-dark text-end">$350</td>
                    </tr>
                    <tr>
                      <td className="text-dark">2</td>
                      <td className="text-dark">Bed Charge</td>
                      <td className="text-dark text-end">$600</td>
                      <td className="text-dark text-end">1</td>
                      <td className="text-dark text-end">$600</td>
                    </tr>
                    <tr>
                      <td className="text-dark">3</td>
                      <td className="text-dark">Consultant Surgeon Fee</td>
                      <td className="text-dark text-end">$200</td>
                      <td className="text-dark text-end">2</td>
                      <td className="text-dark text-end">$400</td>
                    </tr>
                    <tr>
                      <td className="text-dark">4</td>
                      <td className="text-dark">Nursing Service Charge</td>
                      <td className="text-dark text-end">$100</td>
                      <td className="text-dark text-end">3</td>
                      <td className="text-dark text-end">$300</td>
                    </tr>
                    <tr>
                      <td className="text-dark">5</td>
                      <td className="text-dark">Medical Hospital Supply</td>
                      <td className="text-dark text-end">$100</td>
                      <td className="text-dark text-end">3</td>
                      <td className="text-dark text-end">$300</td>
                    </tr>
                    <tr>
                      <td className="text-dark">6</td>
                      <td className="text-dark">Dental Treatment</td>
                      <td className="text-dark text-end">$100</td>
                      <td className="text-dark text-end">3</td>
                      <td className="text-dark text-end">$300</td>
                    </tr>
                    <tr>
                      <td colSpan={2} className="border-0" />
                      <td
                        colSpan={2}
                        className="text-dark fw-medium border-0 text-end"
                      >
                        Taxable Amount
                      </td>
                      <td className="text-dark text-end fw-medium border-0">
                        $1650.00
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={2} />
                      <td colSpan={2} className="text-dark fw-medium text-end">
                        IGST 18.0%
                      </td>
                      <td className="text-dark text-end fw-medium">$165.00</td>
                    </tr>
                    <tr>
                      <td colSpan={2} className="text-dark">
                        Total Items / Qty : 6 / 6.00
                      </td>
                      <td colSpan={2} className="text-dark fw-medium text-end">
                        <h6>Total</h6>
                      </td>
                      <td className="text-dark text-end fw-medium">
                        <h6>$1,815.00</h6>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="py-3 border-bottom border-dark">
                <p className="text-dark text-center">
                  Total amount ( in words): One Thousand Eight Hundred Fifteen
                  Dollars Only.
                </p>
              </div>
              <div className="border-bottom border-dark p-3">
                {/* start row */}
                <div className="row">
                  <div className="col-3">
                    <h6 className="mb-2">Payment Info : </h6>
                    <p className="mb-1">Debit Card : 465 *************645</p>
                    <p>Amount : $1,815</p>
                  </div>
                  {/* end col */}
                  <div className="col-9">
                    <h6 className="mb-2">Terms &amp; Conditions : </h6>
                    <p className="mb-1">
                      1. Goods Once sold cannot be taken back or exchanged.
                    </p>
                    <p>
                      2. We are not the manufactures, company will stand for
                      warrenty as per their terms and conditions.
                    </p>
                  </div>
                  {/* end col */}
                </div>
                {/* end row */}
              </div>
              <div className="border-bottom border-dark bg-light py-3">
                <p className="text-center">Thanks for your Business</p>
              </div>
            </div>
          </div>
          {/* end col */}
        </div>
        {/* end row */}
      </div>
      {/* end row */}
    </>
  );
};

export default InvoiceMedical;
