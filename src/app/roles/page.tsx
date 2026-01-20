"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { RoleCard } from "@/components/role-card";
import { roles, locations, roleCategories, roleTypes } from "@/data/roles";

export default function RolesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");

  const filteredRoles = useMemo(() => {
    return roles.filter((role) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          role.title.toLowerCase().includes(query) ||
          role.location.toLowerCase().includes(query) ||
          role.description.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Category filter
      if (categoryFilter !== "all" && role.category !== categoryFilter) {
        return false;
      }

      // Type filter
      if (typeFilter !== "all" && role.type !== typeFilter) {
        return false;
      }

      // Location filter
      if (locationFilter !== "all" && role.location !== locationFilter) {
        return false;
      }

      return true;
    });
  }, [searchQuery, categoryFilter, typeFilter, locationFilter]);

  const activeFiltersCount = [
    categoryFilter !== "all",
    typeFilter !== "all",
    locationFilter !== "all",
  ].filter(Boolean).length;

  const clearFilters = () => {
    setSearchQuery("");
    setCategoryFilter("all");
    setTypeFilter("all");
    setLocationFilter("all");
  };

  const urgentRoles = filteredRoles.filter((role) => role.urgent);
  const regularRoles = filteredRoles.filter((role) => !role.urgent);

  return (
    <>
      {/* Hero */}
      <section className="py-12 md:py-16 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Open Roles
            </h1>
            <p className="text-lg text-muted-foreground">
              Find data center jobs for electricians, HVAC techs, controls specialists, 
              and more. All positions include clear pay rates and verified employers.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 border-y bg-background sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by title, location, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filter Selects */}
            <div className="flex flex-wrap gap-3">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="build">Build/Construction</SelectItem>
                  <SelectItem value="operations">Operations/Maintenance</SelectItem>
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="full-time">Full-Time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="temp-to-perm">Temp-to-Perm</SelectItem>
                </SelectContent>
              </Select>

              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {activeFiltersCount > 0 && (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  <X className="h-4 w-4 mr-1" />
                  Clear filters
                </Button>
              )}
            </div>
          </div>

          {/* Active Filters Display */}
          {(searchQuery || activeFiltersCount > 0) && (
            <div className="flex flex-wrap gap-2 mt-4">
              {searchQuery && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Search: {searchQuery}
                  <button onClick={() => setSearchQuery("")}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {categoryFilter !== "all" && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  {roleCategories[categoryFilter as keyof typeof roleCategories]}
                  <button onClick={() => setCategoryFilter("all")}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {typeFilter !== "all" && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  {roleTypes[typeFilter as keyof typeof roleTypes]}
                  <button onClick={() => setTypeFilter("all")}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              {locationFilter !== "all" && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  {locationFilter}
                  <button onClick={() => setLocationFilter("all")}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <p className="text-muted-foreground">
              Showing <span className="font-medium text-foreground">{filteredRoles.length}</span> of{" "}
              <span className="font-medium text-foreground">{roles.length}</span> roles
            </p>
          </div>

          {filteredRoles.length === 0 ? (
            <div className="text-center py-16">
              <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No roles found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your filters or search terms.
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Urgent Roles */}
              {urgentRoles.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-6 flex items-center">
                    <Badge variant="destructive" className="mr-2">Urgent</Badge>
                    Immediate Start
                  </h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {urgentRoles.map((role, index) => (
                      <RoleCard key={role.id} role={role} index={index} />
                    ))}
                  </div>
                </div>
              )}

              {/* Regular Roles */}
              {regularRoles.length > 0 && (
                <div>
                  {urgentRoles.length > 0 && (
                    <h2 className="text-xl font-semibold mb-6">All Positions</h2>
                  )}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {regularRoles.map((role, index) => (
                      <RoleCard key={role.id} role={role} index={index} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Don&apos;t see the right fit?</h2>
            <p className="text-muted-foreground mb-6">
              Submit your info anyway. We&apos;re always adding new positions and can reach out 
              when something matches your skills.
            </p>
            <Button asChild>
              <Link href="/contact">Contact a Recruiter</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
