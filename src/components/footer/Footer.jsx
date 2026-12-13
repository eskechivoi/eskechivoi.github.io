import React from "react";
import ContactForm from "./ContactForm";

const Footer = () => {
    return(
        <div id="contact" className="py-5">
			<section className="container">
				<h2 style={{textAlign: 'center'}} className="fw-bold mb-3">Get in Touch</h2>
				<p className="text-center text-muted mb-4">Have a question or want to work together? Feel free to reach out!</p>
				<div className="text-center mb-4">
					<a href="mailto:ferrodrmar@gmail.com" className="text-decoration-none text-dark fs-4 fw-bold">
						<ion-icon name="mail-outline" style={{verticalAlign: 'middle'}}></ion-icon> ferrodrmar@gmail.com
					</a>
				</div>
				<hr className="hr-socials mb-4"/>
				<ContactForm />
			</section>
		</div>
    );
}

export default Footer;
