import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="px-gutter py-24 text-center">
      <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
      <p className="mt-4 text-muted-foreground">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
      >
        Back to Home
      </Link>
    </main>
  )
}