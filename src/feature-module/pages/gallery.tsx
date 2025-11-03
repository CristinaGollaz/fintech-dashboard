import React from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";

import Lightbox from "yet-another-react-lightbox";

const Gallery = () => {
    const [open1, setOpen1] = React.useState(false);
      const [open2, setOpen2] = React.useState(false);
      const [open3, setOpen3] = React.useState(false);
      const [open4, setOpen4] = React.useState(false);
      const [open5, setOpen5] = React.useState(false);
      const [open6, setOpen6] = React.useState(false);
      const [open7, setOpen7] = React.useState(false);
      const [open8, setOpen8] = React.useState(false);
      const [open9, setOpen9] = React.useState(false);
      const [open10, setOpen10] = React.useState(false);
      const [open11, setOpen11] = React.useState(false);
      const [open12, setOpen12] = React.useState(false);
      const [open13, setOpen13] = React.useState(false);
      const [open14, setOpen14] = React.useState(false);
      const [open15, setOpen15] = React.useState(false);

      // Gallery images array for lightbox
      const galleryImages = [
        "/assets/img/gallery/gallery-01.png",
        "/assets/img/gallery/gallery-02.png",
        "/assets/img/gallery/gallery-03.png",
        "/assets/img/gallery/gallery-04.png",
        "/assets/img/gallery/gallery-05.png",
        "/assets/img/gallery/gallery-06.png",
        "/assets/img/gallery/gallery-07.png",
        "/assets/img/gallery/gallery-08.png",
        "/assets/img/gallery/gallery-09.png",
        "/assets/img/gallery/gallery-10.png",
        "/assets/img/gallery/gallery-11.png",
        "/assets/img/gallery/gallery-12.png",
        "/assets/img/gallery/gallery-13.png",
        "/assets/img/gallery/gallery-14.png",
        "/assets/img/gallery/gallery-15.png",
      ];

      const slides = galleryImages.map(src => ({ src }));

  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content content-two">
          {/* start row */}
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div className="mb-3 border-bottom pb-3">
                <h6 className="mb-0">Gallery</h6>
              </div>
              <div className="card mb-0">
                <div className="card-body pb-0">
                  <div className="row row-cols-2 row-cols-sm-4 row-cols-md-5">
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen1(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-01.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open1}
                            close={() => setOpen1(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen2(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-02.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open2}
                            close={() => setOpen2(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen3(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-03.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open3}
                            close={() => setOpen3(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen4(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-04.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open4}
                            close={() => setOpen4(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen5(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-05.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open5}
                            close={() => setOpen5(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen6(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-06.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open6}
                            close={() => setOpen6(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen7(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-07.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open7}
                            close={() => setOpen7(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen8(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-08.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open8}
                            close={() => setOpen8(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen9(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-09.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open9}
                            close={() => setOpen9(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen10(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-10.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open10}
                            close={() => setOpen10(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen11(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-11.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open11}
                            close={() => setOpen11(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen12(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-12.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open12}
                            close={() => setOpen12(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen13(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-13.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open13}
                            close={() => setOpen13(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen14(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-14.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open14}
                            close={() => setOpen14(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                    <div className="col mb-3">
                      <Link
                        to="#" onClick={() => setOpen15(true)}
                        data-fancybox="gallery"
                        className="gallery-item"
                      >
                        <ImageWithBasePath
                          src="assets/img/gallery/gallery-15.png"
                          className="rounded"
                          alt="img"
                        />
                      </Link>
                      <Lightbox
                            open={open15}
                            close={() => setOpen15(false)}
                            slides={slides}
                        />
                    </div>{" "}
                    {/* end col */}
                  </div>{" "}
                  {/* end row */}
                </div>{" "}
                {/* end card-body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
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

export default Gallery;
