import { Router, type IRouter } from "express";
import {
  SubscribeToNewsletterBody,
  SubscribeToNewsletterResponse,
  GetNewsletterStatsResponse,
} from "@workspace/api-zod";
import { db, newsletterSubscribersTable } from "@workspace/db";
import { sql } from "drizzle-orm";

const router: IRouter = Router();

router.post("/newsletter/subscribe", async (req, res, next) => {
  try {
    const body = SubscribeToNewsletterBody.parse(req.body);
    const email = body.email.trim().toLowerCase();

    const [row] = await db
      .insert(newsletterSubscribersTable)
      .values({
        firstName: body.firstName.trim(),
        lastName: body.lastName?.trim() ?? null,
        email,
        gradeLevel: body.gradeLevel ?? null,
        interests: body.interests,
      })
      .onConflictDoUpdate({
        target: newsletterSubscribersTable.email,
        set: {
          firstName: body.firstName.trim(),
          lastName: body.lastName?.trim() ?? null,
          gradeLevel: body.gradeLevel ?? null,
          interests: body.interests,
        },
      })
      .returning();

    if (!row) {
      throw new Error("Failed to insert newsletter subscriber");
    }

    const data = SubscribeToNewsletterResponse.parse({
      id: row.id,
      email: row.email,
      message: "Welcome to PNW Pathways. We'll be in touch soon.",
    });
    res.json(data);
  } catch (err) {
    next(err);
  }
});

router.get("/newsletter/stats", async (_req, res, next) => {
  try {
    const totalRow = await db
      .select({ count: sql<string>`count(*)::text` })
      .from(newsletterSubscribersTable);
    const totalSubscribers = Number(totalRow[0]?.count ?? "0");

    const all = await db
      .select({
        interests: newsletterSubscribersTable.interests,
        gradeLevel: newsletterSubscribersTable.gradeLevel,
      })
      .from(newsletterSubscribersTable);

    const interestCounts: Record<string, number> = {};
    const gradeLevelCounts: Record<string, number> = {};
    for (const row of all) {
      for (const i of row.interests ?? []) {
        interestCounts[i] = (interestCounts[i] ?? 0) + 1;
      }
      if (row.gradeLevel) {
        gradeLevelCounts[row.gradeLevel] =
          (gradeLevelCounts[row.gradeLevel] ?? 0) + 1;
      }
    }

    const data = GetNewsletterStatsResponse.parse({
      totalSubscribers,
      interestCounts,
      gradeLevelCounts,
    });
    res.json(data);
  } catch (err) {
    next(err);
  }
});

export default router;
