'use client';
import { useContext } from "react";
import { ThreeDTemplateContext } from "./ThreeDTemplateContext";
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  const data = useContext(ThreeDTemplateContext);
  const personal = data?.personal;
  const name = personal?.name || "Alex Mercer";
  const email = personal?.email || "alex.mercer@example.com";
  const phone = personal?.phone;
  const socials = personal?.socials;

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            {email && (
              <>
                <h4>Email</h4>
                <p>
                  <a href={`mailto:${email}`} data-cursor="disable">
                    {email}
                  </a>
                </p>
              </>
            )}
            {phone && (
              <>
                <h4>Phone</h4>
                <p>
                  <a href={`tel:${phone}`} data-cursor="disable">
                    {phone}
                  </a>
                </p>
              </>
            )}
            {personal?.whatsapp && (
              <>
                <h4>WhatsApp</h4>
                <p>
                  <a href={`https://wa.me/${personal.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" data-cursor="disable">
                    Chat on WhatsApp
                  </a>
                </p>
              </>
            )}
          </div>
          <div className="contact-box">
            {(socials?.github || socials?.linkedin || socials?.twitter || socials?.instagram) && <h4>Social</h4>}
            {socials?.github && (
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                Github <MdArrowOutward />
              </a>
            )}
            {socials?.linkedin && (
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                Linkedin <MdArrowOutward />
              </a>
            )}
            {socials?.twitter && (
              <a
                href={socials.twitter}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                Twitter <MdArrowOutward />
              </a>
            )}
            {socials?.instagram && (
              <a
                href={socials.instagram}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="contact-social"
              >
                Instagram <MdArrowOutward />
              </a>
            )}
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>{name}</span>
            </h2>
            <h5>
              <MdCopyright /> {new Date().getFullYear()}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
