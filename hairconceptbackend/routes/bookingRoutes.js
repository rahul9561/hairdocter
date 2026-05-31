import express from "express";
import nodemailer from "nodemailer";

import Appointment from "../models/Appointment.js";

const router = express.Router();


// ===============================
// CREATE APPOINTMENT
// ===============================
router.post(
  "/book-appointment",
  async (req, res) => {

    try {

      const {
        name,
        phone,
        email,
        service,
        date,
      } = req.body;

      // SAVE TO DATABASE
      const appointment =
        await Appointment.create({
          name,
          phone,
          email,
          service,
          date,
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

      // CUSTOMER EMAIL
      const customerMailOptions = {
        from:
          process.env.EMAIL_USER,

        to: email,

        subject:
          "Appointment Confirmation - Hair Concept Clinic",

        html: `
        <div style="font-family: Arial; padding:20px;">
          <h2>Appointment Request Received</h2>

          <p>Hello <b>${name}</b>,</p>

          <p>
            Thank you for booking an appointment with
            Hair Concept Clinic.
          </p>

          <h3>Appointment Details</h3>

          <ul>
            <li><b>Name:</b> ${name}</li>
            <li><b>Phone:</b> ${phone}</li>
            <li><b>Email:</b> ${email}</li>
            <li><b>Service:</b> ${service}</li>
            <li><b>Date:</b> ${date}</li>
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

      // ADMIN EMAIL
      const adminMailOptions = {
        from:
          process.env.EMAIL_USER,

        to:
          process.env.ADMIN_EMAIL,

        subject:
          "New Appointment Booking",

        html: `
        <div style="font-family: Arial; padding:20px;">
          <h2>New Appointment Received</h2>

          <ul>
            <li><b>Name:</b> ${name}</li>
            <li><b>Phone:</b> ${phone}</li>
            <li><b>Email:</b> ${email}</li>
            <li><b>Service:</b> ${service}</li>
            <li><b>Date:</b> ${date}</li>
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
          "Appointment booked successfully",

        appointment,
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


// ===============================
// GET ALL APPOINTMENTS
// ===============================
router.get(
  "/appointments",
  async (req, res) => {

    try {

      const appointments =
        await Appointment.find().sort({
          createdAt: -1,
        });

      res.status(200).json({
        success: true,

        total:
          appointments.length,

        appointments,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,

        message:
          "Failed to fetch appointments",
      });

    }
  }
);


// ===============================
// GET SINGLE APPOINTMENT
// ===============================
router.get(
  "/appointments/:id",
  async (req, res) => {

    try {

      const appointment =
        await Appointment.findById(
          req.params.id
        );

      if (!appointment) {

        return res.status(404).json({
          success: false,

          message:
            "Appointment not found",
        });

      }

      res.status(200).json({
        success: true,

        appointment,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,

        message:
          "Failed to fetch appointment",
      });

    }
  }
);


// ===============================
// DELETE APPOINTMENT
// ===============================
router.delete(
  "/appointments/:id",
  async (req, res) => {

    try {

      const appointment =
        await Appointment.findByIdAndDelete(
          req.params.id
        );

      if (!appointment) {

        return res.status(404).json({
          success: false,

          message:
            "Appointment not found",
        });

      }

      res.status(200).json({
        success: true,

        message:
          "Appointment deleted successfully",
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        success: false,

        message:
          "Failed to delete appointment",
      });

    }
  }
);

export default router;