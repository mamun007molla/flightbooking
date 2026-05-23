import { signUp } from "@/actions/auth/signup";

export default function SignupPage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <form
        action={signUp}
        className="space-y-4 w-full max-w-md border p-6 rounded"
      >
        <h1 className="text-2xl font-bold">Create Account</h1>

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded"
          required
        />

        <button type="submit" className="w-full border p-2 rounded">
          Sign Up
        </button>
      </form>
    </main>
  );
}
