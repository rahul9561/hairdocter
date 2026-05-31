import express from "express";
import nodemailer from "nodemailer";

import Contact from "../models/Contact.js";

const router = express.Router();


// ===================================
// CREATE CONTACT
// ===================================
router.post(
  "/contact",
  async (req, res) => {

    try {

      const {
        name,
        phone,
        email,
        service,
        message,
      } = req.body;

      // SAVE TO DATABASE
      const contact =
        await Contact.create({
          name,
          phone,
          email,
          service,
          message,
        });

      // TRANSPORTER
      const transporter =
        nodemailer.createTransport({
          service: "gmail",

          auth: {
            user:
              process.env.EMAIL_USER,

            pass:
              process.env.EMAIL_PASS,
          },
        });

      // CUSTOMER MAIL
      const customerMailOptions = {
        from:
          process.env.EMAIL_USER,

        to: email,

        subject:
          "Contact Request Received - Hair Concept Clinic",

        html: `
        <div style="font-family: Arial; padding:20px;">
          <h2>
            Thank You For Contacting Us
          </h2>

          <p>
            Hello <b>${name}</b>,
          </p>

          <p>
            Thank you for contacting
            Hair Concept Clinic.
          </p>

          <h3>Your Details</h3>

          <ul>
            <li>
              <b>Name:</b> ${name}
            </li>

            <li>
              <b>Phone:</b> ${phone}
            </li>

            <li>
              <b>Email:</b> ${email}
            </li>

            <li>
              <b>Service:</b> ${service}
            </li>

            <li>
              <b>Message:</b> ${message}
            </li>
          </ul>

          <p>
            Our team will contact you shortly.
          </p>

          <br />

          <p>
            Hair Concept Clinic
          </p>
        </div>
      `,
      };

      // ADMIN MAIL
      const adminMailOptions = {
        from:
          process.env.EMAIL_USER,

        to:
          process.env.ADMIN_EMAIL,

        subject:
          "New Contact Inquiry",

        html: `
        <div style="font-family: Arial; padding:20px;">
          <h2>
            New Contact Inquiry Received
          </h2>

          <ul>
            <li>
              <b>Name:</b> ${name}
            </li>

            <li>
              <b>Phone:</b> ${phone}
            </li>

            <li>
              <b>Email:</b> ${email}
            </li>

            <li>
              <b>Service:</b> ${service}
            </li>

            <li>
              <b>Message:</b> ${message}
            </li>
          </ul>
        </div>
      `,
      };

      // SEND EMAILS
      await transporter.sendMail(
        customerMailOptions
      );

      await transporter.sendMail(
        adminMailOptions
      );

      res.status(201).json({
        success: true,

        message:
          "Contact request submitted successfully",

        contact,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,

        message:
          "Something went wrong",
      });

    }
  }
);


// ===================================
// GET ALL CONTACTS
// ===================================
router.get(
  "/contacts",
  async (req, res) => {

    try {

      const contacts =
        await Contact.find().sort({
          createdAt: -1,
        });

      res.status(200).json({
        success: true,

        total:
          contacts.length,

        contacts,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,

        message:
          "Failed to fetch contacts",
      });

    }
  }
);


// ===================================
// GET SINGLE CONTACT
// ===================================
router.get(
  "/contacts/:id",
  async (req, res) => {

    try {

      const contact =
        await Contact.findById(
          req.params.id
        );

      if (!contact) {

        return res.status(404).json({
          success: false,

          message:
            "Contact not found",
        });

      }

      res.status(200).json({
        success: true,

        contact,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,

        message:
          "Failed to fetch contact",
      });

    }
  }
);


// ===================================
// DELETE CONTACT
// ===================================
router.delete(
  "/contacts/:id",
  async (req, res) => {

    try {

      const contact =
        await Contact.findByIdAndDelete(
          req.params.id
        );

      if (!contact) {

        return res.status(404).json({
          success: false,

          message:
            "Contact not found",
        });

      }

      res.status(200).json({
        success: true,

        message:
          "Contact deleted successfully",
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,

        message:
          "Failed to delete contact",
      });

    }
  }
);

export default router;