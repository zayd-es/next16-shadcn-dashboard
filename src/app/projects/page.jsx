"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Plus, Eye, Trash2 } from "lucide-react";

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
    "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/20",
  completed:
    "bg-green-500/15 text-green-600 dark:text-green-400 border-green-500/20",
  planned: "bg-gray-500/15 text-gray-600 dark:text-gray-400 border-gray-500/20",
  "on-hold":
    "bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/20",
};

const ProjectsPage = () => {
  const [projects, setProjects] = useState(defaultProjects);
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("projects") || "[]");
    setProjects([...defaultProjects, ...saved]);
  }, []);

  const handleDelete = (id) => {
    if (["1", "2"].includes(id)) return;
    const saved = JSON.parse(localStorage.getItem("projects") || "[]");
    const updated = saved.filter((p) => p.id !== id);
    localStorage.setItem("projects", JSON.stringify(updated));
    setProjects([...defaultProjects, ...updated]);
  };

  return (
    <div>
      <div className="flex items-center justify-between my-6">
        <h1 className="text-2xl font-semibold">All Projects</h1>
        <Button asChild>
          <Link href="/projects/new">
            <Plus className="h-4 w-4 mr-2" />
            Add Project
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-primary-foreground p-4 rounded-lg space-y-3 border border-border/40"
          >
            <div className="flex items-start justify-between">
              <h2 className="font-semibold text-base">{project.title}</h2>
              <Badge
                variant="outline"
                className={`text-xs border ${statusConfig[project.status]}`}
              >
                {project.status}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {project.description}
            </p>
            <div className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <Progress value={project.progress} className="h-1.5" />
            </div>
            <p className="text-xs text-muted-foreground">
              Created {project.date}
            </p>
            <div className="flex gap-2 pt-1">
              <Button asChild size="sm" variant="outline" className="flex-1">
                <Link href={`/projects/${project.id}`}>
                  <Eye className="h-3.5 w-3.5 mr-1" />
                  View
                </Link>
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="text-red-500 hover:text-red-600 hover:bg-red-500/10 border-red-500/20"
                onClick={() => handleDelete(project.id)}
                disabled={["1", "2"].includes(project.id)}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
