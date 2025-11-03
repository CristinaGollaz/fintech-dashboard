import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";

const BlogDetails = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content content-two">
          {/* Page Header */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Blog Details</h6>
            </div>
          </div>
          {/* End Page Header */}
          {/* start row */}
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <h6 className="fs-16 mb-3">
                Small Businesses Automate Accounting
              </h6>
              <div className="img-sec position-relative mb-3">
                <ImageWithBasePath
                  src="assets/img/media/img-18.png"
                  className="img-fluid rounded"
                  alt="img"
                />
              </div>
              <div className="mb-3">
                <p className="mb-3">
                  Automating accounting helps small businesses save time, reduce
                  errors, and improve financial accuracy. With digital
                  invoicing, expense tracking, and automated tax calculations,
                  businesses can streamline operations without manual data
                  entry. Cloud-based accounting software allows real-time access
                  to financial data, making collaboration with accountants
                  easier. Integration with bank accounts and payment gateways
                  ensures smooth cash flow management. Automation minimizes
                  paperwork, enhances reporting, and ensures compliance with tax
                  regulations. By leveraging smart accounting tools, small
                  businesses can focus more on growth and less on bookkeeping.
                  Investing in automation is a game-changer for efficiency,
                  accuracy, and financial success.
                </p>
                <p>
                  By automating accounting processes, small businesses can
                  eliminate tedious manual tasks and increase productivity.
                  Automated invoicing ensures timely billing, while expense
                  tracking helps monitor spending and profitability. Cloud-based
                  solutions provide secure data storage, reducing the risk of
                  lost financial records. Additionally, AI-powered insights help
                  businesses make informed financial decisions. With automation,
                  tax compliance becomes easier, minimizing penalties and
                  ensuring accurate filings. Integrating accounting software
                  with payroll and inventory management further streamlines
                  operations. Businesses can also improve cash flow by setting
                  up automated payment reminders. Embracing automation leads to
                  better financial control, reduced errors, and improved
                  business efficiency.
                </p>
              </div>
              {/* start row */}
              <div className="row">
                <div className="col-lg-4 col-md-6">
                  <div className="mb-3">
                    <ImageWithBasePath
                      src="assets/img/media/img-15.png"
                      className="img-fluid rounded"
                      alt="img"
                    />
                  </div>
                </div>
                {/* end col */}
                <div className="col-lg-4 col-md-6">
                  <div className="mb-3">
                    <ImageWithBasePath
                      src="assets/img/media/img-16.png"
                      className="img-fluid rounded"
                      alt="img"
                    />
                  </div>
                </div>
                {/* end col */}
                <div className="col-lg-4 col-md-6">
                  <div className="mb-3">
                    <ImageWithBasePath
                      src="assets/img/media/img-17.png"
                      className="img-fluid rounded"
                      alt="img"
                    />
                  </div>
                </div>
                {/* end col */}
              </div>
              {/* end row */}
              <div className="mb-0">
                <p>
                  Automating accounting processes allows small businesses to
                  scale efficiently by reducing administrative workload. With
                  automated reconciliation, businesses can quickly match
                  transactions and identify discrepancies, preventing financial
                  errors. Real-time reporting offers valuable insights into
                  revenue trends, helping businesses make data-driven decisions.
                  Automated budgeting tools assist in forecasting expenses and
                  setting financial goals. Cloud-base solutions ensure data
                  accessibility from anywhere, improving collaboration between
                  teams and accountants. By integrating accounting automation
                  with CRM and sales platforms, businesses can streamline
                  operations further. Reducing manual data entry saves time and
                  money, allowing business owners to focus on strategy, customer
                  service, and growth.
                </p>
                <div className="d-flex align-items-center">
                  <h6 className="fs-14 me-2">Tag:</h6>
                  <span className="badge badge-soft-primary d-inline-flex align-items-center me-2">
                    main-pages
                    <i className="fas fa-x fs-8 ms-1" />
                  </span>
                  <span className="badge badge-soft-primary d-inline-flex align-items-center me-2">
                    accounts
                    <i className="fas fa-x fs-8 ms-1" />
                  </span>
                  <span className="badge badge-soft-primary d-inline-flex align-items-center me-2">
                    savings
                    <i className="fas fa-x fs-8 ms-1" />
                  </span>
                </div>
              </div>
            </div>
            {/* end col */}
          </div>
          {/* end row */}
        </div>
        {/* End Content */}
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
    </>
  );
};

export default BlogDetails;
