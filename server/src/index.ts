import express, { type Request, type Response } from "express";
import mongoose, { Schema, type HydratedDocument } from "mongoose";
import cors from "cors";
import { z } from "zod";

// 1. Zod schema = runtime validation + TS type
const taskSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 chars"),
  done: z.boolean().default(false),
});
type TaskInput = z.infer<typeof taskSchema>;

// 2. Mongo level: typed interface + model
interface ITask extends TaskInput {
  createdAt: Date;
}
const TaskModel = mongoose.model<ITask>(
  "Task",
  new Schema<ITask>(
    {
      title: { type: String, required: true },
      done: { type: Boolean, default: false },
    },
    { timestamps: true }
  )
);

const app = express();
app.use(cors(), express.json());

// 3. Typed routes
app.post("/tasks", async (req: Request, res: Response) => {
  const parsed = taskSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ errors: parsed.error.flatten().fieldErrors });
  }
  const task: HydratedDocument<ITask> = await TaskModel.create(parsed.data);
  res.status(201).json(task);
});

app.get("/tasks", async (_req: Request, res: Response) => {
  const tasks = await TaskModel.find().sort({ createdAt: -1 }).lean();
  res.json(tasks);
});

mongoose.connect("mongodb://localhost:27017/ts-practicee").then(() => {
  app.listen(5000, () => console.log("API on :5000"));
});