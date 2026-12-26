import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-screen flex-col items-start justify-center">
      <h1 className="text-5xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        There is nothing at this address.
      </p>
      <Link href="/" className="btn btn-primary mt-8">
        Go to the home page
      </Link>
    </main>
  );
}
