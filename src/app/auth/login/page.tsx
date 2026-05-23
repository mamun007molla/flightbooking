import { login } from "@/actions/auth/login";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <form
        action={login}
        className="space-y-4 w-full max-w-md border p-6 rounded"
      >
        <h1 className="text-2xl font-bold">Login</h1>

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
          Login
        </button>
      </form>
    </main>
  );
}
