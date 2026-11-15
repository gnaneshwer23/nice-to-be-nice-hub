import type { CSSProperties } from "react";
import { useSyncExternalStore } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/captured.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Nice to be Nice CIO - Charity that supports education in The Gambia, Africa." }] }),
  staticData: { importedDocument: { html: { "lang": "en-GB" }, body: { "className": "home page woocommerce-js ast-page-builder-template ast-no-sidebar ast-single-post ast-theme-transparent-header ast-hfb-header ast-inherit-site-logo-sticky elementor-kit-1345 elementor-page ast-desktop", "data-elementor-device-mode": "desktop" } } },
  component: Index,
});

function Index() {
  const [slidePosition0, setSlidePosition0] = useState(null as { index: number; offset: number; maximum: number } | null);
  const slideTrack0 = useRef<HTMLElement | null>(null);
  const moveslideTrack0 = (direction: number) => {
    const track = slideTrack0.current;
    if (!track?.parentElement || getComputedStyle(track).direction !== "ltr") return;
    const slides = Array.from(track.children), first = slides[0]?.getBoundingClientRect(), second = slides[1]?.getBoundingClientRect();
    if (!first || !second) return;
    const step = second.left - first.left;
    if (step <= 0 || first.width <= 0 || slides.some((slide, index) => Math.abs(slide.getBoundingClientRect().width - first.width) > 1 || Math.abs(slide.getBoundingClientRect().left - first.left - index * step) > 2)) return;
    const maximum = Math.max(0, slides[slides.length - 1]!.getBoundingClientRect().right - first.left - track.parentElement.clientWidth);
    const transform = getComputedStyle(track).transform;
    const initial = Math.round(-(transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m41) / step);
    setSlidePosition0(current => { const index = Math.max(0, Math.min(Math.ceil(maximum / step), (current?.index ?? initial) + direction)); return { index, offset: Math.min(maximum, index * step), maximum }; });
  };
  const [slidePosition3, setSlidePosition3] = useState(null as { index: number; offset: number; maximum: number } | null);
  const slideTrack1 = useRef<HTMLElement | null>(null);
  const moveslideTrack1 = (direction: number) => {
    const track = slideTrack1.current;
    if (!track?.parentElement || getComputedStyle(track).direction !== "ltr") return;
    const slides = Array.from(track.children), first = slides[0]?.getBoundingClientRect(), second = slides[1]?.getBoundingClientRect();
    if (!first || !second) return;
    const step = second.left - first.left;
    if (step <= 0 || first.width <= 0 || slides.some((slide, index) => Math.abs(slide.getBoundingClientRect().width - first.width) > 1 || Math.abs(slide.getBoundingClientRect().left - first.left - index * step) > 2)) return;
    const maximum = Math.max(0, slides[slides.length - 1]!.getBoundingClientRect().right - first.left - track.parentElement.clientWidth);
    const transform = getComputedStyle(track).transform;
    const initial = Math.round(-(transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m41) / step);
    setSlidePosition3(current => { const index = Math.max(0, Math.min(Math.ceil(maximum / step), (current?.index ?? initial) + direction)); return { index, offset: Math.min(maximum, index * step), maximum }; });
  };
  const [slidePosition6, setSlidePosition6] = useState(null as { index: number; offset: number; maximum: number } | null);
  const slideTrack2 = useRef<HTMLElement | null>(null);
  const moveslideTrack2 = (direction: number) => {
    const track = slideTrack2.current;
    if (!track?.parentElement || getComputedStyle(track).direction !== "ltr") return;
    const slides = Array.from(track.children), first = slides[0]?.getBoundingClientRect(), second = slides[1]?.getBoundingClientRect();
    if (!first || !second) return;
    const step = second.left - first.left;
    if (step <= 0 || first.width <= 0 || slides.some((slide, index) => Math.abs(slide.getBoundingClientRect().width - first.width) > 1 || Math.abs(slide.getBoundingClientRect().left - first.left - index * step) > 2)) return;
    const maximum = Math.max(0, slides[slides.length - 1]!.getBoundingClientRect().right - first.left - track.parentElement.clientWidth);
    const transform = getComputedStyle(track).transform;
    const initial = Math.round(-(transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m41) / step);
    setSlidePosition6(current => { const index = Math.max(0, Math.min(Math.ceil(maximum / step), (current?.index ?? initial) + direction)); return { index, offset: Math.min(maximum, index * step), maximum }; });
  };
  useEffect(() => { moveslideTrack0(0); const resize = () => moveslideTrack0(0); window.addEventListener("resize", resize); return () => window.removeEventListener("resize", resize); }, []);
  useEffect(() => { moveslideTrack1(0); const resize = () => moveslideTrack1(0); window.addEventListener("resize", resize); return () => window.removeEventListener("resize", resize); }, []);
  useEffect(() => { moveslideTrack2(0); const resize = () => moveslideTrack2(0); window.addEventListener("resize", resize); return () => window.removeEventListener("resize", resize); }, []);
  const isMobile = useSyncExternalStore(subscribeMobile, () => matchMedia("(max-width: 767px)").matches, () => false);
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"[data-import-track-0=\"active\"]{transform:translateX(var(--import-slide-offset))!important;transition-duration:300ms!important}@media(prefers-reduced-motion:reduce){[data-import-track-0=\"active\"]{transition-duration:0ms!important}}\n[data-import-track-1=\"active\"]{transform:translateX(var(--import-slide-offset))!important;transition-duration:300ms!important}@media(prefers-reduced-motion:reduce){[data-import-track-1=\"active\"]{transition-duration:0ms!important}}\n[data-import-track-2=\"active\"]{transform:translateX(var(--import-slide-offset))!important;transition-duration:300ms!important}@media(prefers-reduced-motion:reduce){[data-import-track-2=\"active\"]{transition-duration:0ms!important}}"}</style>
      <a className={"skip-link screen-reader-text"} href="#content">
      Skip to content</a>
      <div className={"hfeed site"} id="page">
        <ImportedHeader />
        <div id="content" className={"site-content"}>
          <div className={"ast-container"}>
            <div id="primary" className={"\x63ontent-area primary"}>
              <main id="main" className={"site-main"}>
                <article className={"post-2560 page type-page status-publish has-post-thumbnail ast-article-single"} id="post-2560" itemType="https://schema.org/CreativeWork" itemScope>
                  <header className={"entry-header ast-no-title ast-header-without-markup"} />
                  <div className={"entry-content clear"} itemProp="text">
                    <div data-elementor-id="2560" className={"elementor elementor-2560"}>
                      <div className={"elementor-element elementor-element-n7ygp16 e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-9fc3639 e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-e5475e2 elementor-widget elementor-widget-heading"}>
                              <div className={"elementor-widget-container"}>
                                <h1 className={"elementor-heading-title elementor-size-default"}>Supporting Education
      in The Gambia</h1>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-1050c07 elementor-widget elementor-widget-heading"}>
                              <div className={"elementor-widget-container"}>
                                <p className={"elementor-heading-title elementor-size-default"}>Every small act of kindness creates a ripple of positive change. Join us in making a difference.</p>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-76731c4 elementor-align-center elementor-widget elementor-widget-button"}>
                              <div className={"elementor-widget-container"}>
                                <div className={"elementor-button-wrapper"}>
                                  <a className={"elementor-button elementor-button-link elementor-size-sm"} href="https://www.gofundme.com/f/the-children-at-badumeh-school-the-gambia">
                                    <span className={"elementor-button-content-wrapper"}>
                                      <span className={"elementor-button-text"}>Donate Now</span>
                                    </span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-2ymbp1e e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-66df653 e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-8aa656b e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-827f02a elementor-view-default elementor-widget elementor-widget-icon"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-icon-wrapper"}>
                                    <div className={"elementor-icon"}>
                                      <svg aria-hidden="true" className={"e-font-icon-svg e-fas-users"} viewBox="0 0 640 512" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M96 224c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm448 0c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm32 32h-64c-17.6 0-33.5 7.1-45.1 18.6 40.3 22.1 68.9 62 75.1 109.4h66c17.7 0 32-14.3 32-32v-32c0-35.3-28.7-64-64-64zm-256 0c61.9 0 112-50.1 112-112S381.9 32 320 32 208 82.1 208 144s50.1 112 112 112zm76.8 32h-8.3c-20.8 10-43.9 16-68.5 16s-47.6-6-68.5-16h-8.3C179.6 288 128 339.6 128 403.2V432c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48v-28.8c0-63.6-51.6-115.2-115.2-115.2zm-223.7-13.4C161.5 263.1 145.6 256 128 256H64c-35.3 0-64 28.7-64 64v32c0 17.7 14.3 32 32 32h65.9c6.3-47.4 34.9-87.3 75.2-109.4z" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-7b6ee0d elementor-widget elementor-widget-image-box"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-image-box-wrapper"}>
                                    <div className={"elementor-image-box-content"}>
                                      <h5 className={"elementor-image-box-title"}>What we do</h5>
                                      <p className={"elementor-image-box-description"}>We support education in The Gambia by improving schools, building new classrooms, sponsoring students and providing school meals.</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-9db92a4 elementor-widget elementor-widget-button"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-button-wrapper"}>
                                    <a className={"elementor-button elementor-button-link elementor-size-sm"} href="#about">
                                      <span className={"elementor-button-content-wrapper"}>{"\n"}<span className={"elementor-button-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-long-arrow-alt-right"} viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M313.941 216H12c-6.627 0-12 5.373-12 12v56c0 6.627 5.373 12 12 12h301.941v46.059c0 21.382 25.851 32.09 40.971 16.971l86.059-86.059c9.373-9.373 9.373-24.569 0-33.941l-86.059-86.059c-15.119-15.119-40.971-4.411-40.971 16.971V216z" /></svg>{"\t\t\t"}</span>{"\n"}<span className={"elementor-button-text"}>About Us</span>{"\n"}</span>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-eacef01 e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-fe142fd elementor-view-default elementor-widget elementor-widget-icon"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-icon-wrapper"}>
                                    <div className={"elementor-icon"}>
                                      <svg aria-hidden="true" className={"e-font-icon-svg e-fas-hands-helping"} viewBox="0 0 640 512" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M488 192H336v56c0 39.7-32.3 72-72 72s-72-32.3-72-72V126.4l-64.9 39C107.8 176.9 96 197.8 96 220.2v47.3l-80 46.2C.7 322.5-4.6 342.1 4.3 357.4l80 138.6c8.8 15.3 28.4 20.5 43.7 11.7L231.4 448H368c35.3 0 64-28.7 64-64h16c17.7 0 32-14.3 32-32v-64h8c13.3 0 24-10.7 24-24v-48c0-13.3-10.7-24-24-24zm147.7-37.4L555.7 16C546.9.7 527.3-4.5 512 4.3L408.6 64H306.4c-12 0-23.7 3.4-33.9 9.7L239 94.6c-9.4 5.8-15 16.1-15 27.1V248c0 22.1 17.9 40 40 40s40-17.9 40-40v-88h184c30.9 0 56 25.1 56 56v28.5l80-46.2c15.3-8.9 20.5-28.4 11.7-43.7z" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-0497ba5 elementor-widget elementor-widget-image-box"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-image-box-wrapper"}>
                                    <div className={"elementor-image-box-content"}>
                                      <h5 className={"elementor-image-box-title"}>SUPPORT OUR WORK</h5>
                                      <p className={"elementor-image-box-description"}>Please support us help Gambian school children learn and thrive.</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-7b30df7 elementor-widget elementor-widget-button"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-button-wrapper"}>
                                    <a className={"elementor-button elementor-button-link elementor-size-sm"} href="https://www.gofundme.com/f/the-children-at-badumeh-school-the-gambia" target="_blank">
                                      <span className={"elementor-button-content-wrapper"}>{"\n"}<span className={"elementor-button-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-long-arrow-alt-right"} viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M313.941 216H12c-6.627 0-12 5.373-12 12v56c0 6.627 5.373 12 12 12h301.941v46.059c0 21.382 25.851 32.09 40.971 16.971l86.059-86.059c9.373-9.373 9.373-24.569 0-33.941l-86.059-86.059c-15.119-15.119-40.971-4.411-40.971 16.971V216z" /></svg>{"\t\t\t"}</span>{"\n"}<span className={"elementor-button-text"}>Donate Now</span>{"\n"}</span>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-137de2d e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-b12f71a elementor-view-default elementor-widget elementor-widget-icon"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-icon-wrapper"}>
                                    <div className={"elementor-icon"}>
                                      <svg aria-hidden="true" className={"e-font-icon-svg e-fas-hands-wash"} viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M496,224a48,48,0,1,0-48-48A48,48,0,0,0,496,224ZM311.47,178.45A56.77,56.77,0,0,1,328,176a56,56,0,0,1,19,3.49l15.35-48.61A24,24,0,0,0,342,99.74c-11.53-1.35-22.21,6.44-25.71,17.51l-20.9,66.17ZM93.65,386.33c.8-.19,1.54-.54,2.35-.71V359.93a156,156,0,0,1,107.06-148l73.7-22.76L310.92,81.05a24,24,0,0,0-20.33-31.11c-11.53-1.34-22.22,6.45-25.72,17.52L231.42,173.88a8,8,0,0,1-15.26-4.83L259.53,31.26A24,24,0,0,0,239.2.15C227.67-1.19,217,6.6,213.49,17.66L165.56,169.37a8,8,0,1,1-15.26-4.82l38.56-122a24,24,0,0,0-20.33-31.11C157,10,146.32,17.83,142.82,28.9l-60,189.85L80.76,168.7A24,24,0,0,0,56.9,144.55c-13.23-.05-24.72,10.54-24.9,23.86V281.14A123.69,123.69,0,0,0,93.65,386.33ZM519.1,336H360a8,8,0,0,1,0-16H488a24,24,0,0,0,23.54-28.76C509.35,279.84,498.71,272,487.1,272H288l47.09-17.06a24,24,0,0,0-14.18-45.88L213.19,242.31A123.88,123.88,0,0,0,128,360v25.65a79.78,79.78,0,0,1,58,108.63A118.9,118.9,0,0,0,248,512H456a24,24,0,0,0,23.54-28.76C477.35,471.84,466.71,464,455.1,464H360a8,8,0,0,1,0-16H488a24,24,0,0,0,23.54-28.76C509.35,407.84,498.71,400,487.1,400H360a8,8,0,0,1,0-16H520a24,24,0,0,0,23.54-28.76C541.35,343.84,530.71,336,519.1,336ZM416,64a32,32,0,1,0-32-32A32,32,0,0,0,416,64ZM112,416a48,48,0,1,0,48,48A48,48,0,0,0,112,416Z" />
                                      </svg>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-67bdf6f elementor-widget elementor-widget-image-box"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-image-box-wrapper"}>
                                    <div className={"elementor-image-box-content"}>
                                      <h5 className={"elementor-image-box-title"}>GET INVOLVED</h5>
                                      <p className={"elementor-image-box-description"}>By running a fundraising event, volunteering, donating services, or donating school supplies that we can ship and distribute in The Gambia”</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-4dc8404 elementor-widget elementor-widget-button"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-button-wrapper"}>
                                    <a className={"elementor-button elementor-button-link elementor-size-sm"} href="#getinvolved">
                                      <span className={"elementor-button-content-wrapper"}>{"\n"}<span className={"elementor-button-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-long-arrow-alt-right"} viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M313.941 216H12c-6.627 0-12 5.373-12 12v56c0 6.627 5.373 12 12 12h301.941v46.059c0 21.382 25.851 32.09 40.971 16.971l86.059-86.059c9.373-9.373 9.373-24.569 0-33.941l-86.059-86.059c-15.119-15.119-40.971-4.411-40.971 16.971V216z" /></svg>{"\t\t\t"}</span>{"\n"}<span className={"elementor-button-text"}>Learn More</span>{"\n"}</span>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-83x3pwu e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-4892689 e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-c15ee3e elementor-widget elementor-widget-menu-anchor"}>
                              <div className={"elementor-widget-container"}>
                                <div className={"elementor-menu-anchor"} id="about" />
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-1251f3f elementor-widget elementor-widget-heading"}>
                              <div className={"elementor-widget-container"}>
                                <p className={"elementor-heading-title elementor-size-default"}>About Us</p>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-aa50bb0 elementor-widget__width-initial elementor-widget elementor-widget-image-box"}>
                              <div className={"elementor-widget-container"}>
                                <div className={"elementor-image-box-wrapper"}>
                                  <div className={"elementor-image-box-content"}>
                                    <h2 className={"elementor-image-box-title"}>Improving Education in The Gambia</h2>
                                    <p className={"elementor-image-box-description"}>Nice to be Nice CIO is a registered charity (Charity Number: 1213147) with the Charities Commission for England and Wales. 
      <br /><br />
      We work to improve access to education in The Gambia by partnering with schools and communities to provide classrooms, teacher training, school equipment, electricity, and clean water. </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-7a81b49 elementor-widget elementor-widget-heading"}>
                              <div className={"elementor-widget-container"}>
                                <p className={"elementor-heading-title elementor-size-default"}>Rooted in the simple belief that it’s nice to be nice, we are a non-religious organisation committed to kindness, fairness, and lasting impact. </p>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-2e4da81 elementor-widget elementor-widget-button"}>
                              <div className={"elementor-widget-container"}>
                                <div className={"elementor-button-wrapper"}>
                                  <a className={"elementor-button elementor-button-link elementor-size-sm"} href="/about">
                                    <span className={"elementor-button-content-wrapper"}>
                                      <span className={"elementor-button-text"}>More About Us</span>
                                    </span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className={"elementor-element elementor-element-13489bf e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-aebf567 e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-0d09488 elementor-widget elementor-widget-image"}>
                                <div className={"elementor-widget-container"}>
                                  <img src="/site-assets/83d6a3b2071a22ce.webp" decoding="async" width="320" height="462" data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/schoolgirlwaving.webp" className={"attachment-full \x73ize-full wp-image-2466 entered litespeed-loaded"} alt="" data-srcset="https://nicetobenice.org.uk/wp-content/uploads/2026/03/schoolgirlwaving.webp 320w, https://nicetobenice.org.uk/wp-content/uploads/2026/03/schoolgirlwaving-208x300.webp 208w" srcSet="/site-assets/83d6a3b2071a22ce.webp 320w, /site-assets/620fb74607ab0523.webp 208w" sizes="(max-width: 320px) 100vw, 320px" loading="eager" />
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-f3ad32e elementor-widget elementor-widget-image"}>
                                <div className={"elementor-widget-container"}>
                                  <img src="/site-assets/28775d20f658d5df.webp" decoding="async" width="320" height="240" data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/handfullofhands.webp" className={"attachment-full \x73ize-full wp-image-2475 entered litespeed-loaded"} alt="childrens hands" data-srcset="https://nicetobenice.org.uk/wp-content/uploads/2026/03/handfullofhands.webp 320w, https://nicetobenice.org.uk/wp-content/uploads/2026/03/handfullofhands-300x225.webp 300w" srcSet="/site-assets/28775d20f658d5df.webp 320w, /site-assets/a94a968521952a7b.webp 300w" sizes="(max-width: 320px) 100vw, 320px" loading="eager" />
                                </div>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-d3a4441 e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-20d717a elementor-widget elementor-widget-image"}>
                                <div className={"elementor-widget-container"}>
                                  <img src="/site-assets/cb3ecd53e279f727.webp" decoding="async" width="320" height="204" data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/TrusteeJohn_welcome.webp" className={"attachment-full \x73ize-full wp-image-2468 entered litespeed-loaded"} alt="" data-srcset="https://nicetobenice.org.uk/wp-content/uploads/2026/03/TrusteeJohn_welcome.webp 320w, https://nicetobenice.org.uk/wp-content/uploads/2026/03/TrusteeJohn_welcome-300x191.webp 300w" srcSet="/site-assets/cb3ecd53e279f727.webp 320w, /site-assets/4f2164a202c90736.webp 300w" sizes="(max-width: 320px) 100vw, 320px" loading="eager" />
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-49d2511 elementor-widget elementor-widget-image"}>
                                <div className={"elementor-widget-container"}>
                                  <img src="/site-assets/084bf2b4500ff4ad.webp" loading="lazy" decoding="async" width="320" height="245" data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/computer-supplies-gambia.webp" className={"attachment-full \x73ize-full wp-image-2469 entered litespeed-loaded"} alt="Laptops and supplies presented to school Gambia" data-srcset="https://nicetobenice.org.uk/wp-content/uploads/2026/03/computer-supplies-gambia.webp 320w, https://nicetobenice.org.uk/wp-content/uploads/2026/03/computer-supplies-gambia-300x230.webp 300w" srcSet="/site-assets/084bf2b4500ff4ad.webp 320w, /site-assets/e4d9eefdc9294d0d.webp 300w" sizes="(max-width: 320px) 100vw, 320px" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-m2jdi77 e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-1725d34 e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-2b8c2df elementor-widget elementor-widget-heading"}>
                              <div className={"elementor-widget-container"}>
                                <p className={"elementor-heading-title elementor-size-default"}>Our Impact</p>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-123adb9 e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-cd53980 elementor-widget__width-initial elementor-widget elementor-widget-heading"}>
                                <div className={"elementor-widget-container"}>
                                  <h2 className={"elementor-heading-title elementor-size-default"}>The impact we have made</h2>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-e144b7e elementor-widget__width-initial elementor-widget elementor-widget-heading"}>
                                <div className={"elementor-widget-container"}>
                                  <p className={"elementor-heading-title elementor-size-default"}>Over the past 11 years, we’ve transformed lives at the schools we have
      supported.</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className={"elementor-element elementor-element-6d05d4a e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-0895290 e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-9de2e7f elementor-widget elementor-widget-counter"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-counter"}>
                                    <div className={"elementor-counter-title"}>School Meals</div>
                                    <div className={"elementor-counter-number-wrapper"}><span className={"elementor-counter-number-prefix"} /><span className={"elementor-counter-number"}>20,000</span><span className={"elementor-counter-number-suffix"} /></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-0a89313 e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-d2e6f88 elementor-widget elementor-widget-counter"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-counter"}>
                                    <div className={"elementor-counter-title"}>Exercise books</div>
                                    <div className={"elementor-counter-number-wrapper"}><span className={"elementor-counter-number-prefix"} /><span className={"elementor-counter-number"}>30,000</span><span className={"elementor-counter-number-suffix"}>+</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-298487e e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-4a8b216 elementor-widget elementor-widget-counter"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-counter"}>
                                    <div className={"elementor-counter-title"}>School Uniforms</div>
                                    <div className={"elementor-counter-number-wrapper"}><span className={"elementor-counter-number-prefix"} /><span className={"elementor-counter-number"}>500</span><span className={"elementor-counter-number-suffix"}>+</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-a03e378 e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-2904838 elementor-widget elementor-widget-counter"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-counter"}>
                                    <div className={"elementor-counter-title"}>Children’s long-term education</div>
                                    <div className={"elementor-counter-number-wrapper"}><span className={"elementor-counter-number-prefix"} /><span className={"elementor-counter-number"}>50</span><span className={"elementor-counter-number-suffix"}>+</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className={"elementor-element elementor-element-be09ef0 e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-8f19557 e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-e8340fb elementor-widget elementor-widget-image-box"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-image-box-wrapper"}>
                                    <div className={"elementor-image-box-content"}>
                                      <h3 className={"elementor-image-box-title"}>We can create a better tomorrow</h3>
                                      <p className={"elementor-image-box-description"}>Every pound counts and helps us bring hope and essential resources to those in need.</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-85405bc e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-fe150d2 elementor-align-right elementor-mobile-align-center elementor-widget elementor-widget-button"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-button-wrapper"}>
                                    <a className={"elementor-button elementor-button-link elementor-size-sm"} href="https://www.gofundme.com/f/the-children-at-badumeh-school-the-gambia" target="_blank">
                                      <span className={"elementor-button-content-wrapper"}>
                                        <span className={"elementor-button-text"}>Donate Now</span>
                                      </span>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-474f351 e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-46690c20 e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-1e86e87 uael-aspect-ratio-16_9 elementor-widget elementor-widget-uael-modal-popup"}>
                              <div className={"elementor-widget-container"}>
                                <div className={"uael-modal-action-wrap elementor-widget-button"}>
                                  <div className={"uael-modal-action elementor-clickable uael-trigger uael-modal-icon-wrap uael-modal-icon"}>
                                    <svg aria-hidden="true" className={"e-font-icon-svg e-fas-play"} viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-827e805 e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-7c6f7e1 elementor-widget elementor-widget-heading"}>
                            <div className={"elementor-widget-container"}>
                              <h3 className={"elementor-heading-title elementor-size-default"}>Our hard work is making a real difference</h3>
                            </div>
                          </div>
                          <div className={"elementor-element elementor-element-a220725 elementor-widget elementor-widget-text-editor"}>
                            <div className={"elementor-widget-container"}>
                              <p>We are very proud of what we have been able to achieve during the past 11 years including:</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-82fc562 e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-1017765 e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-9ef72a9 elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"}>
                              <div className={"elementor-widget-container"}>
                                <ul className={"elementor-icon-list-items"}>
                                  <li className={"elementor-icon-list-item"}><span className={"elementor-icon-list-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-check"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" /></svg>{"\t\t\t\t\t\t"}</span><span className={"elementor-icon-list-text"}>A new classroom completely built from scratch</span></li>
                                  <li className={"elementor-icon-list-item"}><span className={"elementor-icon-list-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-check"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" /></svg>{"\t\t\t\t\t\t"}</span><span className={"elementor-icon-list-text"}>Provision of clean water via solar pump at St Pauls</span></li>
                                  <li className={"elementor-icon-list-item"}><span className={"elementor-icon-list-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-check"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" /></svg>{"\t\t\t\t\t\t"}</span><span className={"elementor-icon-list-text"}>Provided 500 school uniforms</span></li>
                                  <li className={"elementor-icon-list-item"}><span className={"elementor-icon-list-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-check"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" /></svg>{"\t\t\t\t\t\t"}</span><span className={"elementor-icon-list-text"}>Provision of in the region of 20,000 school meals</span></li>
                                  <li className={"elementor-icon-list-item"}><span className={"elementor-icon-list-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-check"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" /></svg>{"\t\t\t\t\t\t"}</span><span className={"elementor-icon-list-text"}>Over 3,000s of school textbooks and reading books</span></li>
                                  <li className={"elementor-icon-list-item"}><span className={"elementor-icon-list-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-check"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" /></svg>{"\t\t\t\t\t\t"}</span><span className={"elementor-icon-list-text"}>Provided 25 laptops for teachers and pupils</span></li>
                                </ul>
                              </div>
                            </div>
                          </div>
                          <div className={"elementor-element elementor-element-c1695bd e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-431e3f0 elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"}>
                              <div className={"elementor-widget-container"}>
                                <ul className={"elementor-icon-list-items"}>
                                  <li className={"elementor-icon-list-item"}><span className={"elementor-icon-list-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-check"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" /></svg>{"\t\t\t\t\t\t"}</span><span className={"elementor-icon-list-text"}>Connecting electricity to St Paul’s enabling lighting, fans, wifi and use of IT Equipment in classrooms at St Pauls School</span></li>
                                  <li className={"elementor-icon-list-item"}><span className={"elementor-icon-list-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-check"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" /></svg>{"\t\t\t\t\t\t"}</span><span className={"elementor-icon-list-text"}>Sponsored in the region of 50 children for long term education</span></li>
                                  <li className={"elementor-icon-list-item"}><span className={"elementor-icon-list-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-check"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" /></svg>{"\t\t\t\t\t\t"}</span><span className={"elementor-icon-list-text"}>Provided secure playground and toilet facilities for St Pauls School</span></li>
                                  <li className={"elementor-icon-list-item"}><span className={"elementor-icon-list-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-check"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" /></svg>{"\t\t\t\t\t\t"}</span><span className={"elementor-icon-list-text"}>Funding on site night security for St Pauls school to protect assets</span></li>
                                  <li className={"elementor-icon-list-item"}><span className={"elementor-icon-list-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-check"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M173.898 439.404l-166.4-166.4c-9.997-9.997-9.997-26.206 0-36.204l36.203-36.204c9.997-9.998 26.207-9.998 36.204 0L192 312.69 432.095 72.596c9.997-9.997 26.207-9.997 36.204 0l36.203 36.204c9.997 9.997 9.997 26.206 0 36.204l-294.4 294.401c-9.998 9.997-26.207 9.997-36.204-.001z" /></svg>{"\t\t\t\t\t\t"}</span><span className={"elementor-icon-list-text"}>Writing materials in excess of 30,000 exercise books and pens/pencils etc</span></li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-8d75bd7 e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-c8e7215 elementor-widget elementor-widget-heading"}>
                            <div className={"elementor-widget-container"}>
                              <h4 className={"elementor-heading-title elementor-size-default"}>The welcoming ceremony at Badumeh School near Soma, in November 2023:</h4>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-482a94e e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-64effd4 e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-ef393ba uael-aspect-ratio-16_9 elementor-widget elementor-widget-uael-modal-popup"}>
                              <div className={"elementor-widget-container"}>
                                <div className={"uael-modal-action-wrap elementor-widget-button"}>
                                  <div className={"uael-modal-action elementor-clickable uael-trigger uael-modal-icon-wrap uael-modal-icon"}>
                                    <svg aria-hidden="true" className={"e-font-icon-svg e-fas-play"} viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z" />
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-hxr9y7i e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-6033945 e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-0d87c94 e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-681fcae elementor-widget elementor-widget-image"}>
                                <div className={"elementor-widget-container"}>
                                  <img src="/site-assets/fe74cfc06460be3e.webp" loading="lazy" decoding="async" width="560" height="424" data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/happy-kids-in-new-class.webp" className={"attachment-full \x73ize-full wp-image-2473 entered litespeed-loaded"} alt="happy kids in new class" data-srcset="https://nicetobenice.org.uk/wp-content/uploads/2026/03/happy-kids-in-new-class.webp 560w, https://nicetobenice.org.uk/wp-content/uploads/2026/03/happy-kids-in-new-class-300x227.webp 300w" srcSet="/site-assets/fe74cfc06460be3e.webp 560w, /site-assets/6f1be8718f519235.webp 300w" sizes="(max-width: 560px) 100vw, 560px" />
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-125c7f5 elementor-widget elementor-widget-image"}>
                                <div className={"elementor-widget-container"}>
                                  <img src="/site-assets/f2640892b8a86d55.webp" loading="lazy" decoding="async" width="560" height="396" data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/opening-ceremony-new-classroomn.webp" className={"attachment-full \x73ize-full wp-image-2474 entered litespeed-loaded"} alt="opening ceremony new classroom" data-srcset="https://nicetobenice.org.uk/wp-content/uploads/2026/03/opening-ceremony-new-classroomn.webp 560w, https://nicetobenice.org.uk/wp-content/uploads/2026/03/opening-ceremony-new-classroomn-300x212.webp 300w" srcSet="/site-assets/f2640892b8a86d55.webp 560w, /site-assets/1e7ef7745f18f427.webp 300w" sizes="(max-width: 560px) 100vw, 560px" />
                                </div>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-61f6bb0 e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-cc416eb elementor-widget elementor-widget-menu-anchor"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-menu-anchor"} id="getinvolved" />
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-f286b5c elementor-widget elementor-widget-heading"}>
                                <div className={"elementor-widget-container"}>
                                  <p className={"elementor-heading-title elementor-size-default"}>Get Involved</p>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-0156fec elementor-widget elementor-widget-heading"}>
                                <div className={"elementor-widget-container"}>
                                  <h2 className={"elementor-heading-title elementor-size-default"}>Help us to transform lives</h2>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-8436230 elementor-widget elementor-widget-text-editor"}>
                                <div className={"elementor-widget-container"}>
                                  <p>We need your help to transform more lives. There are so many meaningful ways you can get involved and experience just how nice it feels to be nice!</p>
                                  <p>Whether you’d like to…</p>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-7e40cbd elementor-widget elementor-widget-text-editor"}>
                                <div className={"elementor-widget-container"}>
                                  <ul>
                                    <li>Donate school materials, uniforms, books, or sports equipment</li>
                                    <li>Donate your professional services</li>
                                    <li>Sponsor a child’s education</li>
                                    <li>Become a valued volunteer</li>
                                    <li>Run a fundraising event</li>
                                  </ul>
                                  <p>— we’d love to hear from you!</p>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-dad1c68 elementor-widget elementor-widget-text-editor"}>
                                <div className={"elementor-widget-container"}>
                                  <p>Every contribution, big or small, makes a real difference. The more hands and hearts that join us, the more we can support education and unlock brighter futures in The Gambia.</p>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-f4a08ae elementor-widget elementor-widget-text-editor"}>
                                <div className={"elementor-widget-container"}>
                                  <p>Get in touch today and together we can make significant and lasting change.</p>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-666ffa4 elementor-align-right elementor-widget elementor-widget-button"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-button-wrapper"}>
                                    <a className={"elementor-button elementor-button-link elementor-size-sm"} href="/contact">
                                      <span className={"elementor-button-content-wrapper"}>
                                        <span className={"elementor-button-text"}>Contact Us</span>
                                      </span>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-rq0dudb e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-3828569 e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-c87b5fc elementor-widget elementor-widget-image-box"}>
                              <div className={"elementor-widget-container"}>
                                <div className={"elementor-image-box-wrapper"}>
                                  <div className={"elementor-image-box-content"}>
                                    <h2 className={"elementor-image-box-title"}>Inspiring tales of transformation</h2>
                                    <p className={"elementor-image-box-description"}>Get inspired by the remarkable stories of transformation through our non-profit organisation. Join us in making a positive impact today.</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className={"elementor-element elementor-element-5d16a15 e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-bb62865 e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-fa4fe23 e-con-full e-flex e-con e-child"}>
                                <div className={"elementor-element elementor-element-af9f4fd elementor-position-top elementor-widget elementor-widget-image-box"}>
                                  <div className={"elementor-widget-container"}>
                                    <div className={"elementor-image-box-wrapper"}>
                                      <figure className={"elementor-image-box-img"}>
                                        <img src="/site-assets/1bbd8df706439c7d.webp" loading="lazy" decoding="async" width="750" height="563" data-src="https://nicetobenice.org.uk/wp-content/uploads/2025/02/electricity-to-building.webp" className={"attachment-full \x73ize-full wp-image-2430 entered litespeed-loaded"} alt="electricity to school building" data-srcset="https://nicetobenice.org.uk/wp-content/uploads/2025/02/electricity-to-building.webp 750w, https://nicetobenice.org.uk/wp-content/uploads/2025/02/electricity-to-building-300x225.webp 300w, https://nicetobenice.org.uk/wp-content/uploads/2025/02/electricity-to-building-600x450.webp 600w" srcSet="/site-assets/1bbd8df706439c7d.webp 750w, /site-assets/26315fdf3bcca6fe.webp 300w, /site-assets/f2786bfad5ac69dc.webp 600w" sizes="(max-width: 750px) 100vw, 750px" />
                                      </figure>
                                      <div className={"elementor-image-box-content"}>
                                        <h5 className={"elementor-image-box-title"}> New Classroom at St Paul’s School</h5>
                                        <p className={"elementor-image-box-description"}>In November 2024, we proudly opened a new, modern classroom at St Paul’s School in Sanyang, The Gambia. Funded entirely by our generous donors, this £12,000 project marks N2BN’s first fully project-managed classroom build.</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"elementor-element elementor-element-702c5a4 elementor-widget elementor-widget-button"}>
                                  <div className={"elementor-widget-container"}>
                                    <div className={"elementor-button-wrapper"}>
                                      <a className={"elementor-button elementor-button-link elementor-size-sm"} href="/building-a-brighter-future-our-new-classroom-at-st-pauls-school">
                                        <span className={"elementor-button-content-wrapper"}>{"\n"}<span className={"elementor-button-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-long-arrow-alt-right"} viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M313.941 216H12c-6.627 0-12 5.373-12 12v56c0 6.627 5.373 12 12 12h301.941v46.059c0 21.382 25.851 32.09 40.971 16.971l86.059-86.059c9.373-9.373 9.373-24.569 0-33.941l-86.059-86.059c-15.119-15.119-40.971-4.411-40.971 16.971V216z" /></svg>{"\t\t\t"}</span>{"\n"}<span className={"elementor-button-text"}>Read This News Story</span>{"\n"}</span>
                                      </a>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-3def743 e-con-full e-flex e-con e-child"}>
                              <div className={"elementor-element elementor-element-495e021 e-con-full e-flex e-con e-child"}>
                                <div className={"elementor-element elementor-element-8b2783f elementor-position-top elementor-widget elementor-widget-image-box"}>
                                  <div className={"elementor-widget-container"}>
                                    <div className={"elementor-image-box-wrapper"}>
                                      <figure className={"elementor-image-box-img"}>
                                        <img src="/site-assets/8a7ed7320e8429b3.webp" loading="lazy" decoding="async" width="650" height="488" data-src="https://nicetobenice.org.uk/wp-content/uploads/2025/02/electricity-st-pauls-gambia.webp" className={"attachment-full \x73ize-full wp-image-2426 entered litespeed-loaded"} alt="Electricity pole and wires for St Pauls school" data-srcset="https://nicetobenice.org.uk/wp-content/uploads/2025/02/electricity-st-pauls-gambia.webp 650w, https://nicetobenice.org.uk/wp-content/uploads/2025/02/electricity-st-pauls-gambia-300x225.webp 300w, https://nicetobenice.org.uk/wp-content/uploads/2025/02/electricity-st-pauls-gambia-600x450.webp 600w" srcSet="/site-assets/8a7ed7320e8429b3.webp 650w, /site-assets/04096a4a41f052ab.webp 300w, /site-assets/7b5d52f0542f1270.webp 600w" sizes="(max-width: 650px) 100vw, 650px" />
                                      </figure>
                                      <div className={"elementor-image-box-content"}>
                                        <h5 className={"elementor-image-box-title"}>A Better Education for Everyone</h5>
                                        <p className={"elementor-image-box-description"}>N2BN connected the entire St Paul’s School to electricity, wiring all buildings and installing essential fixtures.  The buildings now benefit from ceiling fans, internal and external lighting, security lights and power points across all classrooms.</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className={"elementor-element elementor-element-bc0a7ef elementor-widget elementor-widget-button"}>
                                  <div className={"elementor-widget-container"}>
                                    <div className={"elementor-button-wrapper"}>
                                      <a className={"elementor-button elementor-button-link elementor-size-sm"} href="/powering-learning-electricity-for-st-pauls-school">
                                        <span className={"elementor-button-content-wrapper"}>{"\n"}<span className={"elementor-button-icon"}>{"\n"}<svg aria-hidden="true" className={"e-font-icon-svg e-fas-long-arrow-alt-right"} viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M313.941 216H12c-6.627 0-12 5.373-12 12v56c0 6.627 5.373 12 12 12h301.941v46.059c0 21.382 25.851 32.09 40.971 16.971l86.059-86.059c9.373-9.373 9.373-24.569 0-33.941l-86.059-86.059c-15.119-15.119-40.971-4.411-40.971 16.971V216z" /></svg>{"\t\t\t"}</span>{"\n"}<span className={"elementor-button-text"}>Read This News Story</span>{"\n"}</span>
                                      </a>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className={"elementor-element elementor-element-fd974d5 e-con-full e-flex e-con e-child"}>
                            <div className={"elementor-element elementor-element-af35eb7 elementor-widget elementor-widget-heading"}>
                              <div className={"elementor-widget-container"}>
                                <h3 className={"elementor-heading-title elementor-size-default"}>Our Partners</h3>
                              </div>
                            </div>
                            <div className={"elementor-element elementor-element-0ad30b3 elementor-arrows-position-outside elementor-widget elementor-widget-image-carousel e-widget-swiper"}>
                              <div className={"elementor-widget-container"}>
                                <div className={isMobile ? "elementor-image-carousel-wrapper swiper swiper-initialized swiper-horizontal swiper-pointer-events swiper-backface-hidden" : "elementor-image-carousel-wrapper swiper swiper-initialized swiper-horizontal swiper-pointer-events"} role="region" aria-roledescription="carousel" aria-label="Image Carousel" dir="ltr" data-site-import-carousel-root="0">
                                  <div data-import-track-0={slidePosition0 ? "active" : undefined} ref={node => { slideTrack0.current = node; }} style={{ ...({ transform: "translate3d(-1087px, 0px, 0px)", transitionDuration: "0ms" }), "--import-slide-offset": slidePosition0 ? -slidePosition0.offset + "px" : undefined } as CSSProperties} className={"elementor-image-carousel swiper-wrapper"} aria-live="off" id="swiper-wrapper-cab611035cc526ec9" data-site-import-responsive="435">
                                    <div className={"swiper-slide swiper-slide-duplicate swiper-slide-duplicate-active"} role="group" aria-roledescription="slide" aria-label="1 / 5" style={{ width: "210.4px", marginRight: "7px" }} aria-hidden="true" inert>
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/c566ca8f906fd1a8.jpg" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/wincheapschool.jpg" alt="wincheap school" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide swiper-slide-duplicate swiper-slide-duplicate-next"} role="group" aria-roledescription="slide" aria-label="2 / 5" style={{ width: "210.4px", marginRight: "7px" }} aria-hidden="true" inert>
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/c7af3815b28aacd1.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/hernebayharriersfootball.png" alt="Herne Bay Harriers Football Club" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="3 / 5" style={{ width: "210.4px", marginRight: "7px" }} aria-hidden="true" inert>
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/58dfeaf8a4568198.jpg" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/chathamgrammer.jpg" alt="Chatham Grammer School" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="4 / 5" style={{ width: "210.4px", marginRight: "7px" }} aria-hidden="true" inert>
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/c76e9c62fd90952c.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/bromptonacademy.png" alt="Brompton Academy" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide swiper-slide-duplicate swiper-slide-prev"} role="group" aria-roledescription="slide" aria-label="5 / 5" style={{ width: "210.4px", marginRight: "7px" }} aria-hidden="true" inert>
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/3357a945d816880a.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/ADM.png" alt="ADM Computing" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide swiper-slide-active"} role="group" aria-roledescription="slide" aria-label="1 / 5" style={{ width: "210.4px", marginRight: "7px" }} data-site-import-responsive="451">
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/c566ca8f906fd1a8.jpg" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/wincheapschool.jpg" alt="wincheap school" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide swiper-slide-next"} role="group" aria-roledescription="slide" aria-label="2 / 5" style={{ width: "210.4px", marginRight: "7px" }} data-site-import-responsive="454">
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/c7af3815b28aacd1.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/hernebayharriersfootball.png" alt="Herne Bay Harriers Football Club" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="3 / 5" style={{ width: "210.4px", marginRight: "7px" }} data-site-import-responsive="457">
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/58dfeaf8a4568198.jpg" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/chathamgrammer.jpg" alt="Chatham Grammer School" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="4 / 5" style={{ width: "210.4px", marginRight: "7px" }} data-site-import-responsive="460">
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/c76e9c62fd90952c.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/bromptonacademy.png" alt="Brompton Academy" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide swiper-slide-duplicate-prev"} role="group" aria-roledescription="slide" aria-label="5 / 5" style={{ width: "210.4px", marginRight: "7px" }} data-site-import-responsive="463">
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/3357a945d816880a.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/ADM.png" alt="ADM Computing" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide swiper-slide-duplicate swiper-slide-duplicate-active"} role="group" aria-roledescription="slide" aria-label="1 / 5" style={{ width: "210.4px", marginRight: "7px" }} aria-hidden="true" inert>
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/c566ca8f906fd1a8.jpg" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/wincheapschool.jpg" alt="wincheap school" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide swiper-slide-duplicate swiper-slide-duplicate-next"} role="group" aria-roledescription="slide" aria-label="2 / 5" style={{ width: "210.4px", marginRight: "7px" }} aria-hidden="true" inert>
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/c7af3815b28aacd1.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/hernebayharriersfootball.png" alt="Herne Bay Harriers Football Club" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="3 / 5" style={{ width: "210.4px", marginRight: "7px" }} aria-hidden="true" inert>
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/58dfeaf8a4568198.jpg" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/chathamgrammer.jpg" alt="Chatham Grammer School" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="4 / 5" style={{ width: "210.4px", marginRight: "7px" }} aria-hidden="true" inert>
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/c76e9c62fd90952c.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/bromptonacademy.png" alt="Brompton Academy" loading="eager" />
                                      </figure>
                                    </div>
                                    <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="5 / 5" style={{ width: "210.4px", marginRight: "7px" }} aria-hidden="true" inert>
                                      <figure className={"swiper-slide-inner"}>
                                        <img src="/site-assets/3357a945d816880a.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/ADM.png" alt="ADM Computing" loading="eager" />
                                      </figure>
                                    </div>
                                  </div>
                                  <div aria-disabled={slidePosition0 !== null && slidePosition0.offset <= 1} className={["elementor-swiper-button elementor-swiper-button-prev", (slidePosition0 !== null && slidePosition0.offset <= 1) && "swiper-button-disabled"].filter(Boolean).join(" ")} onClick={event => { event.preventDefault(); event.stopPropagation(); moveslideTrack0(-1); }} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.currentTarget.click(); } }} role="button" tabIndex={0} aria-label="Previous slide" aria-controls="swiper-wrapper-cab611035cc526ec9">
                                    <svg aria-hidden="true" className={"e-font-icon-svg e-eicon-chevron-left"} viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M646 125C629 125 613 133 604 142L308 442C296 454 292 471 292 487 292 504 296 521 308 533L604 854C617 867 629 875 646 875 663 875 679 871 692 858 704 846 713 829 713 812 713 796 708 779 692 767L438 487 692 225C700 217 708 204 708 187 708 171 704 154 692 142 675 129 663 125 646 125Z" />
                                    </svg>
                                  </div>
                                  <div aria-disabled={slidePosition0 !== null && slidePosition0.offset >= slidePosition0.maximum - 1} className={["elementor-swiper-button elementor-swiper-button-next", (slidePosition0 !== null && slidePosition0.offset >= slidePosition0.maximum - 1) && "swiper-button-disabled"].filter(Boolean).join(" ")} onClick={event => { event.preventDefault(); event.stopPropagation(); moveslideTrack0(1); }} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.currentTarget.click(); } }} role="button" tabIndex={0} aria-label="Next slide" aria-controls="swiper-wrapper-cab611035cc526ec9">
                                    <svg aria-hidden="true" className={"e-font-icon-svg e-eicon-chevron-right"} viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                                      <path d="M696 533C708 521 713 504 713 487 713 471 708 454 696 446L400 146C388 133 375 125 354 125 338 125 325 129 313 142 300 154 292 171 292 187 292 204 296 221 308 233L563 492 304 771C292 783 288 800 288 817 288 833 296 850 308 863 321 871 338 875 354 875 371 875 388 867 400 854L696 533Z" />
                                    </svg>
                                  </div>
                                  <span className={"swiper-notification"} aria-live="assertive" aria-atomic="true" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <section className={"elementor-section elementor-top-section elementor-element elementor-element-ktr1zpj elementor-section-boxed elementor-section-height-default elementor-section-height-default"}>
                        <div className={"elementor-container elementor-column-gap-no"}>
                          <div className={"elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-4b6017f"}>
                            <div className={"elementor-widget-wrap elementor-element-populated e-swiper-container"}>
                              <div className={"elementor-element elementor-element-41d803a elementor-widget elementor-widget-heading"}>
                                <div className={"elementor-widget-container"}>
                                  <h3 className={"elementor-heading-title elementor-size-default"}>Our SPONSORS</h3>
                                </div>
                              </div>
                              <div className={"elementor-element elementor-element-fc0b37c elementor-arrows-position-outside elementor-widget elementor-widget-image-carousel e-widget-swiper"}>
                                <div className={"elementor-widget-container"}>
                                  <div className={"elementor-image-carousel-wrapper swiper swiper-initialized swiper-horizontal swiper-pointer-events"} role="region" aria-roledescription="carousel" aria-label="Image Carousel" dir="ltr" data-site-import-carousel-root="1">
                                    <div data-import-track-1={slidePosition3 ? "active" : undefined} ref={node => { slideTrack1.current = node; }} style={{ ...({ transform: "translate3d(-1180px, 0px, 0px)", transitionDuration: "0ms" }), "--import-slide-offset": slidePosition3 ? -slidePosition3.offset + "px" : undefined } as CSSProperties} className={"elementor-image-carousel swiper-wrapper"} aria-live="off" id="swiper-wrapper-c7cc85a63dd0b5bb" data-site-import-responsive="497">
                                      <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="8 / 12" style={{ width: "136px", marginRight: "100px" }} aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/466dca5eb7fe0426.gif" decoding="async" className={"swiper-slide-image"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/GWWilson.gif" alt="GW Wilson" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="9 / 12" style={{ width: "136px", marginRight: "100px" }} aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/dd7c906078460b36.png" decoding="async" className={"swiper-slide-image"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/evolve.png" alt="Evolve" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="10 / 12" style={{ width: "136px", marginRight: "100px" }} aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/39555dc45fdbc8a4.png" decoding="async" className={"swiper-slide-image"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/eksofficeequipment.png" alt="EKS Office Equipment" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="11 / 12" style={{ width: "136px", marginRight: "100px" }} aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/c653eb699e96e21b.jpg" decoding="async" className={"swiper-slide-image"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/drekitchen.jpg" alt="Dre's Kitchen" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide swiper-slide-duplicate swiper-slide-prev"} role="group" aria-roledescription="slide" aria-label="12 / 12" style={{ width: "136px", marginRight: "100px" }} aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/0f92f1d99b70e4f8.png" decoding="async" className={"swiper-slide-image"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/Saxonis-logo.png" alt="Saxonis logo" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide swiper-slide-active"} role="group" aria-roledescription="slide" aria-label="1 / 12" style={{ width: "136px", marginRight: "100px" }} data-site-import-responsive="513">
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/bbdaf859f88fdb07.jpg" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/thomascookairlines.jpg" alt="Thomas Cook Airlines" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide swiper-slide-next"} role="group" aria-roledescription="slide" aria-label="2 / 12" style={{ width: "136px", marginRight: "100px" }} data-site-import-responsive="516">
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/a50805f33974200d.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/taylormeats.png" alt="Taylor Meats" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="3 / 12" style={{ width: "136px", marginRight: "100px" }} data-site-import-responsive="519">
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/cd656cf7aee471c5.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/rnmroofing.png" alt="RNM Roofing" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="4 / 12" style={{ width: "136px", marginRight: "100px" }} data-site-import-responsive="522">
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/01bfceb7c6f6633c.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/nagual.png" alt="Nagual Creation" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="5 / 12" style={{ width: "136px", marginRight: "100px" }} data-site-import-responsive="525">
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/68eb0fe05a54b698.jpg" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/lehanetravel.jpg" alt="Lehane Travel" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="6 / 12" style={{ width: "136px", marginRight: "100px" }} data-site-import-responsive="528" aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/2277bc4bd2813688.jpg" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/kelvinhousedental.jpg" alt="Kelvin House Dental Practice" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="7 / 12" style={{ width: "136px", marginRight: "100px" }} data-site-import-responsive="531" aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/3e97cf2c4b8921bd.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/johnspence_arnold.png" alt="John Spence-Arnold" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="8 / 12" style={{ width: "136px", marginRight: "100px" }} data-site-import-responsive="534" aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/466dca5eb7fe0426.gif" decoding="async" className={"swiper-slide-image"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/GWWilson.gif" alt="GW Wilson" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="9 / 12" style={{ width: "136px", marginRight: "100px" }} data-site-import-responsive="537" aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/dd7c906078460b36.png" decoding="async" className={"swiper-slide-image"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/evolve.png" alt="Evolve" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="10 / 12" style={{ width: "136px", marginRight: "100px" }} data-site-import-responsive="540" aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/39555dc45fdbc8a4.png" decoding="async" className={"swiper-slide-image"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/eksofficeequipment.png" alt="EKS Office Equipment" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="11 / 12" style={{ width: "136px", marginRight: "100px" }} data-site-import-responsive="543" aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/c653eb699e96e21b.jpg" decoding="async" className={"swiper-slide-image"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/drekitchen.jpg" alt="Dre's Kitchen" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide swiper-slide-duplicate-prev"} role="group" aria-roledescription="slide" aria-label="12 / 12" style={{ width: "136px", marginRight: "100px" }} data-site-import-responsive="546" aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/0f92f1d99b70e4f8.png" decoding="async" className={"swiper-slide-image"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/Saxonis-logo.png" alt="Saxonis logo" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide swiper-slide-duplicate swiper-slide-duplicate-active"} role="group" aria-roledescription="slide" aria-label="1 / 12" style={{ width: "136px", marginRight: "100px" }} aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/bbdaf859f88fdb07.jpg" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/thomascookairlines.jpg" alt="Thomas Cook Airlines" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide swiper-slide-duplicate swiper-slide-duplicate-next"} role="group" aria-roledescription="slide" aria-label="2 / 12" style={{ width: "136px", marginRight: "100px" }} aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/a50805f33974200d.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/taylormeats.png" alt="Taylor Meats" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="3 / 12" style={{ width: "136px", marginRight: "100px" }} aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/cd656cf7aee471c5.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/rnmroofing.png" alt="RNM Roofing" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="4 / 12" style={{ width: "136px", marginRight: "100px" }} aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/01bfceb7c6f6633c.png" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/nagual.png" alt="Nagual Creation" loading="eager" />
                                        </figure>
                                      </div>
                                      <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="5 / 12" style={{ width: "136px", marginRight: "100px" }} aria-hidden="true" inert>
                                        <figure className={"swiper-slide-inner"}>
                                          <img src="/site-assets/68eb0fe05a54b698.jpg" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/lehanetravel.jpg" alt="Lehane Travel" loading="eager" />
                                        </figure>
                                      </div>
                                    </div>
                                    <div aria-disabled={slidePosition3 !== null && slidePosition3.offset <= 1} className={["elementor-swiper-button elementor-swiper-button-prev", (slidePosition3 !== null && slidePosition3.offset <= 1) && "swiper-button-disabled"].filter(Boolean).join(" ")} onClick={event => { event.preventDefault(); event.stopPropagation(); moveslideTrack1(-1); }} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.currentTarget.click(); } }} role="button" tabIndex={0} aria-label="Previous slide" aria-controls="swiper-wrapper-c7cc85a63dd0b5bb">
                                      <svg aria-hidden="true" className={"e-font-icon-svg e-eicon-chevron-left"} viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M646 125C629 125 613 133 604 142L308 442C296 454 292 471 292 487 292 504 296 521 308 533L604 854C617 867 629 875 646 875 663 875 679 871 692 858 704 846 713 829 713 812 713 796 708 779 692 767L438 487 692 225C700 217 708 204 708 187 708 171 704 154 692 142 675 129 663 125 646 125Z" />
                                      </svg>
                                    </div>
                                    <div aria-disabled={slidePosition3 !== null && slidePosition3.offset >= slidePosition3.maximum - 1} className={["elementor-swiper-button elementor-swiper-button-next", (slidePosition3 !== null && slidePosition3.offset >= slidePosition3.maximum - 1) && "swiper-button-disabled"].filter(Boolean).join(" ")} onClick={event => { event.preventDefault(); event.stopPropagation(); moveslideTrack1(1); }} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.currentTarget.click(); } }} role="button" tabIndex={0} aria-label="Next slide" aria-controls="swiper-wrapper-c7cc85a63dd0b5bb">
                                      <svg aria-hidden="true" className={"e-font-icon-svg e-eicon-chevron-right"} viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M696 533C708 521 713 504 713 487 713 471 708 454 696 446L400 146C388 133 375 125 354 125 338 125 325 129 313 142 300 154 292 171 292 187 292 204 296 221 308 233L563 492 304 771C292 783 288 800 288 817 288 833 296 850 308 863 321 871 338 875 354 875 371 875 388 867 400 854L696 533Z" />
                                      </svg>
                                    </div>
                                    <span className={"swiper-notification"} aria-live="assertive" aria-atomic="true" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </section>
                      <div className={"elementor-element elementor-element-9a52bb6 e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-448b127 elementor-widget elementor-widget-heading"}>
                            <div className={"elementor-widget-container"}>
                              <h5 className={"elementor-heading-title elementor-size-default"}>our work in images</h5>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={"elementor-element elementor-element-3bbf2e6 e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
                        <div className={"e-con-inner"}>
                          <div className={"elementor-element elementor-element-0ff2ca1 elementor-arrows-position-inside elementor-pagination-position-outside elementor-widget elementor-widget-image-carousel e-widget-swiper"}>
                            <div className={"elementor-widget-container"}>
                              <div className={isMobile ? "elementor-image-carousel-wrapper swiper swiper-initialized swiper-horizontal swiper-pointer-events swiper-backface-hidden" : "elementor-image-carousel-wrapper swiper swiper-initialized swiper-horizontal swiper-pointer-events"} role="region" aria-roledescription="carousel" aria-label="Image Carousel" dir="ltr" data-site-import-carousel-root="2">
                                <div data-import-track-2={slidePosition6 ? "active" : undefined} ref={node => { slideTrack2.current = node; }} style={{ ...({ transform: "translate3d(-1140px, 0px, 0px)", transitionDuration: "0ms" }), "--import-slide-offset": slidePosition6 ? -slidePosition6.offset + "px" : undefined } as CSSProperties} className={"elementor-image-carousel swiper-wrapper"} aria-live="off" id="swiper-wrapper-d810ffb10fb5a6e7e8" data-site-import-responsive="580">
                                  <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="4 / 6" style={{ width: "380px" }} aria-hidden="true" inert>
                                    <figure className={"swiper-slide-inner"}>
                                      <img src="/site-assets/4ea36fe53911cd23.webp" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/team-community_elders_2018visit.webp" alt="team with community elders 2018 visit" loading="eager" />
                                    </figure>
                                  </div>
                                  <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="5 / 6" style={{ width: "380px" }} aria-hidden="true" inert>
                                    <figure className={"swiper-slide-inner"}>
                                      <img src="/site-assets/0677ee57d0452dce.webp" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/little-hands.webp" alt="childrens hands" loading="eager" />
                                    </figure>
                                  </div>
                                  <div className={"swiper-slide swiper-slide-duplicate swiper-slide-prev"} role="group" aria-roledescription="slide" aria-label="6 / 6" style={{ width: "380px" }} aria-hidden="true" inert>
                                    <figure className={"swiper-slide-inner"}>
                                      <img src="/site-assets/494064464b0310af.webp" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/richard-jason.webp" alt="Richard and Jason" loading="eager" />
                                    </figure>
                                  </div>
                                  <div className={"swiper-slide swiper-slide-active"} role="group" aria-roledescription="slide" aria-label="1 / 6" style={{ width: "380px" }} data-site-import-responsive="590">
                                    <figure className={"swiper-slide-inner"}>
                                      <img src="/site-assets/6527073b9001d2ba.webp" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/kids-with-books.webp" alt="kids with books" loading="eager" />
                                    </figure>
                                  </div>
                                  <div className={"swiper-slide swiper-slide-next"} role="group" aria-roledescription="slide" aria-label="2 / 6" style={{ width: "380px" }} data-site-import-responsive="593">
                                    <figure className={"swiper-slide-inner"}>
                                      <img src="/site-assets/ead2388b957ec19f.webp" decoding="async" className={"swiper-slide-image"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/kids_with_supplies-x650.webp" alt="kids with supplies" loading="eager" />
                                    </figure>
                                  </div>
                                  <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="3 / 6" style={{ width: "380px" }} data-site-import-responsive="596">
                                    <figure className={"swiper-slide-inner"}>
                                      <img src="/site-assets/bb03dfc89246fa87.webp" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/team-school-gambia.webp" alt="team at school in Gambia" loading="eager" />
                                    </figure>
                                  </div>
                                  <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="4 / 6" style={{ width: "380px" }} data-site-import-responsive="599" aria-hidden="true" inert>
                                    <figure className={"swiper-slide-inner"}>
                                      <img src="/site-assets/4ea36fe53911cd23.webp" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/team-community_elders_2018visit.webp" alt="team with community elders 2018 visit" loading="eager" />
                                    </figure>
                                  </div>
                                  <div className={"swiper-slide"} role="group" aria-roledescription="slide" aria-label="5 / 6" style={{ width: "380px" }} data-site-import-responsive="602" aria-hidden="true" inert>
                                    <figure className={"swiper-slide-inner"}>
                                      <img src="/site-assets/0677ee57d0452dce.webp" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/little-hands.webp" alt="childrens hands" loading="eager" />
                                    </figure>
                                  </div>
                                  <div className={"swiper-slide swiper-slide-duplicate-prev"} role="group" aria-roledescription="slide" aria-label="6 / 6" style={{ width: "380px" }} data-site-import-responsive="605" aria-hidden="true" inert>
                                    <figure className={"swiper-slide-inner"}>
                                      <img src="/site-assets/494064464b0310af.webp" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/richard-jason.webp" alt="Richard and Jason" loading="eager" />
                                    </figure>
                                  </div>
                                  <div className={"swiper-slide swiper-slide-duplicate swiper-slide-duplicate-active"} role="group" aria-roledescription="slide" aria-label="1 / 6" style={{ width: "380px" }} aria-hidden="true" inert>
                                    <figure className={"swiper-slide-inner"}>
                                      <img src="/site-assets/6527073b9001d2ba.webp" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/kids-with-books.webp" alt="kids with books" loading="eager" />
                                    </figure>
                                  </div>
                                  <div className={"swiper-slide swiper-slide-duplicate swiper-slide-duplicate-next"} role="group" aria-roledescription="slide" aria-label="2 / 6" style={{ width: "380px" }} aria-hidden="true" inert>
                                    <figure className={"swiper-slide-inner"}>
                                      <img src="/site-assets/ead2388b957ec19f.webp" decoding="async" className={"swiper-slide-image"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/kids_with_supplies-x650.webp" alt="kids with supplies" loading="eager" />
                                    </figure>
                                  </div>
                                  <div className={"swiper-slide swiper-slide-duplicate"} role="group" aria-roledescription="slide" aria-label="3 / 6" style={{ width: "380px" }} aria-hidden="true" inert>
                                    <figure className={"swiper-slide-inner"}>
                                      <img src="/site-assets/bb03dfc89246fa87.webp" decoding="async" className={"swiper-slide-image entered litespeed-loaded"} data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/team-school-gambia.webp" alt="team at school in Gambia" loading="eager" />
                                    </figure>
                                  </div>
                                </div>
                                <div aria-disabled={slidePosition6 !== null && slidePosition6.offset <= 1} className={["elementor-swiper-button elementor-swiper-button-prev", (slidePosition6 !== null && slidePosition6.offset <= 1) && "swiper-button-disabled"].filter(Boolean).join(" ")} onClick={event => { event.preventDefault(); event.stopPropagation(); moveslideTrack2(-1); }} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.currentTarget.click(); } }} role="button" tabIndex={0} aria-label="Previous slide" aria-controls="swiper-wrapper-d810ffb10fb5a6e7e8">
                                  <svg aria-hidden="true" className={"e-font-icon-svg e-eicon-chevron-left"} viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M646 125C629 125 613 133 604 142L308 442C296 454 292 471 292 487 292 504 296 521 308 533L604 854C617 867 629 875 646 875 663 875 679 871 692 858 704 846 713 829 713 812 713 796 708 779 692 767L438 487 692 225C700 217 708 204 708 187 708 171 704 154 692 142 675 129 663 125 646 125Z" />
                                  </svg>
                                </div>
                                <div aria-disabled={slidePosition6 !== null && slidePosition6.offset >= slidePosition6.maximum - 1} className={["elementor-swiper-button elementor-swiper-button-next", (slidePosition6 !== null && slidePosition6.offset >= slidePosition6.maximum - 1) && "swiper-button-disabled"].filter(Boolean).join(" ")} onClick={event => { event.preventDefault(); event.stopPropagation(); moveslideTrack2(1); }} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.currentTarget.click(); } }} role="button" tabIndex={0} aria-label="Next slide" aria-controls="swiper-wrapper-d810ffb10fb5a6e7e8">
                                  <svg aria-hidden="true" className={"e-font-icon-svg e-eicon-chevron-right"} viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M696 533C708 521 713 504 713 487 713 471 708 454 696 446L400 146C388 133 375 125 354 125 338 125 325 129 313 142 300 154 292 171 292 187 292 204 296 221 308 233L563 492 304 771C292 783 288 800 288 817 288 833 296 850 308 863 321 871 338 875 354 875 371 875 388 867 400 854L696 533Z" />
                                  </svg>
                                </div>
                                <div className={"swiper-pagination swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal"}>
                                  <span className={"swiper-pagination-bullet swiper-pagination-bullet-active"} role="button" aria-label="Go to slide 1" tabIndex={0} aria-current="true" />
                                  <span className={"swiper-pagination-bullet"} role="button" aria-label="Go to slide 2" />
                                  <span className={"swiper-pagination-bullet"} role="button" aria-label="Go to slide 3" />
                                  <span className={"swiper-pagination-bullet"} role="button" aria-label="Go to slide 4" />
                                  <span className={"swiper-pagination-bullet"} role="button" aria-label="Go to slide 5" />
                                  <span className={"swiper-pagination-bullet"} role="button" aria-label="Go to slide 6" />
                                </div>
                                <span className={"swiper-notification"} aria-live="assertive" aria-atomic="true" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <ImportedSection />
                    </div>
                  </div>
                </article>
              </main>
            </div>
          </div>
        </div>
        <ImportedFooterMoreInfo />
      </div>
      <span id="elementor-device-mode" className={"elementor-screen-only"} />
      <svg style={{ display: "none" }} className={"e-font-icon-svg-symbols"} />
      <img src="/site-assets/ac3565ecd3f31448.gif" alt="" width="6" height="5" id="wpstats" />
      <div className={"widget_shopping_cart_live_region screen-reader-text"} role="status" />
      <div id="1e86e87-overlay" data-autoplay="yes" className={"uael-modal-parent-wrapper uael-module-content uamodal-1e86e87 uael-aspect-ratio-16_9 -popup"}>
        <div id="modal-1e86e87" className={"uael-modal uael-modal-custom uael-modal-youtube uael-effect-1 uael-aspect-ratio-16_9"} role="dialog" aria-modal="true" tabIndex={-1} aria-labelledby="uael-modal-title-1e86e87" style={{ top: "112px", marginBottom: "20px" }} data-site-import-responsive="991">
          <div className={"uael-content"}>
            <div className={"uael-modal-title-wrap"}>
              <div id="uael-modal-title-1e86e87" className={"uael-modal-title elementor-inline-editing"}>Video</div>
            </div>
            <div className={"uael-modal-text uael-modal-content-data clearfix"}>
              <div className={"uael-video-wrap"}>
                <div className={"uael-modal-iframe uael-video-player"} data-src="youtube">
                  <div data-src="youtube">
                    <img src="/site-assets/0ebc218b8055062b.jpg" />
                    <div className={"play"} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <span className={"uael-modal-close uael-close-icon elementor-clickable uael-close-custom-top-right"} role="button" tabIndex={0} aria-label="Close">
          <svg aria-hidden="true" className={"e-font-icon-svg e-fas-times"} viewBox="0 0 352 512" xmlns="http://www.w3.org/2000/svg">
            <path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z" />
          </svg>
        </span>
        <div className={"uael-overlay"} />
      </div>
      <div id="ef393ba-overlay" data-autoplay="yes" className={"uael-modal-parent-wrapper uael-module-content uamodal-ef393ba uael-aspect-ratio-16_9 -popup"}>
        <div id="modal-ef393ba" className={"uael-modal uael-modal-custom uael-modal-youtube uael-effect-1 uael-aspect-ratio-16_9"} role="dialog" aria-modal="true" tabIndex={-1} aria-labelledby="uael-modal-title-ef393ba" style={{ top: "112px", marginBottom: "20px" }} data-site-import-responsive="1005">
          <div className={"uael-content"}>
            <div className={"uael-modal-title-wrap"}>
              <div id="uael-modal-title-ef393ba" className={"uael-modal-title elementor-inline-editing"}>Video</div>
            </div>
            <div className={"uael-modal-text uael-modal-content-data clearfix"}>
              <div className={"uael-video-wrap"}>
                <div className={"uael-modal-iframe uael-video-player"} data-src="youtube">
                  <div data-src="youtube">
                    <img src="/site-assets/afcf903739c0d514.jpg" />
                    <div className={"play"} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <span className={"uael-modal-close uael-close-icon elementor-clickable uael-close-custom-top-right"} role="button" tabIndex={0} aria-label="Close">
          <svg aria-hidden="true" className={"e-font-icon-svg e-fas-times"} viewBox="0 0 352 512" xmlns="http://www.w3.org/2000/svg">
            <path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z" />
          </svg>
        </span>
        <div className={"uael-overlay"} />
      </div>

    </>
  );
}

function ImportedHeader() {
  return (
    <header className={"site-header header-main-layout-1 ast-primary-menu-enabled ast-hide-custom-menu-mobile ast-builder-menu-toggle-icon ast-mobile-header-inline"} id="masthead" itemType="https://schema.org/WPHeader" itemScope itemID="#masthead">
      <div id="ast-desktop-header">
        <div className={"ast-main-header-wrap main-header-bar-wrap "}>
          <div className={"ast-primary-header-bar ast-primary-header main-header-bar site-header-focus-item"}>
            <div className={"site-primary-header-wrap ast-builder-grid-row-container site-header-focus-item ast-container"}>
              <div className={"ast-builder-grid-row ast-builder-grid-row-has-sides ast-builder-grid-row-no-center"}>
                <div className={"site-header-primary-section-left site-header-section ast-flex site-header-section-left"}>
                  <div className={"ast-builder-layout-element ast-flex site-header-focus-item"} data-section="title_tagline">
                    <div className={"site-branding ast-site-identity"} itemType="https://schema.org/Organization" itemScope>
                      <span className={"site-logo-img"}>
                        <a aria-current="page" className={"custom-logo-link"} href="/" rel="home">
                          <img src="/site-assets/408e286935c4c1cb.webp" width="180" height="176" data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/N2BN-trans-x180.webp" className={"custom-logo entered litespeed-loaded"} alt="Nice to be Nice CIO" decoding="async" loading="eager" />
                        </a>
                      </span>
                    </div>
                  </div>
                </div>
                <div className={"site-header-primary-section-right site-header-section ast-flex ast-grid-right-section"}>
                  <div className={"ast-builder-menu-1 ast-builder-menu ast-flex ast-builder-menu-1-focus-item ast-builder-layout-element site-header-focus-item"}>
                    <div className={"ast-main-header-bar-alignment"}>
                      <div className={"main-header-bar-navigation"}>
                        <nav className={"site-navigation ast-flex-grow-1 navigation-accessibility site-header-focus-item"} id="primary-site-navigation-desktop" aria-label="Primary Site Navigation" itemType="https://schema.org/SiteNavigationElement" itemScope>
                          <div className={"main-navigation ast-inline-flex"}>
                            <ul id="ast-hf-menu-1" className={"main-header-menu ast-menu-shadow ast-nav-menu ast-flex  submenu-with-border stack-on-mobile ast-mega-menu-enabled"}>
                              <li id="menu-item-2605" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-home current-menu-item page_item page-item-2560 current_page_item menu-item-2605"}>
                                <a className={"menu-link"} href="/">
                                  <span className={"ast-icon icon-arrow"}>
                                    <svg className={"ast-arrow-svg"} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="26px" height="16.043px" viewBox="57 35.171 26 16.043" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 57 35.171 26 16.043" } as any)}>
                                      <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
                                    </svg>
                                  </span>
                                  <span className={"menu-text"}>Home</span>
                                </a>
                              </li>
                              <li id="menu-item-1341" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-1341"}>
                                <a className={"menu-link"} href="/about">
                                  <span className={"ast-icon icon-arrow"}>
                                    <svg className={"ast-arrow-svg"} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="26px" height="16.043px" viewBox="57 35.171 26 16.043" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 57 35.171 26 16.043" } as any)}>
                                      <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
                                    </svg>
                                  </span>
                                  <span className={"menu-text"}>About</span>
                                </a>
                              </li>
                              <li id="menu-item-1634" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-1634"}>
                                <a className={"menu-link"} href="/supporters">
                                  <span className={"ast-icon icon-arrow"}>
                                    <svg className={"ast-arrow-svg"} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="26px" height="16.043px" viewBox="57 35.171 26 16.043" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 57 35.171 26 16.043" } as any)}>
                                      <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
                                    </svg>
                                  </span>
                                  <span className={"menu-text"}>Supporters</span>
                                </a>
                              </li>
                              <li id="menu-item-2118" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-2118"}>
                                <a className={"menu-link"} href="/team">
                                  <span className={"ast-icon icon-arrow"}>
                                    <svg className={"ast-arrow-svg"} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="26px" height="16.043px" viewBox="57 35.171 26 16.043" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 57 35.171 26 16.043" } as any)}>
                                      <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
                                    </svg>
                                  </span>
                                  <span className={"menu-text"}>Team</span>
                                </a>
                              </li>
                              <li id="menu-item-2547" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-2547"}>
                                <a className={"menu-link"} href="/news">
                                  <span className={"ast-icon icon-arrow"}>
                                    <svg className={"ast-arrow-svg"} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="26px" height="16.043px" viewBox="57 35.171 26 16.043" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 57 35.171 26 16.043" } as any)}>
                                      <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
                                    </svg>
                                  </span>
                                  <span className={"menu-text"}>News</span>
                                </a>
                              </li>
                              <li id="menu-item-1342" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-1342"}>
                                <a className={"menu-link"} href="/contact">
                                  <span className={"ast-icon icon-arrow"}>
                                    <svg className={"ast-arrow-svg"} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="26px" height="16.043px" viewBox="57 35.171 26 16.043" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 57 35.171 26 16.043" } as any)}>
                                      <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
                                    </svg>
                                  </span>
                                  <span className={"menu-text"}>Contact</span>
                                </a>
                              </li>
                            </ul>
                          </div>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="ast-mobile-header" className={"ast-mobile-header-wrap "}>
        <div className={"ast-main-header-wrap main-header-bar-wrap"}>
          <div className={"ast-primary-header-bar ast-primary-header main-header-bar site-primary-header-wrap site-header-focus-item ast-builder-grid-row-layout-default ast-builder-grid-row-tablet-layout-default ast-builder-grid-row-mobile-layout-default"}>
            <div className={"ast-builder-grid-row ast-builder-grid-row-has-sides ast-builder-grid-row-no-center"}>
              <div className={"site-header-primary-section-left site-header-section ast-flex site-header-section-left"}>
                <div className={"ast-builder-layout-element ast-flex site-header-focus-item"} data-section="title_tagline">
                  <div className={"site-branding ast-site-identity"} itemType="https://schema.org/Organization" itemScope>
                    <span className={"site-logo-img"}>
                      <a aria-current="page" className={"custom-logo-link"} href="/" rel="home">
                        <img src="/site-assets/408e286935c4c1cb.webp" width="180" height="176" data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/03/N2BN-trans-x180.webp" className={"custom-logo entered litespeed-loaded"} alt="Nice to be Nice CIO" decoding="async" loading="eager" />
                      </a>
                    </span>
                  </div>
                </div>
              </div>
              <div className={"site-header-primary-section-right site-header-section ast-flex ast-grid-right-section"}>
                <div className={"ast-builder-layout-element ast-flex site-header-focus-item"} data-section="section-header-mobile-trigger">
                  <div className={"ast-button-wrap"}>
                    <button type="button" className={"menu-toggle main-header-menu-toggle ast-mobile-menu-trigger-fill"} aria-expanded="false" aria-label="Main menu toggle">
                      <span className={"mobile-menu-toggle-icon"}>
                        <span aria-hidden="true" className={"ahfb-svg-iconset ast-inline-flex svg-baseline"}>
                          <svg className={"ast-mobile-svg ast-menu2-svg"} fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="24" height="28" viewBox="0 0 24 28" {...({ version: "1.1" } as any)}>
                            <path d="M24 21v2c0 0.547-0.453 1-1 1h-22c-0.547 0-1-0.453-1-1v-2c0-0.547 0.453-1 1-1h22c0.547 0 1 0.453 1 1zM24 13v2c0 0.547-0.453 1-1 1h-22c-0.547 0-1-0.453-1-1v-2c0-0.547 0.453-1 1-1h22c0.547 0 1 0.453 1 1zM24 5v2c0 0.547-0.453 1-1 1h-22c-0.547 0-1-0.453-1-1v-2c0-0.547 0.453-1 1-1h22c0.547 0 1 0.453 1 1z" />
                          </svg>
                        </span>
                        <span aria-hidden="true" className={"ahfb-svg-iconset ast-inline-flex svg-baseline"}>
                          <svg className={"ast-mobile-svg ast-close-svg"} fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" {...({ version: "1.1" } as any)}>
                            <path d="M5.293 6.707l5.293 5.293-5.293 5.293c-0.391 0.391-0.391 1.024 0 1.414s1.024 0.391 1.414 0l5.293-5.293 5.293 5.293c0.391 0.391 1.024 0.391 1.414 0s0.391-1.024 0-1.414l-5.293-5.293 5.293-5.293c0.391-0.391 0.391-1.024 0-1.414s-1.024-0.391-1.414 0l-5.293 5.293-5.293-5.293c-0.391-0.391-1.024-0.391-1.414 0s-0.391 1.024 0 1.414z" />
                          </svg>
                        </span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"ast-mobile-header-content \x63ontent-align-flex-start "}>
          <div className={"ast-builder-menu-1 ast-builder-menu ast-flex ast-builder-menu-1-focus-item ast-builder-layout-element site-header-focus-item"}>
            <div className={"ast-main-header-bar-alignment"}>
              <div className={"main-header-bar-navigation"}>
                <nav className={"site-navigation ast-flex-grow-1 navigation-accessibility site-header-focus-item"} id="primary-site-navigation-mobile" aria-label="Primary Site Navigation" itemType="https://schema.org/SiteNavigationElement" itemScope>
                  <div className={"main-navigation ast-inline-flex"}>
                    <ul id="ast-hf-menu-1-mobile" className={"main-header-menu ast-menu-shadow ast-nav-menu ast-flex  submenu-with-border stack-on-mobile ast-mega-menu-enabled"}>
                      <li className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-home current-menu-item page_item page-item-2560 current_page_item menu-item-2605"}>
                        <a className={"menu-link"} href="/">
                          <span className={"ast-icon icon-arrow"}>
                            <svg className={"ast-arrow-svg"} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="26px" height="16.043px" viewBox="57 35.171 26 16.043" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 57 35.171 26 16.043" } as any)}>
                              <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
                            </svg>
                          </span>
                          <span className={"menu-text"}>Home</span>
                        </a>
                      </li>
                      <li className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-1341"}>
                        <a className={"menu-link"} href="/about">
                          <span className={"ast-icon icon-arrow"}>
                            <svg className={"ast-arrow-svg"} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="26px" height="16.043px" viewBox="57 35.171 26 16.043" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 57 35.171 26 16.043" } as any)}>
                              <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
                            </svg>
                          </span>
                          <span className={"menu-text"}>About</span>
                        </a>
                      </li>
                      <li className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-1634"}>
                        <a className={"menu-link"} href="/supporters">
                          <span className={"ast-icon icon-arrow"}>
                            <svg className={"ast-arrow-svg"} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="26px" height="16.043px" viewBox="57 35.171 26 16.043" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 57 35.171 26 16.043" } as any)}>
                              <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
                            </svg>
                          </span>
                          <span className={"menu-text"}>Supporters</span>
                        </a>
                      </li>
                      <li className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-2118"}>
                        <a className={"menu-link"} href="/team">
                          <span className={"ast-icon icon-arrow"}>
                            <svg className={"ast-arrow-svg"} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="26px" height="16.043px" viewBox="57 35.171 26 16.043" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 57 35.171 26 16.043" } as any)}>
                              <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
                            </svg>
                          </span>
                          <span className={"menu-text"}>Team</span>
                        </a>
                      </li>
                      <li className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-2547"}>
                        <a className={"menu-link"} href="/news">
                          <span className={"ast-icon icon-arrow"}>
                            <svg className={"ast-arrow-svg"} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="26px" height="16.043px" viewBox="57 35.171 26 16.043" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 57 35.171 26 16.043" } as any)}>
                              <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
                            </svg>
                          </span>
                          <span className={"menu-text"}>News</span>
                        </a>
                      </li>
                      <li className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-1342"}>
                        <a className={"menu-link"} href="/contact">
                          <span className={"ast-icon icon-arrow"}>
                            <svg className={"ast-arrow-svg"} xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="26px" height="16.043px" viewBox="57 35.171 26 16.043" xmlSpace="preserve" {...({ version: "1.1", "enable-background": "new 57 35.171 26 16.043" } as any)}>
                              <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
                            </svg>
                          </span>
                          <span className={"menu-text"}>Contact</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function ImportedSection() {
  return (
    <section className={"elementor-section elementor-top-section elementor-element elementor-element-e2a02ff elementor-section-boxed elementor-section-height-default elementor-section-height-default"}>
      <div className={"elementor-container elementor-column-gap-no"}>
        <div className={"elementor-column elementor-col-100 elementor-top-column elementor-element elementor-element-e4d580c"}>
          <div className={"elementor-widget-wrap elementor-element-populated"}>
            <div className={"elementor-element elementor-element-7cc081e8 elementor-widget elementor-widget-heading"}>
              <div className={"elementor-widget-container"}>
                <h6 className={"elementor-heading-title elementor-size-default"}>What Our BENEFICIARIES Say</h6>
              </div>
            </div>
            <div className={"elementor-element elementor-element-349e53c9 elementor-widget-divider--view-line elementor-widget elementor-widget-divider"}>
              <div className={"elementor-widget-container"}>
                <div className={"elementor-divider"}>
                  <span className={"elementor-divider-separator"}>{"\n"}</span>
                </div>
              </div>
            </div>
            <section className={"elementor-section elementor-inner-section elementor-element elementor-element-199ecaf3 elementor-section-boxed elementor-section-height-default elementor-section-height-default"}>
              <div className={"elementor-container elementor-column-gap-wider"}>
                <div className={"elementor-column elementor-col-33 elementor-inner-column elementor-element elementor-element-4366e3a0"}>
                  <div className={"elementor-widget-wrap elementor-element-populated"}>
                    <div className={"elementor-element elementor-element-66494b0 elementor-view-default elementor-widget elementor-widget-icon"}>
                      <div className={"elementor-widget-container"}>
                        <div className={"elementor-icon-wrapper"}>
                          <div className={"elementor-icon"}>
                            <svg aria-hidden="true" className={"e-font-icon-svg e-fas-quote-left"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                              <path d="M464 256h-80v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8c-88.4 0-160 71.6-160 160v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48zm-288 0H96v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8C71.6 32 0 103.6 0 192v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48z" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={"elementor-element elementor-element-70bd82af elementor-widget elementor-widget-text-editor"}>
                      <div className={"elementor-widget-container"}>
                        <p>On behalf of the Catholic Education Secretariat, the community, the students of St Paul’s as well as the teachers and myself as Headmaster, I wish to thank Nice to be Nice for generously donating another 10 latops. This gives our students the opportunity to acquire life changing skills.</p>
                      </div>
                    </div>
                    <div className={"elementor-element elementor-element-35ebc644 elementor-widget-divider--view-line elementor-widget elementor-widget-divider"}>
                      <div className={"elementor-widget-container"}>
                        <div className={"elementor-divider"}>
                          <span className={"elementor-divider-separator"}>{"\n"}</span>
                        </div>
                      </div>
                    </div>
                    <div className={"elementor-element elementor-element-91afd6d elementor-position-left elementor-widget__width-auto elementor-vertical-align-top elementor-widget elementor-widget-image-box"}>
                      <div className={"elementor-widget-container"}>
                        <div className={"elementor-image-box-wrapper"}>
                          <figure className={"elementor-image-box-img"}>
                            <img src="/site-assets/83d2fb5b164657b7.png" loading="lazy" decoding="async" width="167" height="227" data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/02/victalbass_mugshot.png" className={"attachment-full \x73ize-full wp-image-2095 entered litespeed-loaded"} alt="" />
                          </figure>
                          <div className={"elementor-image-box-content"}>
                            <h5 className={"elementor-image-box-title"}>Victal Bass</h5>
                            <p className={"elementor-image-box-description"}>Headmaster, St Paul's School, Sanyang, The Gambia</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={"elementor-column elementor-col-33 elementor-inner-column elementor-element elementor-element-7c97fcbb"}>
                  <div className={"elementor-widget-wrap elementor-element-populated"}>
                    <div className={"elementor-element elementor-element-6c98addb elementor-view-default elementor-widget elementor-widget-icon"}>
                      <div className={"elementor-widget-container"}>
                        <div className={"elementor-icon-wrapper"}>
                          <div className={"elementor-icon"}>
                            <svg aria-hidden="true" className={"e-font-icon-svg e-fas-quote-left"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                              <path d="M464 256h-80v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8c-88.4 0-160 71.6-160 160v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48zm-288 0H96v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8C71.6 32 0 103.6 0 192v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48z" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={"elementor-element elementor-element-4e24496e elementor-widget elementor-widget-text-editor"}>
                      <div className={"elementor-widget-container"}>
                        <p>Nice to be Nice have supported the last three schools where I have been the Headmaster since 2014. They have allowed us to greatly increase pupil numbers by providing food for school meals, school uniforms, school materials, books, sports equipment and funding for projects including school building upgrades. I cannot thank them enough for the impact their work has on improving life chances of Gambian children.</p>
                      </div>
                    </div>
                    <div className={"elementor-element elementor-element-677b8340 elementor-widget-divider--view-line elementor-widget elementor-widget-divider"}>
                      <div className={"elementor-widget-container"}>
                        <div className={"elementor-divider"}>
                          <span className={"elementor-divider-separator"}>{"\n"}</span>
                        </div>
                      </div>
                    </div>
                    <div className={"elementor-element elementor-element-6602926e elementor-position-left elementor-widget__width-auto elementor-vertical-align-top elementor-widget elementor-widget-image-box"}>
                      <div className={"elementor-widget-container"}>
                        <div className={"elementor-image-box-wrapper"}>
                          <figure className={"elementor-image-box-img"}>
                            <img src="/site-assets/23a000631aa14b8e.png" loading="lazy" decoding="async" width="191" height="220" data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/02/MrChamMugshort.png" className={"attachment-full \x73ize-full wp-image-2100 entered litespeed-loaded"} alt="" />
                          </figure>
                          <div className={"elementor-image-box-content"}>
                            <h5 className={"elementor-image-box-title"}>SEring cham</h5>
                            <p className={"elementor-image-box-description"}>Headmaster at Kwinella School, Jarrasoma</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className={"elementor-column elementor-col-33 elementor-inner-column elementor-element elementor-element-58fd4a98"}>
                  <div className={"elementor-widget-wrap elementor-element-populated"}>
                    <div className={"elementor-element elementor-element-7094ac02 elementor-view-default elementor-widget elementor-widget-icon"}>
                      <div className={"elementor-widget-container"}>
                        <div className={"elementor-icon-wrapper"}>
                          <div className={"elementor-icon"}>
                            <svg aria-hidden="true" className={"e-font-icon-svg e-fas-quote-left"} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                              <path d="M464 256h-80v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8c-88.4 0-160 71.6-160 160v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48zm-288 0H96v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8C71.6 32 0 103.6 0 192v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48z" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={"elementor-element elementor-element-50b2bbea elementor-widget elementor-widget-text-editor"}>
                      <div className={"elementor-widget-container"}>
                        <p>We cannot thank Nice to Be Nice enough for their longstanding and ongoing support of St Paul’s. They have delivered many projects at our school including connection of electricity, upgrading water supplies, improving security, provision of much equipment &amp; materials as well as a brand new classroom. May their work continue by the grace of God.</p>
                      </div>
                    </div>
                    <div className={"elementor-element elementor-element-6ae8b895 elementor-widget-divider--view-line elementor-widget elementor-widget-divider"}>
                      <div className={"elementor-widget-container"}>
                        <div className={"elementor-divider"}>
                          <span className={"elementor-divider-separator"}>{"\n"}</span>
                        </div>
                      </div>
                    </div>
                    <div className={"elementor-element elementor-element-157d1d9b elementor-position-left elementor-widget__width-auto elementor-vertical-align-top elementor-widget elementor-widget-image-box"}>
                      <div className={"elementor-widget-container"}>
                        <div className={"elementor-image-box-wrapper"}>
                          <figure className={"elementor-image-box-img"}>
                            <img src="/site-assets/eb6616d70dd51b45.png" loading="lazy" decoding="async" width="76" height="101" data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/02/PeterMendymugshot.png" className={"attachment-full \x73ize-full wp-image-2101 entered litespeed-loaded"} alt="Peter Mendy" />
                          </figure>
                          <div className={"elementor-image-box-content"}>
                            <h5 className={"elementor-image-box-title"}>PETER MENDY</h5>
                            <p className={"elementor-image-box-description"}>Chair of the St Paul's School Management Committee</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedFooterMoreInfo() {
  return (
    <footer className={"site-footer"} id="colophon" itemType="https://schema.org/WPFooter" itemScope itemID="#colophon">
      <div className={"site-above-footer-wrap ast-builder-grid-row-container site-footer-focus-item ast-builder-grid-row-4-equal ast-builder-grid-row-tablet-4-equal ast-builder-grid-row-mobile-full ast-footer-row-stack ast-footer-row-tablet-stack ast-footer-row-mobile-stack"} data-section="section-above-footer-builder">
        <div className={"ast-builder-grid-row-container-inner"}>
          <div className={"ast-builder-footer-grid-columns site-above-footer-inner-wrap ast-builder-grid-row"}>
            <div className={"site-footer-above-section-1 site-footer-section site-footer-section-1"}>
              <aside className={"footer-widget-area widget-area site-footer-focus-item footer-widget-area-inner"} data-section="sidebar-widgets-footer-widget-1" aria-label="Footer Widget 1" role="region">
                <section id="block-14" className={"widget widget_block widget_media_image"}>
                  <figure className={"wp-block-image \x73ize-full"}>
                    <img src="/site-assets/afbf181c3fff2c84.webp" loading="lazy" decoding="async" width="100" height="100" data-src="https://nicetobenice.org.uk/wp-content/uploads/2026/02/Nice-to-be-Nice-small-x100.webp" alt="" className={"wp-image-2351 entered litespeed-loaded"} />
                  </figure>
                </section>
                <section id="block-11" className={"widget widget_block widget_text"}>
                  <p className={"wp-block-paragraph"}>Supporting Education in The Gambia</p>
                </section>
              </aside>
            </div>
            <div className={"site-footer-above-section-2 site-footer-section site-footer-section-2"}>
              <aside className={"footer-widget-area widget-area site-footer-focus-item footer-widget-area-inner"} data-section="sidebar-widgets-footer-widget-3" aria-label="Footer Widget 3" role="region">
                <section id="nav_menu-3" className={"widget widget_nav_menu"}>
                  <h2 className={"widget-title"}>More Info</h2>
                  <nav className={"menu-about-footer-container"} aria-label="More Info">
                    <ul id="menu-about-footer" className={"menu"}>
                      <li id="menu-item-2353" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-2353"}>
                        <a className={"menu-link"} href="/about">About</a>
                      </li>
                      <li id="menu-item-2352" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-2352"}>
                        <a className={"menu-link"} href="/supporters">Supporters</a>
                      </li>
                      <li id="menu-item-2354" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-2354"}>
                        <a className={"menu-link"} href="/team">Team</a>
                      </li>
                      <li id="menu-item-2414" className={"menu-item menu-item-type-post_type menu-item-object-page menu-item-2414"}>
                        <a className={"menu-link"} href="/news">News</a>
                      </li>
                    </ul>
                  </nav>
                </section>
              </aside>
            </div>
            <div className={"site-footer-above-section-3 site-footer-section site-footer-section-3"}>
              <aside role="region" className={"footer-widget-area widget-area site-footer-focus-item footer-widget-area-inner"} data-section="sidebar-widgets-footer-widget-5">
                <section id="nav_menu-4" className={"widget widget_nav_menu"}>
                  <h2 className={"widget-title"}>Support Us</h2>
                  <nav className={"menu-support-us-container"} aria-label="Support Us">
                    <ul id="menu-support-us" className={"menu"}>
                      <li id="menu-item-2698" className={"menu-item menu-item-type-custom menu-item-object-custom menu-item-2698"}>
                        <a className={"menu-link"} href="https://www.gofundme.com/f/the-children-at-badumeh-school-the-gambia">Donate</a>
                      </li>
                    </ul>
                  </nav>
                </section>
              </aside>
            </div>
            <div className={"site-footer-above-section-4 site-footer-section site-footer-section-4"}>
              <aside className={"footer-widget-area widget-area site-footer-focus-item footer-widget-area-inner"} data-section="sidebar-widgets-footer-widget-4" aria-label="Footer Widget 4" role="region">
                <section id="block-18" className={"widget widget_block"}>
                  <h2 className={"wp-block-heading"}>Follow Us</h2>
                </section>
                <section id="block-19" className={"widget widget_block"}>
                  <ul className={"wp-block-social-links has-large-icon-size is-content-justification-center is-layout-flex wp-container-core-social-links-is-layout-3e41869c wp-block-social-links-is-layout-flex"}>
                    <li className={"wp-social-link wp-social-link-facebook wp-block-social-link"}>
                      <a className={"wp-block-social-link-anchor"} href="https://www.facebook.com/nicetoBnice" rel="noopener nofollow" target="_blank">
                        <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...({ version: "1.1", focusable: "false" } as any)}>
                          <path d="M12 2C6.5 2 2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12c0-5.5-4.5-10-10-10z" />
                        </svg>
                        <span className={"wp-block-social-link-label screen-reader-text"}>Facebook</span>
                      </a>
                    </li>
                    <li className={"wp-social-link wp-social-link-youtube wp-block-social-link"}>
                      <a className={"wp-block-social-link-anchor"} href="https://www.youtube.com/@Nicetobenice" rel="noopener nofollow" target="_blank">
                        <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...({ version: "1.1", focusable: "false" } as any)}>
                          <path d="M21.8,8.001c0,0-0.195-1.378-0.795-1.985c-0.76-0.797-1.613-0.801-2.004-0.847c-2.799-0.202-6.997-0.202-6.997-0.202 h-0.009c0,0-4.198,0-6.997,0.202C4.608,5.216,3.756,5.22,2.995,6.016C2.395,6.623,2.2,8.001,2.2,8.001S2,9.62,2,11.238v1.517 c0,1.618,0.2,3.237,0.2,3.237s0.195,1.378,0.795,1.985c0.761,0.797,1.76,0.771,2.205,0.855c1.6,0.153,6.8,0.201,6.8,0.201 s4.203-0.006,7.001-0.209c0.391-0.047,1.243-0.051,2.004-0.847c0.6-0.607,0.795-1.985,0.795-1.985s0.2-1.618,0.2-3.237v-1.517 C22,9.62,21.8,8.001,21.8,8.001z M9.935,14.594l-0.001-5.62l5.404,2.82L9.935,14.594z" />
                        </svg>
                        <span className={"wp-block-social-link-label screen-reader-text"}>YouTube</span>
                      </a>
                    </li>
                    <li className={"wp-social-link wp-social-link-instagram wp-block-social-link"}>
                      <a className={"wp-block-social-link-anchor"} href="https://www.instagram.com/nice2bniceltd/" rel="noopener nofollow" target="_blank">
                        <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...({ version: "1.1", focusable: "false" } as any)}>
                          <path d="M12,4.622c2.403,0,2.688,0.009,3.637,0.052c0.877,0.04,1.354,0.187,1.671,0.31c0.42,0.163,0.72,0.358,1.035,0.673 c0.315,0.315,0.51,0.615,0.673,1.035c0.123,0.317,0.27,0.794,0.31,1.671c0.043,0.949,0.052,1.234,0.052,3.637 s-0.009,2.688-0.052,3.637c-0.04,0.877-0.187,1.354-0.31,1.671c-0.163,0.42-0.358,0.72-0.673,1.035 c-0.315,0.315-0.615,0.51-1.035,0.673c-0.317,0.123-0.794,0.27-1.671,0.31c-0.949,0.043-1.233,0.052-3.637,0.052 s-2.688-0.009-3.637-0.052c-0.877-0.04-1.354-0.187-1.671-0.31c-0.42-0.163-0.72-0.358-1.035-0.673 c-0.315-0.315-0.51-0.615-0.673-1.035c-0.123-0.317-0.27-0.794-0.31-1.671C4.631,14.688,4.622,14.403,4.622,12 s0.009-2.688,0.052-3.637c0.04-0.877,0.187-1.354,0.31-1.671c0.163-0.42,0.358-0.72,0.673-1.035 c0.315-0.315,0.615-0.51,1.035-0.673c0.317-0.123,0.794-0.27,1.671-0.31C9.312,4.631,9.597,4.622,12,4.622 M12,3 C9.556,3,9.249,3.01,8.289,3.054C7.331,3.098,6.677,3.25,6.105,3.472C5.513,3.702,5.011,4.01,4.511,4.511 c-0.5,0.5-0.808,1.002-1.038,1.594C3.25,6.677,3.098,7.331,3.054,8.289C3.01,9.249,3,9.556,3,12c0,2.444,0.01,2.751,0.054,3.711 c0.044,0.958,0.196,1.612,0.418,2.185c0.23,0.592,0.538,1.094,1.038,1.594c0.5,0.5,1.002,0.808,1.594,1.038 c0.572,0.222,1.227,0.375,2.185,0.418C9.249,20.99,9.556,21,12,21s2.751-0.01,3.711-0.054c0.958-0.044,1.612-0.196,2.185-0.418 c0.592-0.23,1.094-0.538,1.594-1.038c0.5-0.5,0.808-1.002,1.038-1.594c0.222-0.572,0.375-1.227,0.418-2.185 C20.99,14.751,21,14.444,21,12s-0.01-2.751-0.054-3.711c-0.044-0.958-0.196-1.612-0.418-2.185c-0.23-0.592-0.538-1.094-1.038-1.594 c-0.5-0.5-1.002-0.808-1.594-1.038c-0.572-0.222-1.227-0.375-2.185-0.418C14.751,3.01,14.444,3,12,3L12,3z M12,7.378 c-2.552,0-4.622,2.069-4.622,4.622S9.448,16.622,12,16.622s4.622-2.069,4.622-4.622S14.552,7.378,12,7.378z M12,15 c-1.657,0-3-1.343-3-3s1.343-3,3-3s3,1.343,3,3S13.657,15,12,15z M16.804,6.116c-0.596,0-1.08,0.484-1.08,1.08 s0.484,1.08,1.08,1.08c0.596,0,1.08-0.484,1.08-1.08S17.401,6.116,16.804,6.116z" />
                        </svg>
                        <span className={"wp-block-social-link-label screen-reader-text"}>Instagram</span>
                      </a>
                    </li>
                    <li className={"wp-social-link wp-social-link-tiktok wp-block-social-link"}>
                      <a className={"wp-block-social-link-anchor"} href="https://www.tiktok.com/@nicetobenice_uk" rel="noopener nofollow" target="_blank">
                        <svg width="24" height="24" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...({ version: "1.1", focusable: "false" } as any)}>
                          <path d="M16.708 0.027c1.745-0.027 3.48-0.011 5.213-0.027 0.105 2.041 0.839 4.12 2.333 5.563 1.491 1.479 3.6 2.156 5.652 2.385v5.369c-1.923-0.063-3.855-0.463-5.6-1.291-0.76-0.344-1.468-0.787-2.161-1.24-0.009 3.896 0.016 7.787-0.025 11.667-0.104 1.864-0.719 3.719-1.803 5.255-1.744 2.557-4.771 4.224-7.88 4.276-1.907 0.109-3.812-0.411-5.437-1.369-2.693-1.588-4.588-4.495-4.864-7.615-0.032-0.667-0.043-1.333-0.016-1.984 0.24-2.537 1.495-4.964 3.443-6.615 2.208-1.923 5.301-2.839 8.197-2.297 0.027 1.975-0.052 3.948-0.052 5.923-1.323-0.428-2.869-0.308-4.025 0.495-0.844 0.547-1.485 1.385-1.819 2.333-0.276 0.676-0.197 1.427-0.181 2.145 0.317 2.188 2.421 4.027 4.667 3.828 1.489-0.016 2.916-0.88 3.692-2.145 0.251-0.443 0.532-0.896 0.547-1.417 0.131-2.385 0.079-4.76 0.095-7.145 0.011-5.375-0.016-10.735 0.025-16.093z" />
                        </svg>
                        <span className={"wp-block-social-link-label screen-reader-text"}>TikTok</span>
                      </a>
                    </li>
                    <li className={"wp-social-link wp-social-link-linkedin wp-block-social-link"}>
                      <a className={"wp-block-social-link-anchor"} href="https://www.linkedin.com/company/nicetobenice/" rel="noopener nofollow" target="_blank">
                        <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...({ version: "1.1", focusable: "false" } as any)}>
                          <path d="M19.7,3H4.3C3.582,3,3,3.582,3,4.3v15.4C3,20.418,3.582,21,4.3,21h15.4c0.718,0,1.3-0.582,1.3-1.3V4.3 C21,3.582,20.418,3,19.7,3z M8.339,18.338H5.667v-8.59h2.672V18.338z M7.004,8.574c-0.857,0-1.549-0.694-1.549-1.548 c0-0.855,0.691-1.548,1.549-1.548c0.854,0,1.547,0.694,1.547,1.548C8.551,7.881,7.858,8.574,7.004,8.574z M18.339,18.338h-2.669 v-4.177c0-0.996-0.017-2.278-1.387-2.278c-1.389,0-1.601,1.086-1.601,2.206v4.249h-2.667v-8.59h2.559v1.174h0.037 c0.356-0.675,1.227-1.387,2.526-1.387c2.703,0,3.203,1.779,3.203,4.092V18.338z" />
                        </svg>
                        <span className={"wp-block-social-link-label screen-reader-text"}>LinkedIn</span>
                      </a>
                    </li>
                  </ul>
                </section>
              </aside>
            </div>
          </div>
        </div>
      </div>
      <div className={"site-below-footer-wrap ast-builder-grid-row-container site-footer-focus-item ast-builder-grid-row-3-equal ast-builder-grid-row-tablet-3-equal ast-builder-grid-row-mobile-full ast-footer-row-stack ast-footer-row-tablet-stack ast-footer-row-mobile-stack"} data-section="section-below-footer-builder">
        <div className={"ast-builder-grid-row-container-inner"}>
          <div className={"ast-builder-footer-grid-columns site-below-footer-inner-wrap ast-builder-grid-row"}>
            <div className={"site-footer-below-section-1 site-footer-section site-footer-section-1"}>
              <aside className={"footer-widget-area widget-area site-footer-focus-item footer-widget-area-inner"} data-section="sidebar-widgets-footer-widget-2" aria-label="Footer Widget 2" role="region">
                <section id="block-12" className={"widget widget_block widget_text"}>
                  <p className={"wp-block-paragraph"}>Charity Number 1213147<br />Charities Commission for England &amp; Wales</p>
                </section>
              </aside>
            </div>
            <div className={"site-footer-below-section-2 site-footer-section site-footer-section-2"} />
            <div className={"site-footer-below-section-3 site-footer-section site-footer-section-3"}>
              <div className={"ast-builder-layout-element ast-flex site-footer-focus-item ast-footer-copyright"}>
                <div className={"ast-footer-copyright"}>
                  <p>Copyright © 2026 Nice to be Nice CIO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function subscribeMobile(onChange: () => void) {
  const query = matchMedia("(max-width: 767px)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
