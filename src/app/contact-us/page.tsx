import type { Metadata } from "next";
import ref from "@/ref/pages/contact-us.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";
import { ContactForm } from "@/components/contact-form";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";

export const metadata: Metadata = refMetadata("/contact-us");

/**
 * Port of the reference contact page (elementor-2254): photo hero with the
 * "Get In Touch" heading, the Contact Information icon boxes, and the
 * Essential Addons / Contact Form 7 widget — with our functional form inside.
 *
 * Utility classes that ship on the reference markup (h-96, flex, text-white,
 * container, …) are omitted here: the reference runs without Tailwind so they
 * are inert there, but our compiled Tailwind would activate them and change
 * the layout. Everything else is copied verbatim so the captured stylesheets
 * (post-2254, eael, CF7, Astra) style it identically.
 */
export default function ContactUsPage() {
  return (
    <RefShell page={ref}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact-us" },
        ])}
      />
      <div id="content" className="site-content">
        <div className="ast-container">
          <div
            data-elementor-type="wp-page"
            data-elementor-id="2254"
            className="elementor elementor-2254"
          >
            <div
              data-id="d068612"
              data-element_type="container"
              data-e-type="container"
              className="elementor-element elementor-element-d068612 e-con-full e-flex e-con e-parent"
            >
              <div
                data-id="9f87902"
                data-element_type="container"
                data-e-type="container"
                data-settings='{"background_background":"classic"}'
                className="elementor-element elementor-element-9f87902 e-con-full e-flex e-con e-child"
              >
                <div
                  data-id="5f262c0"
                  data-element_type="widget"
                  data-e-type="widget"
                  data-widget_type="heading.default"
                  className="elementor-element elementor-element-5f262c0 elementor-widget elementor-widget-heading"
                >
                  <h5 className="elementor-heading-title elementor-size-default">
                    {"Get In  "}
                    <span style={{ color: "#ff6B35" }}>Touch</span>
                  </h5>
                </div>
                <div
                  data-id="7a19345"
                  data-element_type="widget"
                  data-e-type="widget"
                  data-widget_type="text-editor.default"
                  className="elementor-element elementor-element-7a19345 elementor-widget elementor-widget-text-editor"
                >
                  <section data-testid="contact-hero">
                    <div>
                      <p>
                        We&#8217;d love to hear from you. Let&#8217;s start a
                        conversation.
                      </p>
                    </div>
                  </section>
                  <section className="section-padding" data-testid="contact-content">
                    <div>
                      <div>
                        <div data-testid="contact-info"> </div>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
              <div
                data-id="c9b4082"
                data-element_type="container"
                data-e-type="container"
                className="elementor-element elementor-element-c9b4082 e-grid e-con-boxed e-con e-parent"
              >
                <div className="e-con-inner">
                  <div
                    data-id="cff7671"
                    data-element_type="container"
                    data-e-type="container"
                    className="elementor-element elementor-element-cff7671 e-con-full e-flex e-con e-child"
                  >
                    <div
                      data-id="237a067"
                      data-element_type="widget"
                      data-e-type="widget"
                      data-widget_type="heading.default"
                      className="elementor-element elementor-element-237a067 elementor-widget elementor-widget-heading"
                    >
                      <h2 className="elementor-heading-title elementor-size-default">
                        Contact Information
                      </h2>
                    </div>
                    <div
                      data-id="da288bb"
                      data-element_type="widget"
                      data-e-type="widget"
                      data-widget_type="text-editor.default"
                      className="elementor-element elementor-element-da288bb elementor-widget elementor-widget-text-editor"
                    >
                      <p>
                        Have a question or want to discuss your recruitment
                        needs? We&#8217;re here to help.
                      </p>
                      <div className="space-y-6">
                        <div data-testid="info-address">
                          <div className="w-12 h-12 flex-shrink-0"> </div>
                          <div> </div>
                        </div>
                      </div>
                    </div>
                    <div
                      data-id="cc633c2"
                      data-element_type="widget"
                      data-e-type="widget"
                      data-widget_type="icon-box.default"
                      className="elementor-element elementor-element-cc633c2 elementor-view-stacked elementor-position-inline-start elementor-mobile-position-inline-start elementor-shape-circle elementor-widget elementor-widget-icon-box"
                    >
                      <div className="elementor-icon-box-wrapper">
                        <div className="elementor-icon-box-icon">
                          <span className="elementor-icon">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 640 640"
                            >
                              <path
                                fill="rgb(243, 83, 25)"
                                d="M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z"
                              />
                            </svg>
                          </span>
                        </div>
                        <div className="elementor-icon-box-content">
                          <h5 className="elementor-icon-box-title">
                            <span>Office Address</span>
                          </h5>
                          <p className="elementor-icon-box-description">
                            #12, MPD Complex, 2nd Floor, 5th Block,
                            <br />
                            Koramangala, Bangalore- 560095
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      data-id="5eaf5c7"
                      data-element_type="widget"
                      data-e-type="widget"
                      data-widget_type="icon-box.default"
                      className="elementor-element elementor-element-5eaf5c7 elementor-view-stacked elementor-position-inline-start elementor-mobile-position-inline-start elementor-shape-circle elementor-widget elementor-widget-icon-box"
                    >
                      <div className="elementor-icon-box-wrapper">
                        <div className="elementor-icon-box-icon">
                          <span className="elementor-icon">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 640 640"
                            >
                              <path
                                fill="rgb(243, 83, 25)"
                                d="M224.2 89C216.3 70.1 195.7 60.1 176.1 65.4L170.6 66.9C106 84.5 50.8 147.1 66.9 223.3C104 398.3 241.7 536 416.7 573.1C493 589.3 555.5 534 573.1 469.4L574.6 463.9C580 444.2 569.9 423.6 551.1 415.8L453.8 375.3C437.3 368.4 418.2 373.2 406.8 387.1L368.2 434.3C297.9 399.4 241.3 341 208.8 269.3L253 233.3C266.9 222 271.6 202.9 264.8 186.3L224.2 89z"
                              />
                            </svg>
                          </span>
                        </div>
                        <div className="elementor-icon-box-content">
                          <h5 className="elementor-icon-box-title">
                            <span>Phone</span>
                          </h5>
                          <p className="elementor-icon-box-description">
                            Landline: 080 4979 3366/6633 <br />
                            Mob: 89512 74950
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      data-id="a9300aa"
                      data-element_type="widget"
                      data-e-type="widget"
                      data-widget_type="icon-box.default"
                      className="elementor-element elementor-element-a9300aa elementor-view-stacked elementor-position-inline-start elementor-mobile-position-inline-start elementor-shape-circle elementor-widget elementor-widget-icon-box"
                    >
                      <div className="elementor-icon-box-wrapper">
                        <div className="elementor-icon-box-icon">
                          <span className="elementor-icon">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 640 640"
                            >
                              <path
                                fill="rgb(243, 83, 25)"
                                d="M112 128C85.5 128 64 149.5 64 176C64 191.1 71.1 205.3 83.2 214.4L291.2 370.4C308.3 383.2 331.7 383.2 348.8 370.4L556.8 214.4C568.9 205.3 576 191.1 576 176C576 149.5 554.5 128 528 128L112 128zM64 260L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 260L377.6 408.8C343.5 434.4 296.5 434.4 262.4 408.8L64 260z"
                              />
                            </svg>
                          </span>
                        </div>
                        <div className="elementor-icon-box-content">
                          <h5 className="elementor-icon-box-title">
                            <span>Email</span>
                          </h5>
                          <p className="elementor-icon-box-description">
                            contact@tranquilpeeplz.com
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    data-id="86f8fac"
                    data-element_type="widget"
                    data-e-type="widget"
                    data-settings='{"_transform_scale_effect_hover":{"unit":"px","size":1.05,"sizes":[]},"_transform_scale_effect_hover_tablet":{"unit":"px","size":"","sizes":[]},"_transform_scale_effect_hover_mobile":{"unit":"px","size":"","sizes":[]}}'
                    data-widget_type="eael-contact-form-7.default"
                    className="elementor-element elementor-element-86f8fac eael-contact-form-7-button-full-width e-transform elementor-widget elementor-widget-eael-contact-form-7"
                  >
                    <div className="eael-contact-form-7-wrapper">
                      <div className="eael-contact-form eael-contact-form-7 eael-contact-form-86f8fac placeholder-show eael-contact-form-align-default">
                        <div className="eael-contact-form-7-heading">
                          <h3 className="eael-contact-form-title eael-contact-form-7-title">
                            Send Us a Message
                          </h3>
                        </div>
                        <ContactForm />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RefShell>
  );
}
