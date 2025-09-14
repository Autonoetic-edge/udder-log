import { useEffect, useState } from "react";
import type { Cow } from "@/data/sampleCows";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast"; // Add this import
import { API_CONFIG, fetchApi } from "@/lib/config"; // Add this import
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Filter, RefreshCw, TrendingUp, TrendingDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const EnhancedDashboard = () => {
  const { toast } = useToast(); // Add this hook
  const [cows, setCows] = useState<Cow[]>([]);
  const [filteredCows, setFilteredCows] = useState<Cow[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [breedFilter, setBreedFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<string>("cow_id");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // Debug log to see if component is mounting
  console.log("EnhancedDashboard mounted, cows count:", cows.length);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        console.log("Loading cow data...");
        const response = await fetch('http://localhost:5000/api/get-all-cows');
        if (!response.ok) throw new Error('Failed to fetch data');
        const data = await response.json();
        if (data.success && Array.isArray(data.data)) {
          console.log("Loaded cows:", data.data.length);
          setCows(data.data);
        } else {
          throw new Error('Invalid data format');
        }
        setError(null);
      } catch (err) {
        console.error("Failed to load cow data:", err);
        setError("Failed to load data");
        // Fallback to sample data
        setCows([]);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadData();
  }, []);

  useEffect(() => {
    let filtered = [...cows];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(cow => 
        cow.cow_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cow.breed?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cow.purchased_from?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply breed filter
    if (breedFilter !== "all") {
      filtered = filtered.filter(cow => cow.breed === breedFilter);
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(cow => cow.health_status === statusFilter);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aVal = a[sortField as keyof Cow] || "";
      let bVal = b[sortField as keyof Cow] || "";
      
      if (sortField === "milk_yield") {
        aVal = parseFloat(String(aVal).replace(/[^0-9.]/g, "")) || 0;
        bVal = parseFloat(String(bVal).replace(/[^0-9.]/g, "")) || 0;
      }
      
      if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    setFilteredCows(filtered);
  }, [cows, searchTerm, breedFilter, statusFilter, sortField, sortDirection]);

  const handleRefresh = async () => {
    try {
      setIsRefreshing(true);
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.endpoints.GET_ALL_COWS}`);
      if (!response.ok) throw new Error('Failed to fetch data');
      const data = await response.json();
      if (data.success && Array.isArray(data.data)) {
        setCows(data.data);
      } else {
        throw new Error('Invalid data received');
      }
    } catch (error) {
      console.error('Failed to refresh data:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to fetch data",
        variant: "destructive"
      });
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleCowClick = (cowId: string) => {
    navigate(`/cow/${cowId}`);
  };

  const totalCows = filteredCows.length;
  const totalMilkProduction = Math.round(cows.reduce((sum, cow) => sum + parseFloat(cow.milk_yield || '0'), 0));
  const avgMilkYield = cows.length ? (totalMilkProduction / cows.length).toFixed(1) : "0";
  
  const cowsByBreed = cows.reduce((acc, cow) => {
    acc[cow.breed || 'Unknown'] = (acc[cow.breed || 'Unknown'] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const inseminationsLast30Days = cows.filter(cow => {
    if (!cow.last_insemination_date) return false;
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return new Date(cow.last_insemination_date) >= thirtyDaysAgo;
  }).length;

  const medicalTestResults = cows.reduce((acc, cow) => {
    const result = cow.last_test_result || 'Unknown';
    acc[result] = (acc[result] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const uniqueBreeds = [...new Set(cows.map(cow => cow.breed).filter(Boolean))];
  const uniqueStatuses = [...new Set(cows.map(cow => cow.health_status).filter(Boolean))];

  // Early returns for loading and error states
  if (isLoading) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="animate-pulse space-y-4">
              <div className="h-8 bg-muted rounded w-1/2 mx-auto"></div>
              <div className="h-4 bg-muted rounded w-3/4 mx-auto"></div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="text-destructive mb-4">⚠️ {error}</div>
            <Button onClick={handleRefresh} variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Ensure we have data to show
  if (!cows || cows.length === 0) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="text-muted-foreground mb-4">No cow data available</div>
            <Button onClick={handleRefresh} variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Data
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Interactive Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-card p-4 rounded-lg border">
        <div className="flex flex-1 gap-4 items-center">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search cows, breeds, or source..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={breedFilter} onValueChange={setBreedFilter}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Breed" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Breeds</SelectItem>
              {uniqueBreeds.map(breed => (
                <SelectItem key={breed} value={breed!}>{breed}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              {uniqueStatuses.map(status => (
                <SelectItem key={status} value={status!}>{status}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleRefresh} disabled={isRefreshing} variant="outline" size="sm">
          <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Interactive Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="hover:shadow-lg hover:scale-105 transition duration-200 cursor-pointer">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Cows</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">{totalCows}</div>
              <div className="text-sm text-muted-foreground flex items-center">
                <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                {((totalCows / cows.length) * 100).toFixed(0)}% of total
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg hover:scale-105 transition duration-200 cursor-pointer">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Recent Inseminations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">{inseminationsLast30Days}</div>
              <div className="text-sm text-muted-foreground flex items-center">
                <TrendingUp className="h-3 w-3 mr-1 text-blue-500" />
                Last 30 days
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg hover:scale-105 transition duration-200 cursor-pointer">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Health Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-green-600">
                {medicalTestResults['Healthy'] || 0}
              </div>
              <div className="text-sm text-muted-foreground flex items-center">
                <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                Healthy cows
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg hover:scale-105 transition duration-200 cursor-pointer">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Milk Production</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-orange-600">{totalMilkProduction}L</div>
              <div className="text-sm text-muted-foreground flex items-center">
                <TrendingUp className="h-3 w-3 mr-1 text-orange-500" />
                {avgMilkYield}L avg/cow/day
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Interactive Herd Management Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Interactive Herd Management</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Showing {filteredCows.length} of {cows.length} cows
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => handleSort("milk_yield")}>
              <Filter className="h-4 w-4 mr-1" />
              Sort by Yield
              {sortField === "milk_yield" && (
                sortDirection === "asc" ? <TrendingUp className="h-3 w-3 ml-1" /> : <TrendingDown className="h-3 w-3 ml-1" />
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead 
                    className="cursor-pointer hover:bg-accent transition-colors"
                    onClick={() => handleSort("cow_id")}
                  >
                    Cow ID
                    {sortField === "cow_id" && (
                      sortDirection === "asc" ? <TrendingUp className="inline h-3 w-3 ml-1" /> : <TrendingDown className="inline h-3 w-3 ml-1" />
                    )}
                  </TableHead>
                  <TableHead 
                    className="cursor-pointer hover:bg-accent transition-colors"
                    onClick={() => handleSort("breed")}
                  >
                    Breed
                    {sortField === "breed" && (
                      sortDirection === "asc" ? <TrendingUp className="inline h-3 w-3 ml-1" /> : <TrendingDown className="inline h-3 w-3 ml-1" />
                    )}
                  </TableHead>
                  <TableHead>Last Insemination</TableHead>
                  <TableHead>Health Status</TableHead>
                  <TableHead 
                    className="cursor-pointer hover:bg-accent transition-colors"
                    onClick={() => handleSort("milk_yield")}
                  >
                    Milk Yield
                    {sortField === "milk_yield" && (
                      sortDirection === "asc" ? <TrendingUp className="inline h-3 w-3 ml-1" /> : <TrendingDown className="inline h-3 w-3 ml-1" />
                    )}
                  </TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCows.slice(0, 15).map((cow) => (
                  <TableRow 
                    key={cow.cow_id} 
                    className="hover:bg-accent/50 transition-colors cursor-pointer"
                    onClick={() => handleCowClick(cow.cow_id)}
                  >
                    <TableCell className="font-medium">Cow {cow.cow_id}</TableCell>
                    <TableCell>{cow.breed}</TableCell>
                    <TableCell>{cow.last_insemination_date || "-"}</TableCell>
                    <TableCell>
                      <Badge variant={
                        cow.health_status === 'Healthy' ? 'default' : 
                        cow.health_status === 'Sick' ? 'destructive' : 'secondary'
                      }>
                        {cow.health_status || "Unknown"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono text-sm">{cow.milk_yield || "-"}</span>
                    </TableCell>
                    <TableCell>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCowClick(cow.cow_id);
                        }}
                        className="hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EnhancedDashboard;