"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to home after a brief moment
    const timeout = setTimeout(() => {
      router.push("/");
    }, 100); // Immediate redirect, or add delay for user feedback

    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
        <p>Redirecting to home...</p>
      </div>
    </div>
  );
}
