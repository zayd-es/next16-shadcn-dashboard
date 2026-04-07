"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Pencil, Trash2, ArrowLeft } from "lucide-react";
import Link from "next/link";

const defaultProjects = [
  {
    id: "1",
    title: "Portfolio Website",
    description: "Personal portfolio with Next.js",
    status: "in-progress",
    progress: 65,
    date: "March 10, 2026",
  },
  {
    id: "2",
    title: "E-commerce App",
    description: "Full stack shop with Stripe",
    status: "completed",
    progress: 100,
    date: "January 5, 2026",
  },
];

const statusConfig = {
  "in-progress":
    "bg-blue-500/15 text-blue-700 dark:text-blue-400 border border-blue-500/30",
  completed:
    "bg-green-500/15 text-green-700 dark:text-green-400 border border-green-500/30",
  planned:
    "bg-gray-500/15 text-gray-700 dark:text-gray-400 border border-gray-500/30",
  "on-hold":
    "bg-orange-500/15 text-orange-700 dark:text-orange-400 border border-orange-500/30",
};

const SingleProjectPage = () => {
  const router = useRouter();
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const isDefault = ["1", "2"].includes(id);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("projects") || "[]");
    const all = [...defaultProjects, ...saved];
    const found = all.find((p) => p.id === id);

    if (found) {
      setProject(found);
      setForm(found);
    } else {
      router.push("/projects");
    }
  }, [id]);

  const handleSave = () => {
    const saved = JSON.parse(localStorage.getItem("projects") || "[]");
    const updated = saved.map((p) => (p.id === id ? form : p));
    localStorage.setItem("projects", JSON.stringify(updated));
    setProject(form);
    setEditing(false);
  };

  const handleDelete = () => {
    const saved = JSON.parse(localStorage.getItem("projects") || "[]");
    const updated = saved.filter((p) => p.id !== id);
    localStorage.setItem("projects", JSON.stringify(updated));
    router.push("/projects");
  };

  if (!project) return null;

  return (
    <div className="max-w-xl">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/projects">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-2xl font-semibold flex-1">{project.title}</h1>
        {!isDefault && (
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setEditing(!editing)}
            >
              <Pencil className="h-3.5 w-3.5 mr-1" />
              {editing ? "Cancel" : "Edit"}
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="text-red-500 hover:text-red-600 hover:bg-red-500/10 border-red-500/20"
              onClick={handleDelete}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        )}
      </div>

      <div className="bg-primary-foreground p-6 rounded-lg space-y-5">
        {editing ? (
          <>
            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={form.status}
                onValueChange={(v) => setForm({ ...form, status: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="planned">Planned</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="on-hold">On Hold</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <Label>Progress</Label>
                <span className="text-sm text-muted-foreground">
                  {form.progress}%
                </span>
              </div>
              <Slider
                value={[form.progress]}
                onValueChange={([v]) => setForm({ ...form, progress: v })}
                max={100}
                step={5}
              />
            </div>
            <Button className="w-full" onClick={handleSave}>
              Save Changes
            </Button>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Status</span>
              <Badge
                variant="outline"
                className={`text-xs border ${statusConfig[project.status]}`}
              >
                {project.status}
              </Badge>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Description</span>
              <p className="mt-1">{project.description}</p>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Created</span>
              <span>{project.date}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SingleProjectPage;
