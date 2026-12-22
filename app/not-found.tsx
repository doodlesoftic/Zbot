import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-paper px-5 py-24 text-center">
      <div className="mb-8">
        <Logo />
      </div>
      <Eyebrow>404</Eyebrow>
      <h1 className="mt-4 text-h2 text-midnight">Page not found</h1>
      <p className="mt-3 max-w-md text-base text-midnight/75">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button variant="primary" href="/">
          Back to home
        </Button>
        <Button variant="secondary" href="/features">
          See all features
        </Button>
      </div>
    </main>
  );
}
