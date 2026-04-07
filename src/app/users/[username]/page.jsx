import React from "react";
import { notFound } from "next/navigation";
import { users } from "../../lib/data";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import CardList from "@/components/CardList";
import { BadgeCheck, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import EditUser from "@/components/EditUser";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AppLineChart } from "@/components/AppLineChart";

const SingleUserPage = async ({ params }) => {
  const { username } = await params;
  const decoded = decodeURIComponent(username);
  const baseUser = users.find((u) => u.username === decoded);
  if (!baseUser) return notFound();

  const initials = baseUser.username
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div>
      <Breadcrumb className="my-4">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/users">Users</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{baseUser.username}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mt-4 flex flex-col md:flex-row gap-8 overflow-hidden">
        {/* LEFT */}
        <div className="w-full md:w-2/5 space-y-6 min-w-0 overflow-hidden">
          <div className="bg-primary-foreground p-4 rounded-lg">
            <h1 className="text-xl font-semibold">User Badges</h1>
            <div className="flex gap-2 mt-4">
              <BadgeCheck
                size={36}
                className="rounded-full bg-blue-500/30 border-1 border-blue-500/50 p-2"
              />
              {baseUser.role === "admin" && (
                <Shield
                  size={36}
                  className="rounded-full bg-green-800/30 border-1 border-green-800/50 p-2"
                />
              )}
            </div>
          </div>

          <div className="bg-primary-foreground p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold">User Information</h1>
              <Sheet>
                <SheetTrigger asChild>
                  <Button>Edit User</Button>
                </SheetTrigger>
                <EditUser user={baseUser} />
              </Sheet>
            </div>
            <div className="space-y-2 mt-4">
              <p className="text-sm text-muted-foreground">
                profile completion
              </p>
              <Progress value={70} className="w-full" />
            </div>
            <div className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-2 mt-4 text-sm">
              <span className="font-bold">Username:</span>
              <span className="text-muted-foreground">{baseUser.username}</span>

              <span className="font-bold">Email:</span>
              <span className="text-muted-foreground">{baseUser.email}</span>

              <span className="font-bold">Phone:</span>
              <span className="text-muted-foreground">{baseUser.phone}</span>

              <span className="font-bold">Location:</span>
              <span className="text-muted-foreground">{baseUser.location}</span>

              <span className="font-bold">Role:</span>
              <Badge className="text-xs w-fit">{baseUser.role}</Badge>
            </div>
          </div>

          <div className="bg-primary-foreground p-4 rounded-lg">
            <CardList title="Recent Transactions" />
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-full md:w-3/5 space-y-6">
          <div className="bg-primary-foreground p-4 rounded-lg space-y-2">
            <div className="flex items-center gap-2">
              <Avatar className="size-12">
                <AvatarImage src="/meZayd.jpeg" />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <h1 className="text-lg font-semibold">{baseUser.username}</h1>
            </div>
            <p className="text-sm text-muted-foreground">
              User from {baseUser.location} managing transactions with{" "}
              {baseUser.status} status.
            </p>
          </div>
          <div className="bg-primary-foreground p-4 rounded-lg">
            <h1 className="text-xl font-semibold mb-4">User Activity</h1>
            <AppLineChart />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleUserPage;
