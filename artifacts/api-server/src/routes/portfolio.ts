import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { profileTable, projectsTable, skillsTable, contactMessagesTable } from "@workspace/db";
import {
  GetProfileResponse,
  GetProjectsResponse,
  GetSkillsResponse,
  SendContactBody,
  SendContactResponse,
} from "@workspace/api-zod";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/profile", async (_req, res) => {
  try {
    const profiles = await db.select().from(profileTable).limit(1);
    if (profiles.length === 0) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }
    const data = GetProfileResponse.parse(profiles[0]);
    res.json(data);
  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/projects", async (_req, res) => {
  try {
    const projects = await db.select().from(projectsTable).orderBy(projectsTable.sortOrder);
    const data = GetProjectsResponse.parse(projects);
    res.json(data);
  } catch (err) {
    console.error("Error fetching projects:", String(err));
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/skills", async (_req, res) => {
  try {
    const skills = await db.select().from(skillsTable).orderBy(skillsTable.sortOrder);
    const data = GetSkillsResponse.parse(skills);
    res.json(data);
  } catch (err) {
    console.error("Error fetching skills:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/contact", async (req, res) => {
  try {
    const body = SendContactBody.parse(req.body);
    await db.insert(contactMessagesTable).values({
      name: body.name,
      email: body.email,
      message: body.message,
    });
    const response = SendContactResponse.parse({ success: true, message: "Message sent successfully! I'll get back to you soon." });
    res.json(response);
  } catch (err) {
    console.error("Error saving contact message:", err);
    res.status(400).json({ success: false, message: "Failed to send message. Please check your input." });
  }
});

export default router;
