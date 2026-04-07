"use client";
import { useState } from "react";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTrigger,
} from "./ui/popover";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "./ui/calendar";

const ToDoList = () => {
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);
  return (
    <div>
      <h1 className="text-lg font-medium mb-6">To-Do List</h1>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button className={"w-full"} variant="outline">
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date ? format(date, "PPP") : "Pick a date"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className={"p-0 w-auto"}>
          <PopoverDescription>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
            />
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <ScrollArea className={"h-[400px] mt-5"}>
        <div className="flex flex-col gap-4">
          <Card className={"p-4"}>
            <div className="flex items-center gap-3">
              <Checkbox id="todo-1" />
              <label
                htmlFor="todo-1"
                className="text-sm font-medium text-foreground leading-none peer-data-[state=notchecked]:line-through"
              >
                Lorem ipsum, dolor sit amet consectetur
              </label>
            </div>
          </Card>
          <Card className={"p-4"}>
            <div className="flex items-center gap-3">
              <Checkbox id="todo-1" checked />
              <label
                htmlFor="todo-1"
                className="text-sm font-medium text-foreground leading-none peer-data-[state=notchecked]:line-through"
              >
                Lorem ipsum, dolor sit amet consectetur
              </label>
            </div>
          </Card>
          <Card className={"p-4"}>
            <div className="flex items-center gap-3">
              <Checkbox id="todo-1" />
              <label
                htmlFor="todo-1"
                className="text-sm font-medium text-foreground leading-none peer-data-[state=notchecked]:line-through"
              >
                Lorem ipsum, dolor sit amet consectetur
              </label>
            </div>
          </Card>
          <Card className={"p-4"}>
            <div className="flex items-center gap-3">
              <Checkbox id="todo-1" checked />
              <label
                htmlFor="todo-1"
                className="text-sm font-medium text-foreground leading-none peer-data-[state=notchecked]:line-through"
              >
                Lorem ipsum, dolor sit amet consectetur
              </label>
            </div>
          </Card>
          <Card className={"p-4"}>
            <div className="flex items-center gap-3">
              <Checkbox id="todo-1" />
              <label
                htmlFor="todo-1"
                className="text-sm font-medium text-foreground leading-none peer-data-[state=notchecked]:line-through"
              >
                Lorem ipsum, dolor sit amet consectetur
              </label>
            </div>
          </Card>
          <Card className={"p-4"}>
            <div className="flex items-center gap-3">
              <Checkbox id="todo-1" checked />
              <label
                htmlFor="todo-1"
                className="text-sm font-medium text-foreground leading-none peer-data-[state=notchecked]:line-through"
              >
                Lorem ipsum, dolor sit amet consectetur
              </label>
            </div>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
};
export default ToDoList;
