import "dotenv/config";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "./config/database.js";
import { User } from "./models/user-model.js";
import { Event } from "./models/event-model.js";
import { seedEvents } from "./data/seed-events.js";

await connectDatabase();
await Event.deleteMany({});
await User.deleteMany({});

const randomPassword = crypto.randomBytes(16).toString("hex");
const passwordHash = await bcrypt.hash(randomPassword, 10);

const seedUser = await User.create({
  name: "Kampüs Yöneticisi",
  email: "seed@kampus.local",
  passwordHash,
});

const eventsWithOwner = seedEvents.map((event) => ({
  ...event,
  owner: seedUser._id,
}));

const created = await Event.insertMany(eventsWithOwner);
console.log(`${created.length} etkinlik eklendi`);
await mongoose.disconnect();