import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { NeonButton } from "@/components/ui/neon-button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md border-white/10 bg-black/50 backdrop-blur">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <h1 className="text-2xl font-display font-bold text-white">404 Error</h1>
          </div>
          
          <p className="mt-4 text-sm text-gray-400 mb-8 font-mono">
            System Failure: The requested sector coordinates could not be located in the current simulation.
          </p>

          <Link href="/">
            <NeonButton className="w-full">
              Return to Base
            </NeonButton>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
