import { AuthCard } from "@/components/AuthCard";
import LoginForm from "./LoginForm";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "/";
  return (
    <AuthCard title="Sign in" subtitle="Welcome back.">
      {sp.deleted === "1" && (
        <p role="status" className="mb-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">Your account and all its data have been deleted.</p>
      )}
      <LoginForm next={next} linkError={sp.error === "link"} />
    </AuthCard>
  );
}
