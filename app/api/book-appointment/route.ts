import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const name = formData.get("name");
    const age = formData.get("age");
    const date = formData.get("date");
    const issue = formData.get("issue");
    const file = formData.get("prescription") as File | null;

    if (!name || !age || !date) {
      return NextResponse.json(
        { error: "Required fields missing" },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const attachments = [];

    if (file && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer());
      attachments.push({
        filename: file.name,
        content: buffer,
      });
    }

    await transporter.sendMail({
      from: `"Appointment Booking" <${process.env.MAIL_USER}>`,
      to: process.env.RECEIVER_MAIL,
      subject: "New Appointment Booking",
      html: `
        <h3>New Appointment Request</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Issue:</strong> ${issue || "Not provided"}</p>
      `,
      attachments,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to send appointment email" },
      { status: 500 }
    );
  }
}
