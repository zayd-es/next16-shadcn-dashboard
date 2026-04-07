"use client";

import { cn } from "@/lib/utils";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import EditUser from "@/components/EditUser";
import Link from "next/link";

const buildUserUrl = (user) => {
  const params = new URLSearchParams({
    fullname: user.fullname || user.username,
    email: user.email,
    phone: user.phone || "",
    location: user.location || "",
    role: user.role,
    status: user.status,
    joined: user.joined || "",
  });
  return `/users/${encodeURIComponent(user.username)}?${params}`;
};

export const columns = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "username",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Username
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => (
      <Link
        href={buildUserUrl(row.original)}
        className="font-medium hover:underline px-4 text-foreground"
      >
        {row.getValue("username")}
      </Link>
    ),
  },
  {
    accessorKey: "email",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Email
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => {
      const role = row.getValue("role")?.toLowerCase();
      const roleStyles = {
        admin:
          "bg-purple-500/15 text-purple-700 dark:text-purple-400 border-purple-500/20",
        editor:
          "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/20",
        moderator:
          "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/20",
        user: "bg-slate-500/15 text-slate-700 dark:text-slate-400 border-slate-500/20",
      };
      return (
        <Badge
          className={cn(
            "capitalize border px-3 py-1 font-bold shadow-none rounded-full transition-colors",
            roleStyles[role] || roleStyles.user,
          )}
          variant="outline"
        >
          {role}
        </Badge>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status")?.toLowerCase();
      const statusStyles = {
        active:
          "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/20",
        success:
          "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/20",
        inactive:
          "bg-orange-500/15 text-orange-700 dark:text-orange-400 border-orange-500/20",
        pending:
          "bg-orange-500/15 text-orange-700 dark:text-orange-400 border-orange-500/20",
        failed:
          "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/20",
        banned:
          "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/20",
      };
      return (
        <div
          className={cn(
            "px-3 py-1 rounded-full text-center w-28 text-[11px] font-bold uppercase tracking-wider border transition-colors",
            statusStyles[status] ||
              "bg-gray-500/15 text-gray-700 border-gray-500/20",
          )}
        >
          {status}
        </div>
      );
    },
  },
  {
    accessorKey: "joined",
    header: "Joined",
    cell: ({ row }) => (
      <span className="text-muted-foreground text-sm">
        {row.getValue("joined")}
      </span>
    ),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const user = row.original;
      return (
        <Sheet>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[160px]">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href={buildUserUrl(user)}>View profile</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <SheetTrigger asChild>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                  Edit user
                </DropdownMenuItem>
              </SheetTrigger>
              <DropdownMenuItem className="text-red-600 focus:bg-red-500/10 focus:text-red-600">
                Ban user
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <EditUser user={user} />
        </Sheet>
      );
    },
  },
];
