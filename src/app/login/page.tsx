import { AuthCard } from "@/components/AuthCard";
import LoginForm from "./LoginForm";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "/";
  return (
    <AuthCard title="Sign in" subtitle="Welcome back.">
      <LoginForm next={next} linkError={sp.error === "link"} />
    </AuthCard>
  );
}
