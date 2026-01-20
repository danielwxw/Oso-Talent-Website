"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Clock, DollarSign, ArrowRight, AlertCircle } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Role, roleCategories, roleTypes } from "@/data/roles";

interface RoleCardProps {
  role: Role;
  index?: number;
}

export function RoleCard({ role, index = 0 }: RoleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
        <CardContent className="flex-1 p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="flex flex-wrap gap-2">
              <Badge variant={role.category === "build" ? "default" : "secondary"}>
                {roleCategories[role.category]}
              </Badge>
              <Badge variant="outline">{roleTypes[role.type]}</Badge>
            </div>
            {role.urgent && (
              <Badge variant="destructive" className="flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                Urgent
              </Badge>
            )}
          </div>

          <h3 className="text-xl font-semibold mb-2">{role.title}</h3>

          <div className="space-y-2 text-sm text-muted-foreground mb-4">
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-2 shrink-0" />
              {role.location}
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2 shrink-0" />
              {role.shift}
            </div>
            <div className="flex items-center">
              <DollarSign className="h-4 w-4 mr-2 shrink-0" />
              {role.payRange}
              {role.perDiem && (
                <span className="ml-2 text-primary">+ per diem</span>
              )}
            </div>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-3">
            {role.description}
          </p>
        </CardContent>

        <CardFooter className="p-6 pt-0">
          <Button className="w-full" variant="outline" asChild>
            <Link href={`/roles/${role.slug}`}>
              View Details
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
