import React from "react";
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
import Image from "next/image";
import { Badge } from "./ui/badge";

const CardList = ({ title }) => {
  const popularContent = [
    {
      id: 1,
      title: "JavaScript Tutorial",
      badge: "Coding",
      image:
        "https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=800",
      count: 4300,
    },
    {
      id: 2,
      title: "Tech Trends 2025",
      badge: "Tech",
      image:
        "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=800",
      count: 3200,
    },
    {
      id: 3,
      title: "The Future of AI",
      badge: "AI",
      image:
        "https://images.pexels.com/photos/2007647/pexels-photo-2007647.jpeg?auto=compress&cs=tinysrgb&w=800",
      count: 2400,
    },
    {
      id: 4,
      title: "React Hooks Explained",
      badge: "Coding",
      image:
        "https://images.pexels.com/photos/943096/pexels-photo-943096.jpeg?auto=compress&cs=tinysrgb&w=800",
      count: 1500,
    },
    {
      id: 5,
      title: "Image Generation with AI",
      badge: "AI",
      image:
        "https://images.pexels.com/photos/3094799/pexels-photo-3094799.jpeg?auto=compress&cs=tinysrgb&w=800",
      count: 1200,
    },
  ];

  const latestTransactions = [
    {
      id: 1,
      title: "Subscription Renewal",
      badge: "John Doe",
      image:
        "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=800",
      count: 1400,
    },
    {
      id: 2,
      title: "Payment for Services",
      badge: "Jane Smith",
      image:
        "https://images.pexels.com/photos/4969918/pexels-photo-4969918.jpeg?auto=compress&cs=tinysrgb&w=800",
      count: 2100,
    },
    {
      id: 3,
      title: "Subscription Renewal",
      badge: "Michael Johnson",
      image:
        "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=800",
      count: 1300,
    },
    {
      id: 4,
      title: "Payment for Services",
      badge: "Lily Adams",
      image:
        "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=800",
      count: 2500,
    },
    {
      id: 5,
      title: "Subscription Renewal",
      badge: "Sam Brown",
      image:
        "https://images.pexels.com/photos/1680175/pexels-photo-1680175.jpeg?auto=compress&cs=tinysrgb&w=800",
      count: 1400,
    },
  ];
  const list =
    title === "Popular Content" ? popularContent : latestTransactions;
  return (
    <div>
      <h1 className="text-lg  font-medium mb-6">{title}</h1>
      <div className="flex  flex-col gap-2">
        {list.map((item) => (
          <Card
            key={item.id}
            className="flex flex-row items-center justify-between gap-4 p-2 overflow-hidden "
          >
            {/* Image Container */}
            <div className="w-12 h-12 rounded-lg relative overflow-hidden flex-shrink-0">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-1 flex-1 min-w-0">
              <h3 className="text-sm font-semibold leading-tight">
                {item.title}
              </h3>
              <div className="w-fit">
                <Badge
                  variant="secondary"
                  className="text-[10px] px-2 py-0 h-5 border-none"
                >
                  {item.badge}
                </Badge>
              </div>
            </div>

            <div className="flex flex-col items-end flex-shrink-0">
              <span className="text-sm font-semibold">
                {item.count / 1000}k
              </span>
              <span className="text-[10px] text-muted-foreground">views</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CardList;
