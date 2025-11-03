
import ImageWithBasePath from '../../core/imageWithBasePath'
import { all_routes } from '../router/all_routes'
import { Link } from 'react-router'

const GeneralInvoice5 = () => {
  return (
    <>
  {/* ========================
			Start Page Content
		========================= */}
        <div className="bg-dark">
            <div className="content invoice-dark p-4">
                {/* start row */}
                <div className="row">
                <div className="col-md-10 mx-auto">
                    <div className="mb-3">
                    <h6>
                        <Link to={all_routes.invoiceTemplates} className="text-white">
                        <i className="isax isax-arrow-left me-1" />
                        Back
                        </Link>
                    </h6>
                    </div>
                    <div>
                    <div className="d-flex align-items-center justify-content-between bg-gray-9 p-3 rounded flex-wrap row-gap-3 mb-3">
                        <div>
                        <div className="mb-1">
                            <ImageWithBasePath src="assets/img/invoice-logo-white.svg" alt="User Img" />
                        </div>
                        </div>
                        <div>
                        <h5 className="mb-1">TAX INVOICE</h5>
                        <p>Original For Recipient</p>
                        </div>
                    </div>
                    <div className="border-bottom mb-3">
                        <h6 className="mb-2 fs-16">Dreamstechnologies</h6>
                        {/* start row */}
                        <div className="row">
                        <div className="col-lg-4">
                            {/* start row */}
                            <div className="row">
                            <div className="col-md-6">
                                <div className="mb-2">
                                <span className="d-block mb-1">GST IN :</span>
                                <p className="text-dark">22AABCU9603R1ZX</p>
                                </div>
                            </div>{" "}
                            {/* end col */}
                            <div className="col-md-6">
                                <div className="mb-2">
                                <span className="d-block mb-1">Mobile :</span>
                                <p className="text-dark">+91 98765 43210</p>
                                </div>
                            </div>{" "}
                            {/* end col */}
                            </div>
                            {/* end row */}
                        </div>{" "}
                        {/* end col */}
                        <div className="col-lg-8">
                            <div className="text-lg-end mb-2">
                            <p className="mb-1">
                                Invoice No: <span className="text-dark">INV 00001</span>
                            </p>
                            <p className="mb-1">
                                Date: <span className="text-dark">05/12/2024</span>
                            </p>
                            </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-12">
                            <div className="mb-3">
                            <span className="d-block mb-1">Address :</span>
                            <p className="text-dark">
                                15 Hodges Mews, High Wycombe HP12 3JL, United Kingdom.
                            </p>
                            </div>
                        </div>{" "}
                        {/* end col */}
                        </div>
                        {/* end row */}
                    </div>
                    {/* start row */}
                    <div className="row">
                        <div className="col-md-6">
                        <div className="mb-3">
                            <h6 className="fs-16 text-gray-5 mb-2">Invoice To :</h6>
                            <div>
                            <p className="mb-0 text-dark">Walter Roberson</p>
                            <p className="mb-0 text-dark">
                                299 Star Trek Drive, Panama City, Florida, 32405, USA.
                            </p>
                            <p className="mb-0 text-dark">walter@gmail.com</p>
                            <p className="mb-0 text-dark">+45 5421 4523</p>
                            </div>
                        </div>
                        </div>{" "}
                        {/* end col */}
                        <div className="col-md-6">
                        <div className="mb-3">
                            <h6 className="fs-16 text-gray-5 mb-2">Pay To :</h6>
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
                    </div>
                    {/* end row */}
                    <div className="table-responsive mb-3">
                        <table className="table table-nowrap table-bordered table-dark">
                        <thead className="thead-dark">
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
                            <td colSpan={3} className="border-end-0">
                                <div>
                                <span>Important Note:</span>
                                <p className="text-dark">
                                    Delivery dates are not guaranteed and Seller has <br />
                                    no liability for damages that may be incurred <br />
                                    due to any delay.
                                </p>
                                </div>
                            </td>
                            <td colSpan={2} className="text-dark border-0 pe-0">
                                <div>
                                <h6 className="fs-14 fw-medium mb-2 pb-2 border-bottom pb-2">
                                    Taxable Amount
                                </h6>
                                <h6 className="fs-14 fw-medium mb-2 border-bottom pb-2">
                                    Discount 0%
                                </h6>
                                <h6 className="fs-14 fw-medium mb-0">IGST 18.0%</h6>
                                </div>
                            </td>
                            <td className="text-dark text-end fw-medium border-start-0 ps-0">
                                <div>
                                <h6 className="fs-14 fw-medium mb-2 border-bottom pb-2">
                                    $1650.00
                                </h6>
                                <h6 className="fs-14 fw-medium mb-2 border-bottom pb-2">
                                    + $0.00
                                </h6>
                                <h6 className="fs-14 fw-medium mb-0">$165.00</h6>
                                </div>
                            </td>
                            </tr>
                            <tr>
                            <td colSpan={3} className="text-dark border-end-0">
                                Total Items / Qty : 4 / 4.00
                            </td>
                            <td
                                colSpan={2}
                                className="text-dark fw-medium border-end-0 border-start-0"
                            >
                                <h6>Total</h6>
                            </td>
                            <td className="text-dark text-end fw-medium border-start-0">
                                <h6>$1,815.00</h6>
                            </td>
                            </tr>
                            <tr>
                            <td colSpan={6}>
                                Total amount ( in words): One Thousand Eight Hundred Fifteen
                                Dollars Only.
                            </td>
                            </tr>
                        </tbody>
                        </table>{" "}
                        {/* end table */}
                    </div>
                    <div className="d-flex align-items-center justify-content-between flex-wrap border-bottom mb-3">
                        <div className="mb-3">
                        <h6 className="mb-2">Payment Info :</h6>
                        <div>
                            <p className="mb-1">
                            Debit Card :{" "}
                            <span className="text-dark">465 *************645</span>
                            </p>
                            <p className="mb-1">
                            Amount : <span className="text-dark">$1,815</span>
                            </p>
                        </div>
                        </div>
                        <div className="text-center mb-3">
                        <p className="mb-1">For Dreamstechnologies</p>
                        <span>
                            <ImageWithBasePath src="assets/img/icons/sign-white.png" alt="User Img" />
                        </span>
                        </div>
                    </div>
                    <div className="border-bottom mb-3 pb-3">
                        <h6 className="mb-2">Terms &amp; Conditions : </h6>
                        <p className="mb-1">
                        1. Goods Once sold cannot be taken back or exchanged.
                        </p>
                        <p>
                        2. We are not the manufactures, company will stand for warrenty as
                        per their terms and conditions.
                        </p>
                    </div>
                    <div className="border-bottom pb-3 text-center">
                        <p>Thanks for your Business</p>
                    </div>
                    </div>
                </div>{" "}
                {/* end col */}
                </div>
                {/* end row */}
            </div>
        </div>
  {/* ========================
			End Page Content
		========================= */}
</>

  )
}

export default GeneralInvoice5
