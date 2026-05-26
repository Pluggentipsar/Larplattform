import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-accent/40 p-8">
      <div className="max-w-md space-y-6 text-center">
        <h1 className="font-display text-4xl font-semibold tracking-tight">Lärplattformen</h1>
        <p className="text-muted-foreground text-balance">
          En sammanhållen digital lärmiljö för svenska skolan.
        </p>
        <Button asChild size="lg">
          <Link href="/logga-in">Logga in</Link>
        </Button>
      </div>
    </div>
  );
}
