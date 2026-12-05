"use client";

import {
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
  useUser,
} from "@clerk/nextjs";
import Link from "next/link";
import { useCredit } from "@/app/_contexts/CreditContext";
import Chip from "@/components/ui/Chip";

type TopNavUserSectionProps = {
  t: { signIn: string; dashboard: string; free: string; pro: string };
};

export default function TopNavUserSection({ t }: TopNavUserSectionProps) {
  const { isSignedIn, user } = useUser();
  const { subscribing } = useCredit();

  return (
    <div className="flex items-center gap-2.5">
      {isSignedIn && (
        <div className="hidden max-w-[220px] items-center gap-2 truncate md:flex">
          <Link
            href="/dashboard"
            className="type-small truncate text-mineral transition-colors duration-300 ease-batik hover:text-white"
            title={`${user.fullName || "User"} · ${t.dashboard}`}>
            {t.dashboard}
          </Link>
          <Chip tone={subscribing ? "green" : "neutral"}>
            {subscribing ? t.pro : t.free}
          </Chip>
        </div>
      )}

      <SignedOut>
        <SignInButton>
          <button
            type="button"
            className="type-button h-8 rounded-full bg-kunyit px-3 text-kunyit-ink sm:px-4 transition-opacity duration-300 hover:opacity-90">
            {t.signIn}
          </button>
        </SignInButton>
      </SignedOut>

      <SignedIn>
        <UserButton afterSignOutUrl="/" />
      </SignedIn>
    </div>
  );
}
