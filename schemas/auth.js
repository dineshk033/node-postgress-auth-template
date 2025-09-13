const { z } = require("zod");

const registerSchema = z.object({
  name: z.string().min(1, "name is required"),
  username: z
    .string()
    .min(3)
    .regex(/^[a-zA-Z0-9]+$/, "username must be alphanumeric"),
  email: z.string().email("valid email required"),
  password: z.string().min(6, "password must be at least 6 chars"),
  image: z.string().optional(),
  bio: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email("valid email required"),
  password: z.string().min(1, "password is required"),
});

module.exports = {
  registerSchema,
  loginSchema,
};
