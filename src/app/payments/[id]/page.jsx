import React from "react";
import { notFound } from "next/navigation";
import { users } from "../../lib/data";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const statusConfig = {
  success:
    "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  failed: "bg-destructive/10 text-destructive border-destructive/20",
  pending:
    "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  processing: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
};

const roleConfig = {
  admin:
    "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
  editor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  user: "bg-secondary text-secondary-foreground border-border",
};

const SinglePaymentPage = async ({ params }) => {
  const { id } = await params;
  const user = users.find((u) => String(u.id) === String(id));

  if (!user) return notFound();

  return (
    <div className="max-w-xl mx-auto py-8 px-4">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full size-9"
            asChild
          >
            <Link href="/payments">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Payment Details
          </h1>
        </div>
      </div>

      <div className="space-y-6">
        {/* Transaction Card */}
        <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
            Transaction Information
          </h2>
          <div className="grid grid-cols-[100px_1fr] gap-y-4 items-center text-sm">
            <span className="text-muted-foreground font-medium">Reference</span>
            <span className="font-mono bg-muted px-2 py-0.5 rounded text-xs w-fit">
              #{user.id}
            </span>

            <span className="text-muted-foreground font-medium">Amount</span>
            <span className="text-lg font-bold">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
              }).format(user.amount)}
            </span>

            <span className="text-muted-foreground font-medium">Status</span>
            <Badge
              variant="outline"
              className={cn(
                "capitalize px-2.5 py-0.5",
                statusConfig[user.status],
              )}
            >
              {user.status}
            </Badge>
          </div>
        </div>

        {/* Customer Card */}
        <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm relative overflow-hidden">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="font-semibold text-lg">Customer Info</h2>
              <p className="text-xs text-muted-foreground mt-1">
                Verified account details
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              className="font-medium"
              asChild
            >
              <Link href={`/users/${encodeURIComponent(user.username)}`}>
                View Profile
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-1">
              <p className="text-muted-foreground font-medium text-xs uppercase tracking-wider">
                Full Name
              </p>
              <p className="font-semibold">{user.username}</p>
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground font-medium text-xs uppercase tracking-wider">
                Email Address
              </p>
              <p className="font-semibold truncate">{user.email}</p>
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground font-medium text-xs uppercase tracking-wider">
                Location
              </p>
              <p className="font-semibold">{user.location}</p>
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground font-medium text-xs uppercase tracking-wider">
                Access Role
              </p>
              <Badge
                variant="outline"
                className={cn("font-medium", roleConfig[user.role])}
              >
                {user.role}
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SinglePaymentPage;
