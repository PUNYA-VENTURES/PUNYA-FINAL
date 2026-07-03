import { Link } from "@tanstack/react-router";
import { Bookmark, ChevronDown, LogOut, ShoppingBag, User as UserIcon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { User } from "@supabase/supabase-js";

interface UserMenuProps {
  user: User | null;
  onSignOut: () => Promise<string | null>;
  onOpenAuth: () => void;
}

function getInitials(email?: string | null) {
  if (!email) return "P";
  return email
    .split("@")[0]
    .split(/\.|_|-|\s+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase())
    .slice(0, 2)
    .join("");
}

export function UserMenu({ user, onSignOut, onOpenAuth }: UserMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-50">
          {user ? (
            <Avatar className="h-10 w-10">
              {user.user_metadata?.avatar_url ? (
                <AvatarImage src={user.user_metadata.avatar_url} alt={user.email ?? "Profile"} />
              ) : (
                <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
              )}
            </Avatar>
          ) : (
            <UserIcon className="h-5 w-5" />
          )}
          <ChevronDown className="absolute right-0 bottom-0 h-4 w-4 text-slate-500" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        {user ? (
          <div className="space-y-2 px-4 py-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">{user.user_metadata?.full_name ?? user.email ?? "Your account"}</p>
              <p className="text-xs text-slate-500">Premium access enabled</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
              {user.email}
            </div>
          </div>
        ) : (
          <div className="space-y-2 px-4 py-4">
            <p className="text-sm font-semibold text-slate-900">Member access</p>
            <p className="text-xs text-slate-500">
              Sign in to save your wishlist, access premium support, and keep training preferences in sync.
            </p>
          </div>
        )}

        <DropdownMenuSeparator />

        {user ? (
          <>
            <DropdownMenuItem asChild>
              <Link to="/wishlist" className="flex items-center gap-2">
                <Bookmark className="h-4 w-4" />
                My Wishlist
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/cart" className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" />
                My Cart
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="text-rose-600 hover:bg-rose-50"
              onClick={async () => {
                await onSignOut();
              }}
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </>
        ) : (
          <DropdownMenuItem onClick={onOpenAuth} className="flex items-center gap-2">
            <UserIcon className="h-4 w-4" />
            Sign in / Register
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
