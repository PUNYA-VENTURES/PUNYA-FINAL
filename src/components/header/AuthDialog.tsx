import { useEffect, useState } from "react";
import { LogIn, Mail, Smartphone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  signInWithGoogle: () => Promise<string | null>;
  signInWithEmail: (email: string) => Promise<string | null>;
  signInWithPhone: (phone: string) => Promise<string | null>;
  isLoading: boolean;
  error: string | null;
}

export function AuthDialog({
  open,
  onOpenChange,
  signInWithGoogle,
  signInWithEmail,
  signInWithPhone,
  isLoading,
  error,
}: AuthDialogProps) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setEmail("");
      setPhone("");
      setActionMessage(null);
    }
  }, [open]);

  const handleEmailSubmit = async () => {
    const message = await signInWithEmail(email);
    setActionMessage(
      message ?? `Magic link sent to ${email}. Check your inbox and return to continue.`,
    );
  };

  const handlePhoneSubmit = async () => {
    const message = await signInWithPhone(phone);
    setActionMessage(
      message ?? `OTP sent to ${phone}. Enter the code from your phone to complete sign in.`,
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl rounded-[28px] border border-slate-200 p-8 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold text-[#061B49]">
            Access your account
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-600">
            Sign in with Google, email magic link, or phone OTP to save your wishlist and get a premium checkout experience.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-6 grid gap-4">
          <Button
            variant="secondary"
            className="w-full justify-center border border-slate-200 bg-white text-slate-900 shadow-sm hover:bg-slate-50"
            onClick={signInWithGoogle}
            disabled={isLoading}
          >
            <LogIn className="h-4 w-4" />
            Continue with Google
          </Button>

          <div className="grid gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <Mail className="h-4 w-4" />
              <span>Magic link via email</span>
            </div>
            <Input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email address"
              disabled={isLoading}
            />
            <Button
              variant="default"
              className="w-full"
              onClick={handleEmailSubmit}
              disabled={!email || isLoading}
            >
              Send magic link
            </Button>
          </div>

          <div className="grid gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-3 text-sm text-slate-500">
              <Smartphone className="h-4 w-4" />
              <span>Sign in with phone</span>
            </div>
            <Input
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+91"
              disabled={isLoading}
            />
            <Button
              variant="default"
              className="w-full"
              onClick={handlePhoneSubmit}
              disabled={!phone || isLoading}
            >
              Send OTP
            </Button>
          </div>
        </div>

        {(error || actionMessage) && (
          <div
            className={cn(
              "rounded-3xl border px-4 py-3 text-sm",
              error ? "border-rose-200 bg-rose-50 text-rose-700" : "border-emerald-200 bg-emerald-50 text-emerald-700",
            )}
          >
            {error ?? actionMessage}
          </div>
        )}

        <DialogFooter className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button variant="secondary" onClick={() => setActionMessage(null)}>
            Clear
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
