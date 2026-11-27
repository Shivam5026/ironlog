import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import morgan from "morgan";

import { apiLimiter } from "./middlewares/rateLimiter";
import { env } from "./config/env";

import { toNodeHandler } from "better-auth/node";
import { auth } from "./modules/auth";
import { errorHandler } from "./middlewares/errorHandler";
import { notFound } from "./middlewares/notFound";

import profileRouter from "./modules/profile/profile.route";
import exerciseRoutes from "./modules/exercise/exercise.routes";
import { workoutPlanRouter } from "./modules/workout-plan";
import { workoutDayRouter } from "./modules/workout-day";
import { workoutExerciseRouter } from "./modules/workout-exercise";
import { templateRouter } from "./modules/template";
import { dashboardRouter } from "./modules/dashboard";
import { workoutHistoryRouter } from "./modules/workout-history";
import { personalRecordRouter } from "./modules/personal-record";
import { bodyWeightRouter } from "./modules/body-weight";
import { progressPhotoRouter } from "./modules/progress-photo";
import { streakRouter } from "./modules/streak";
import { analyticsRouter } from "./modules/analytics";
import { reportsRouter } from "./modules/reports";
import {
  workoutSessionRouter,
  exerciseLogRouter,
  exerciseLogSetRouter,
  performanceRouter,
  sessionRecoveryRouter,
  workoutSummaryRouter,
} from "./modules/workout-session";
import { recoveryEngineRouter } from "./modules/recovery";

const app = express();

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use(helmet());

app.use(compression());

app.use(morgan("dev"));

app.use(apiLimiter);

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  }),
);

app.all("/api/auth/{*any}", toNodeHandler(auth));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/api/profile", profileRouter);
app.use("/api/exercises", exerciseRoutes);
app.use("/api/workout-plans", workoutPlanRouter);
app.use("/api/workout-days", workoutDayRouter);
app.use("/api/workout-exercises", workoutExerciseRouter);
app.use("/api/templates", templateRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/workout-sessions", workoutSessionRouter);
app.use("/api/workout-sessions", workoutSummaryRouter);
app.use("/api/exercise-logs", exerciseLogRouter);
app.use("/api/exercise-log-sets", exerciseLogSetRouter);
app.use("/api/performance", performanceRouter);
app.use("/api/recovery/session", sessionRecoveryRouter);
app.use("/api/recovery", recoveryEngineRouter);
app.use("/api/workout-history", workoutHistoryRouter);
app.use("/api/personal-records", personalRecordRouter);
app.use("/api/body-weight", bodyWeightRouter);
app.use("/api/progress-photos", progressPhotoRouter);
app.use("/api/streak", streakRouter);
app.use("/api/analytics", analyticsRouter);
app.use("/api/reports", reportsRouter);

app.use(notFound);

app.use(errorHandler);

export default app;
