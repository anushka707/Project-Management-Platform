import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { authService } from "../services/auth";
import { brandName } from "../assets/brand";

const schema = z.object({
  name: z.string().optional(),
  email: z.string().email(),
  password: z.string().min(8),
});

type FormValues = z.infer<typeof schema>;

export function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const navigate = useNavigate();
  const { setSession } = useAuth();
  const { notify } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      const response =
        mode === "signup"
          ? await authService.signup({ name: values.name || "New Teammate", email: values.email, password: values.password })
          : await authService.login({ email: values.email, password: values.password });
      setSession(response);
      notify({ title: mode === "signup" ? "Workspace created" : "Welcome back", tone: "success" });
      navigate("/app");
    } catch {
      notify({ title: "Authentication failed. Check your credentials and try again.", tone: "error" });
    }
  };

  return (
    <div className="grid min-h-screen bg-panel dark:bg-slate-950 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="hidden bg-[linear-gradient(120deg,rgba(16,24,40,0.74),rgba(37,99,235,0.3)),url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1500&q=80')] bg-cover bg-center p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="flex items-center gap-3 font-bold">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-white text-brand">P</div>
          {brandName}
        </Link>
        <div>
          <p className="max-w-xl text-4xl font-black leading-tight">Turn scattered project work into a calm operating system.</p>
          <p className="mt-4 max-w-lg text-slate-100">JWT auth, protected routes, CRUD APIs, Kanban flows, analytics, and responsive SaaS UI.</p>
        </div>
      </div>
      <div className="flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-6">
          <div className="mb-6">
            <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-brand lg:hidden">
              {brandName}
            </Link>
            <h1 className="text-2xl font-bold">{mode === "signup" ? "Create your workspace" : "Log in to your workspace"}</h1>
            <p className="mt-2 text-sm text-slate-500">
              {mode === "signup" ? "Start with a personal workspace and build from there." : "Continue planning, shipping, and learning."}
            </p>
          </div>
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            {mode === "signup" && (
              <label className="block text-sm font-medium">
                Name
                <input className="mt-2 w-full rounded-md border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900" {...register("name")} />
              </label>
            )}
            <label className="block text-sm font-medium">
              Email
              <input className="mt-2 w-full rounded-md border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900" {...register("email")} />
              {errors.email && <span className="mt-1 block text-xs text-coral">{errors.email.message}</span>}
            </label>
            <label className="block text-sm font-medium">
              Password
              <input type="password" className="mt-2 w-full rounded-md border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900" {...register("password")} />
              {errors.password && <span className="mt-1 block text-xs text-coral">{errors.password.message}</span>}
            </label>
            <Button className="w-full" disabled={isSubmitting}>
              {mode === "signup" ? "Create account" : "Log in"} <ArrowRight size={18} />
            </Button>
          </form>
          <p className="mt-5 text-center text-sm text-slate-500">
            {mode === "signup" ? "Already have an account? " : "New to ProjectHub? "}
            <Link className="font-semibold text-brand" to={mode === "signup" ? "/login" : "/signup"}>
              {mode === "signup" ? "Log in" : "Create account"}
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}

