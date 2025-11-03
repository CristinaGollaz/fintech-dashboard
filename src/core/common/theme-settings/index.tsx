/* eslint-disable */


import  { useEffect } from "react";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { resetTheme, updateTheme } from "../../redux/themeSlice";
import { all_routes } from "../../../feature-module/router/all_routes";




const ThemeSettings = () => {
  const dispatch = useDispatch();
  const themeSettings = useSelector((state: any) => state.theme.themeSettings);




  useEffect(() => {
    const htmlElement: any = document.documentElement;
    Object.entries(themeSettings).forEach(([key, value]) => {
      htmlElement.setAttribute(key, value);
    });
  }, [themeSettings]);




  const handleUpdateTheme = (key: string, value: string) => {
    if (themeSettings["dir"] === "rtl" && key !== "dir") {
      dispatch(updateTheme({ dir: "ltr" }));
    }
    dispatch(updateTheme({ [key]: value }));
  };




  const handleResetTheme = () => {
    dispatch(resetTheme());
  };
  return (
    <>
      <div className="sidebar-contact ">
        <div
          className="toggle-theme"
          data-bs-toggle="offcanvas"
          data-bs-target="#theme-setting"
        >
          <i className="fa-solid fa-gear" />
        </div>
      </div>
      <div
        className="sidebar-themesettings offcanvas offcanvas-end"
        id="theme-setting"
        aria-modal="true"
        role="dialog"
      >
        <div className="offcanvas-header d-flex align-items-center justify-content-between bg-primary">
          <div>
            <h6 className="text-white mb-0">Theme Customizer</h6>
          </div>
          <Link
            to="#"
            className="close d-flex align-items-center justify-content-center"
            data-bs-dismiss="offcanvas"
          >
            <i className="isax isax-close-circle" />
          </Link>
        </div>
        <div className="themesettings-inner offcanvas-body">
          <div
            className="accordion accordion-customicon1 accordions-items-seperate"
            id="settingtheme"
          >
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button text-gray-9 fw-semibold fs-16"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#layoutsetting"
                  aria-expanded="true"
                  aria-controls="collapsecustomicon1One"
                >
                  Select Layouts{" "}
                  <i className="ti ti-circle-chevron-up ms-auto text-primary" />
                </button>
              </h2>
              <div
                id="layoutsetting"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body">
                  <div className="theme-content">
                    <div className="row gx-3">
                      <div className="col-4">
                        <div
                          className="theme-layout mb-3"
                          onClick={() =>
                            handleUpdateTheme("data-layout", "default")
                          }
                        >
                          <input
                            type="radio"
                            name="LayoutTheme"
                            id="defaultLayout"
                            defaultValue="default"
                            checked={themeSettings["data-layout"] === "default"}
                            readOnly
                          />
                          <label htmlFor="defaultLayout">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="fa-solid fa-check" />
                              </span>
                              <img
                                src="assets/img/theme/default.svg"
                                alt="img"
                              />
                            </span>
                            <span className="layout-type">Default</span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4">
                        <div
                          className="theme-layout mb-3"
                          onClick={() =>
                            handleUpdateTheme("data-layout", "single")
                          }
                        >
                          <input
                            type="radio"
                            name="LayoutTheme"
                            id="singleLayout"
                            defaultValue="single"
                            checked={themeSettings["data-layout"] === "single"}
                            readOnly
                          />
                          <label htmlFor="singleLayout">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="fa-solid fa-check" />
                              </span>
                              <img
                                src="assets/img/theme/single.svg"
                                alt="img"
                              />
                            </span>
                            <span className="layout-type">Single</span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4">
                        <div
                          className="theme-layout mb-3"
                          onClick={() =>
                            handleUpdateTheme("data-layout", "mini")
                          }
                        >
                          <input
                            type="radio"
                            name="LayoutTheme"
                            id="miniLayout"
                            defaultValue="mini"
                            checked={themeSettings["data-layout"] === "mini"}
                            readOnly
                          />
                          <label htmlFor="miniLayout">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="fa-solid fa-check" />
                              </span>
                              <img src="assets/img/theme/mini.svg" alt="img" />
                            </span>
                            <span className="layout-type">Mini</span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4">
                        <div
                          className="theme-layout mb-3"
                          onClick={() =>
                            handleUpdateTheme("data-layout", "transparent")
                          }
                        >
                          <input
                            type="radio"
                            name="LayoutTheme"
                            id="transparentLayout"
                            defaultValue="transparent"
                            checked={
                              themeSettings["data-layout"] === "transparent"
                            }
                            readOnly
                          />
                          <label htmlFor="transparentLayout">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="fa-solid fa-check" />
                              </span>
                              <img
                                src="assets/img/theme/transparent.svg"
                                alt="img"
                              />
                            </span>
                            <span className="layout-type">Transparent</span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4">
                        <div
                          className="theme-layout mb-3"
                          onClick={() =>
                            handleUpdateTheme("data-layout", "without-header")
                          }
                        >
                          <input
                            type="radio"
                            name="LayoutTheme"
                            id="without-headerLayout"
                            defaultValue="without-header"
                            checked={
                              themeSettings["data-layout"] === "without-header"
                            }
                            readOnly
                          />
                          <label htmlFor="without-headerLayout">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="fa-solid fa-check" />
                              </span>
                              <img
                                src="assets/img/theme/without-header.svg"
                                alt="img"
                              />
                            </span>
                            <span className="layout-type">Without Header</span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4">
                        <Link to={all_routes.adminDashboard}
                          className="theme-layout mb-3"
                          onClick={() =>
                            handleUpdateTheme("dir", "rtl")
                          }
                        >
                          <input
                            type="radio"
                            name="LayoutTheme"
                            id="rtl"
                            checked={
                              themeSettings["dir"] === "rtl"
                            }
                            readOnly
                          />
                          <label htmlFor="rtl">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="fa-solid fa-check" />
                              </span>
                              <img
                                src="assets/img/theme/rtl.svg"
                                alt="img"
                              />
                            </span>
                            <span className="layout-type">RTL</span>
                          </label>
                        </Link>
                      </div>
                     
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button text-gray-9 fw-semibold fs-16"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#sidebarsetting"
                  aria-expanded="true"
                >
                  Layout Width{" "}
                  <i className="ti ti-circle-chevron-up ms-auto text-primary" />
                </button>
              </h2>
              <div
                id="sidebarsetting"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body">
                  <div className="theme-content">
                    <div className="d-flex align-items-center">
                      <div
                        className="theme-width m-1 me-2"
                        onClick={() => handleUpdateTheme("data-width", "fluid")}
                      >
                        <input
                          type="radio"
                          name="width"
                          id="fluidWidth"
                          defaultValue="fluid"
                          checked={themeSettings["data-width"] === "fluid"}
                          readOnly
                        />
                        <label
                          htmlFor="fluidWidth"
                          className="d-flex align-items-center rounded fs-12"
                        >
                          <i className="isax isax-row-vertical me-1" />
                          Fluid Layout
                        </label>
                      </div>
                      <div
                        className="theme-width m-1"
                        onClick={() => handleUpdateTheme("data-width", "box")}
                      >
                        <input
                          type="radio"
                          name="width"
                          id="boxWidth"
                          defaultValue="box"
                          checked={themeSettings["data-width"] === "box"}
                          readOnly
                        />

                        <label
                          htmlFor="boxWidth"
                          className="d-flex align-items-center rounded fs-12"
                        >
                          <i className="isax isax-slider-vertical me-1" />
                          Boxed Layout
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button text-gray-9 fw-semibold fs-16"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#sidebarcolorsetting"
                  aria-expanded="true"
                >
                  Sidebar Color{" "}
                  <i className="ti ti-circle-chevron-up ms-auto text-primary" />
                </button>
              </h2>
              <div
                id="sidebarcolorsetting"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body">
                  <div className="theme-content">
                    <h6 className="fs-14 fw-medium mb-2">Solid Colors</h6>
                    <div className="d-flex align-items-center flex-wrap">
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "light")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="lightSidebar"
                          defaultValue="light"
                          checked={themeSettings["data-sidebar"] === "light"}
                          readOnly
                        />
                        <label
                          htmlFor="lightSidebar"
                          className="d-block rounded mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "sidebar2")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="sidebar2Sidebar"
                          defaultValue="sidebar2"
                          checked={themeSettings["data-sidebar"] === "sidebar2"}
                          readOnly
                        />
                        <label
                          htmlFor="sidebar2Sidebar"
                          className="d-block rounded bg-white mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "sidebar3")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="sidebar3Sidebar"
                          defaultValue="sidebar3"
                          checked={themeSettings["data-sidebar"] === "sidebar3"}
                          readOnly
                        />
                        <label
                          htmlFor="sidebar3Sidebar"
                          className="d-block rounded bg-dark mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "sidebar4")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="sidebar4Sidebar"
                          defaultValue="sidebar4"
                          checked={themeSettings["data-sidebar"] === "sidebar4"}
                          readOnly
                        />
                        <label
                          htmlFor="sidebar4Sidebar"
                          className="d-block rounded bg-primary mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "sidebar5")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="sidebar5Sidebar"
                          defaultValue="sidebar5"
                          checked={themeSettings["data-sidebar"] === "sidebar5"}
                          readOnly
                        />
                        <label
                          htmlFor="sidebar5Sidebar"
                          className="d-block rounded bg-secondary mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "sidebar6")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="sidebar6Sidebar"
                          defaultValue="sidebar6"
                          checked={themeSettings["data-sidebar"] === "sidebar6"}
                          readOnly
                        />
                        <label
                          htmlFor="sidebar6Sidebar"
                          className="d-block rounded bg-info mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "sidebar7")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="sidebar7Sidebar"
                          defaultValue="sidebar7"
                          checked={themeSettings["data-sidebar"] === "sidebar7"}
                          readOnly
                        />
                        <label
                          htmlFor="sidebar7Sidebar"
                          className="d-block rounded bg-success mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                    </div>
                    <h6 className="fs-14 fw-medium mb-2">Gradient Colors</h6>
                    <div className="d-flex align-items-center flex-wrap">
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "gradientsidebar1")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="gradientsidebar1Sidebar"
                          defaultValue="gradientsidebar1"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar1"
                          }
                          readOnly
                        />
                        <label
                          htmlFor="gradientsidebar1Sidebar"
                          className="d-block rounded bg-primary bg-gradient mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "gradientsidebar2")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="gradientsidebar2Sidebar"
                          defaultValue="gradientsidebar2"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar2"
                          }
                          readOnly
                        />
                        <label
                          htmlFor="gradientsidebar2Sidebar"
                          className="d-block rounded bg-secondary bg-gradient mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "gradientsidebar3")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="gradientsidebar3Sidebar"
                          defaultValue="gradientsidebar3"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar3"
                          }
                          readOnly
                        />
                        <label
                          htmlFor="gradientsidebar3Sidebar"
                          className="d-block rounded bg-success bg-gradient mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "gradientsidebar4")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="gradientsidebar4Sidebar"
                          defaultValue="gradientsidebar4"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar4"
                          }
                          readOnly
                        />
                        <label
                          htmlFor="gradientsidebar4Sidebar"
                          className="d-block rounded bg-info bg-gradient mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "gradientsidebar5")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="gradientsidebar5Sidebar"
                          defaultValue="gradientsidebar5"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar5"
                          }
                          readOnly
                        />
                        <label
                          htmlFor="gradientsidebar5Sidebar"
                          className="d-block rounded bg-dark bg-gradient mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect m-1 me-2"
                        onClick={() =>
                          handleUpdateTheme("data-sidebar", "gradientsidebar6")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebar"
                          id="gradientsidebar6Sidebar"
                          defaultValue="gradientsidebar6"
                          checked={
                            themeSettings["data-sidebar"] === "gradientsidebar6"
                          }
                          readOnly
                        />
                        <label
                          htmlFor="gradientsidebar6Sidebar"
                          className="d-block rounded bg-danger bg-gradient mb-2"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button text-gray-9 fw-semibold fs-16"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#sizesetting"
                  aria-expanded="true"
                  aria-controls="collapsecustomicon1One"
                >
                  Sidebar Size{" "}
                  <i className="ti ti-circle-chevron-up ms-auto text-primary" />
                </button>
              </h2>
              <div
                id="sizesetting"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body pb-0">
                  <div className="theme-content">
                    <div className="row gx-3">
                      <div className="col-4">
                        <div
                          className="theme-layout mb-3"
                          onClick={() =>
                            handleUpdateTheme("data-size", "default")
                          }
                        >
                          <input
                            type="radio"
                            name="size"
                            id="defaultSize"
                            checked={themeSettings["data-size"] === "default"}
                            readOnly
                          />
                          <label htmlFor="defaultSize">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="fa-solid fa-check" />
                              </span>
                              <img
                                src="assets/img/theme/default.svg"
                                alt="img"
                              />
                            </span>
                            <span className="layout-type">Default</span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4">
                        <div
                          className="theme-layout mb-3"
                          onClick={() =>
                            handleUpdateTheme("data-size", "single")
                          }
                        >
                          <input
                            type="radio"
                            name="size"
                            id="singleSize"
                            checked={themeSettings["data-size"] === "single"}
                            readOnly
                          />
                          <label htmlFor="singleSize">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="fa-solid fa-check" />
                              </span>
                              <img
                                src="assets/img/theme/single.svg"
                                alt="img"
                              />
                            </span>
                            <span className="layout-type">Single</span>
                          </label>
                        </div>
                      </div>
                      <div className="col-4">
                        <div
                          className="theme-layout mb-3"
                          onClick={() =>
                            handleUpdateTheme("data-size", "compact")
                          }
                        >
                          <input
                            type="radio"
                            name="size"
                            id="compactSize"
                            checked={themeSettings["data-size"] === "compact"}
                            readOnly
                          />
                          <label htmlFor="compactSize">
                            <span className="d-block mb-2 layout-img">
                              <span className="theme-check rounded-circle">
                                <i className="fa-solid fa-check" />
                              </span>
                              <img src="assets/img/theme/mini.svg" alt="img" />
                            </span>
                            <span className="layout-type">Compact</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button text-gray-9 fw-semibold fs-16"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#colorsetting"
                  aria-expanded="true"
                >
                  Top Bar Color{" "}
                  <i className="ti ti-circle-chevron-up ms-auto text-primary" />
                </button>
              </h2>
              <div
                id="colorsetting"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body pb-1">
                  <div className="theme-content">
                    <h6 className="fs-14 fw-medium mb-2">Solid Colors</h6>
                    <div className="d-flex align-items-center flex-wrap topbar-background">
                      <div
                        className="theme-colorselect mb-3 me-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "white")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="whiteTopbar"
                          defaultValue="white"
                          checked={themeSettings["data-topbar"] === "white"}
                          readOnly
                        />
                        <label htmlFor="whiteTopbar" className="white-topbar">
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect mb-3 me-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "topbar1")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="topbar1Topbar"
                          defaultValue="topbar1"
                          checked={themeSettings["data-topbar"] === "topbar1"}
                          readOnly
                        />
                        <label htmlFor="topbar1Topbar" className="bg-light">
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect mb-3 me-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "topbar2")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="topbar2Topbar"
                          defaultValue="topbar2"
                          checked={themeSettings["data-topbar"] === "topbar2"}
                          readOnly
                        />
                        <label htmlFor="topbar2Topbar" className="bg-dark">
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect mb-3 me-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "topbar3")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="topbar3Topbar"
                          defaultValue="topbar3"
                          checked={themeSettings["data-topbar"] === "topbar3"}
                          readOnly
                        />
                        <label htmlFor="topbar3Topbar" className="bg-primary">
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect mb-3 me-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "topbar4")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="topbar4Topbar"
                          defaultValue="topbar4"
                          checked={themeSettings["data-topbar"] === "topbar4"}
                          readOnly
                        />
                        <label htmlFor="topbar4Topbar" className="bg-secondary">
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect mb-3 me-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "topbar5")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="topbar5Topbar"
                          defaultValue="topbar5"
                          checked={themeSettings["data-topbar"] === "topbar5"}
                          readOnly
                        />
                        <label htmlFor="topbar5Topbar" className="bg-info">
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect mb-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "topbar6")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="topbar6Topbar"
                          defaultValue="topbar6"
                          checked={themeSettings["data-topbar"] === "topbar6"}
                          readOnly
                        />
                        <label htmlFor="topbar6Topbar" className="bg-success">
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                    </div>
                    <h6 className="fs-14 fw-medium mb-2">Gradient Colors</h6>
                    <div className="d-flex align-items-center flex-wrap topbar-background">
                      <div
                        className="theme-colorselect mb-3 me-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "gradienttopbar1")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="gradienttopbar1Topbar"
                          defaultValue="gradienttopbar1"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar1"
                          }
                          readOnly
                        />
                        <label
                          htmlFor="gradienttopbar1Topbar"
                          className="bg-primary bg-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect mb-3 me-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "gradienttopbar2")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="gradienttopbar2Topbar"
                          defaultValue="gradienttopbar2"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar2"
                          }
                          readOnly
                        />
                        <label
                          htmlFor="gradienttopbar2Topbar"
                          className="bg-secondary bg-gradient "
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect mb-3 me-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "gradienttopbar3")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="gradienttopbar3Topbar"
                          defaultValue="gradienttopbar3"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar3"
                          }
                          readOnly
                        />
                        <label
                          htmlFor="gradienttopbar3Topbar"
                          className="bg-success bg-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect mb-3 me-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "gradienttopbar4")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="gradienttopbar4Topbar"
                          defaultValue="gradienttopbar4"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar4"
                          }
                          readOnly
                        />
                        <label
                          htmlFor="gradienttopbar4Topbar"
                          className="bg-info bg-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect mb-3 me-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "gradienttopbar5")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="gradienttopbar5Topbar"
                          defaultValue="gradienttopbar5"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar5"
                          }
                          readOnly
                        />
                        <label
                          htmlFor="gradienttopbar5Topbar"
                          className="bg-dark bg-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                      <div
                        className="theme-colorselect mb-3 me-3"
                        onClick={() =>
                          handleUpdateTheme("data-topbar", "gradienttopbar6")
                        }
                      >
                        <input
                          type="radio"
                          name="topbar"
                          id="gradienttopbar6Topbar"
                          defaultValue="gradienttopbar6"
                          checked={
                            themeSettings["data-topbar"] === "gradienttopbar6"
                          }
                          readOnly
                        />
                        <label
                          htmlFor="gradienttopbar6Topbar"
                          className="bg-danger bg-gradient"
                        >
                          <span className="theme-check rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button text-gray-9 fw-semibold fs-16"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#sidebarbgsetting"
                  aria-expanded="true"
                >
                  Sidebar Background{" "}
                  <i className="ti ti-circle-chevron-up ms-auto text-primary" />
                </button>
              </h2>
              <div
                id="sidebarbgsetting"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body pb-1">
                  <div className="theme-content">
                    <h6 className="fs-14 fw-medium mb-2">Pattern</h6>
                    <div className="d-flex align-items-center flex-wrap">
                      <div
                        className="theme-sidebarbg me-3 mb-3"
                        onClick={() =>
                          handleUpdateTheme("data-sidebarbg", "sidebarbg1")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebarbg"
                          id="sidebarBg1"
                          defaultValue="sidebarbg1"
                          checked={
                            themeSettings["data-sidebarbg"] === "sidebarbg1"
                          }
                          readOnly
                        />
                        <label htmlFor="sidebarBg1" className="d-block rounded">
                          <span className="theme-check2 rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                          <img
                            src="assets/img/theme/sidebar-bg-01.svg"
                            alt="img"
                            className="rounded"
                          />
                        </label>
                      </div>
                      <div
                        className="theme-sidebarbg me-3 mb-3"
                        onClick={() =>
                          handleUpdateTheme("data-sidebarbg", "sidebarbg2")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebarbg"
                          id="sidebarBg2"
                          defaultValue="sidebarbg2"
                          checked={
                            themeSettings["data-sidebarbg"] === "sidebarbg2"
                          }
                          readOnly
                        />
                        <label htmlFor="sidebarBg2" className="d-block rounded">
                          <span className="theme-check2 rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                          <img
                            src="assets/img/theme/sidebar-bg-02.svg"
                            alt="img"
                            className="rounded"
                          />
                        </label>
                      </div>
                      <div
                        className="theme-sidebarbg me-3 mb-3"
                        onClick={() =>
                          handleUpdateTheme("data-sidebarbg", "sidebarbg3")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebarbg"
                          id="sidebarBg3"
                          defaultValue="sidebarbg3"
                          checked={
                            themeSettings["data-sidebarbg"] === "sidebarbg3"
                          }
                          readOnly
                        />
                        <label htmlFor="sidebarBg3" className="d-block rounded">
                          <span className="theme-check2 rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                          <img
                            src="assets/img/theme/sidebar-bg-03.svg"
                            alt="img"
                            className="rounded"
                          />
                        </label>
                      </div>
                      <div
                        className="theme-sidebarbg me-3 mb-3"
                        onClick={() =>
                          handleUpdateTheme("data-sidebarbg", "sidebarbg4")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebarbg"
                          id="sidebarBg4"
                          defaultValue="sidebarbg4"
                          checked={
                            themeSettings["data-sidebarbg"] === "sidebarbg4"
                          }
                          readOnly
                        />
                        <label htmlFor="sidebarBg4" className="d-block rounded">
                          <span className="theme-check2 rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                          <img
                            src="assets/img/theme/sidebar-bg-04.svg"
                            alt="img"
                            className="rounded"
                          />
                        </label>
                      </div>
                      <div
                        className="theme-sidebarbg me-3 mb-3"
                        onClick={() =>
                          handleUpdateTheme("data-sidebarbg", "sidebarbg5")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebarbg"
                          id="sidebarBg5"
                          defaultValue="sidebarbg5"
                          checked={
                            themeSettings["data-sidebarbg"] === "sidebarbg5"
                          }
                          readOnly
                        />
                        <label htmlFor="sidebarBg5" className="d-block rounded">
                          <span className="theme-check2 rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                          <img
                            src="assets/img/theme/sidebar-bg-05.svg"
                            alt="img"
                            className="rounded"
                          />
                        </label>
                      </div>
                      <div
                        className="theme-sidebarbg mb-3"
                        onClick={() =>
                          handleUpdateTheme("data-sidebarbg", "sidebarbg6")
                        }
                      >
                        <input
                          type="radio"
                          name="sidebarbg"
                          id="sidebarBg6"
                          defaultValue="sidebarbg6"
                          checked={
                            themeSettings["data-sidebarbg"] === "sidebarbg6"
                          }
                          readOnly
                        />
                        <label htmlFor="sidebarBg6" className="d-block rounded">
                          <span className="theme-check2 rounded-circle">
                            <i className="fa-solid fa-check" />
                          </span>
                          <img
                            src="assets/img/theme/sidebar-bg-06.svg"
                            alt="img"
                            className="rounded"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button
                  className="accordion-button text-gray-9 fw-semibold fs-16"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#sidebarcolor"
                  aria-expanded="true"
                >
                  Theme Colors{" "}
                  <i className="ti ti-circle-chevron-up ms-auto text-primary" />
                </button>
              </h2>
              <div
                id="sidebarcolor"
                className="accordion-collapse collapse show"
              >
                <div className="accordion-body pb-2">
                  <div className="theme-content">
                    <div className="d-flex align-items-center flex-wrap">
                      <div
                        className="theme-colorsset me-2 mb-2"
                        onClick={() =>
                          handleUpdateTheme("data-color", "primary")
                        }
                      >
                        <input
                          type="radio"
                          name="color"
                          id="primaryColor"
                          defaultValue="primary"
                          checked={themeSettings["data-color"] === "primary"}
                          readOnly
                        />
                        <label htmlFor="primaryColor" className="primary-clr" />
                      </div>
                      <div
                        className="theme-colorsset me-2 mb-2"
                        onClick={() =>
                          handleUpdateTheme("data-color", "secondary")
                        }
                      >
                        <input
                          type="radio"
                          name="color"
                          id="secondaryColor"
                          defaultValue="secondary"
                          checked={themeSettings["data-color"] === "secondary"}
                          readOnly
                        />
                        <label
                          htmlFor="secondaryColor"
                          className="secondary-clr"
                        />
                      </div>
                      <div
                        className="theme-colorsset me-2 mb-2"
                        onClick={() =>
                          handleUpdateTheme("data-color", "success")
                        }
                      >
                        <input
                          type="radio"
                          name="color"
                          id="successColor"
                          defaultValue="success"
                          checked={themeSettings["data-color"] === "success"}
                          readOnly
                        />
                        <label htmlFor="successColor" className="success-clr" />
                      </div>
                      <div
                        className="theme-colorsset me-2 mb-2"
                        onClick={() =>
                          handleUpdateTheme("data-color", "danger")
                        }
                      >
                        <input
                          type="radio"
                          name="color"
                          id="dangerColor"
                          defaultValue="danger"
                          checked={themeSettings["data-color"] === "danger"}
                          readOnly
                        />
                        <label htmlFor="dangerColor" className="danger-clr" />
                      </div>
                      <div
                        className="theme-colorsset me-2 mb-2"
                        onClick={() => handleUpdateTheme("data-color", "info")}
                      >
                        <input
                          type="radio"
                          name="color"
                          id="infoColor"
                          defaultValue="info"
                          checked={themeSettings["data-color"] === "info"}
                          readOnly
                        />
                        <label htmlFor="infoColor" className="info-clr" />
                      </div>
                      <div
                        className="theme-colorsset me-2 mb-2"
                        onClick={() =>
                          handleUpdateTheme("data-color", "warning")
                        }
                      >
                        <input
                          type="radio"
                          name="color"
                          id="warningColor"
                          defaultValue="warning"
                          checked={themeSettings["data-color"] === "warning"}
                          readOnly
                        />
                        <label htmlFor="warningColor" className="warning-clr" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-3 border-top">
          <div className="row gx-3">
            <div className="col-6">
              <Link
                to="#"
                id="resetbutton"
                className="btn btn-light close-theme w-100"
                onClick={handleResetTheme}
              >
                <i className="ti ti-restore me-1" />
                Reset
              </Link>
            </div>
            <div className="col-6">
              <Link
                to="#"
                className="btn btn-primary w-100"
                data-bs-dismiss="offcanvas"
              >
                <i className="ti ti-shopping-cart-plus me-1" />
                Buy Product
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};




export default ThemeSettings;















