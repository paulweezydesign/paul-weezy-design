import { useState, useEffect } from "react";
import { useToast } from "@/hooks/useToast";
import { getResearchRequests } from "@/api/research";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Filter, Plus, Search } from "lucide-react";

export function ResearchPage() {
  const [researchRequests, setResearchRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredRequests, setFilteredRequests] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const fetchResearchRequests = async () => {
      try {
        const data = await getResearchRequests();
        setResearchRequests(data.research);
        setFilteredRequests(data.research);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load research requests",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchResearchRequests();
  }, [toast]);

  useEffect(() => {
    if (searchQuery) {
      const filtered = researchRequests.filter(
        (request) =>
          request.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
          request.focusAreas.some((area: string) =>
            area.toLowerCase().includes(searchQuery.toLowerCase())
          )
      );
      setFilteredRequests(filtered);
    } else {
      setFilteredRequests(researchRequests);
    }
  }, [searchQuery, researchRequests]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "in-progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Research Hub</h1>
        <p className="text-muted-foreground">
          Submit research requests and access comprehensive documentation
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search research..."
              className="w-full pl-8 md:w-[300px]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
            <span className="sr-only">Filter</span>
          </Button>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Research Request
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>Create Research Request</DialogTitle>
              <DialogDescription>
                Submit a new research request with your specific requirements.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="topic">Research Topic</Label>
                <Input id="topic" placeholder="Enter research topic" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="depth">Research Depth</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select depth" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="exploratory">Exploratory</SelectItem>
                    <SelectItem value="thorough">Thorough</SelectItem>
                    <SelectItem value="comprehensive">Comprehensive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="focus-areas">Focus Areas</Label>
                <Textarea
                  id="focus-areas"
                  placeholder="Enter focus areas (comma separated)"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="timeline">Timeline</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1 day">1 day</SelectItem>
                    <SelectItem value="2 days">2 days</SelectItem>
                    <SelectItem value="3 days">3 days</SelectItem>
                    <SelectItem value="5 days">5 days</SelectItem>
                    <SelectItem value="1 week">1 week</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Submit Request</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Requests</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          {loading ? (
            <div className="flex h-[400px] items-center justify-center">
              <p className="text-muted-foreground">Loading research requests...</p>
            </div>
          ) : filteredRequests.length === 0 ? (
            <div className="flex h-[400px] flex-col items-center justify-center">
              <p className="text-muted-foreground">No research requests found</p>
              <Button variant="outline" className="mt-4">
                Create New Request
              </Button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredRequests.map((request) => (
                <Card key={request._id} className="overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <Badge
                        className={`capitalize ${getStatusColor(request.status)}`}
                      >
                        {request.status}
                      </Badge>
                      <div className="text-sm text-muted-foreground">
                        {new Date(request.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <CardTitle className="mt-2 line-clamp-1">{request.topic}</CardTitle>
                    <CardDescription>
                      Depth: <span className="capitalize">{request.depth}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm font-medium">Focus Areas:</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {request.focusAreas.map((area: string, index: number) => (
                            <Badge key={index} variant="outline">
                              {area}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium">Timeline:</p>
                        <p className="text-sm text-muted-foreground">
                          {request.timeline}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="border-t bg-muted/50 px-6 py-3">
                    <Button
                      variant="default"
                      size="sm"
                      className="w-full"
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      View Details
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
        <TabsContent value="completed" className="space-y-4">
          {/* Similar structure as "all" tab but filtered for completed requests */}
        </TabsContent>
        <TabsContent value="in-progress" className="space-y-4">
          {/* Similar structure as "all" tab but filtered for in-progress requests */}
        </TabsContent>
        <TabsContent value="pending" className="space-y-4">
          {/* Similar structure as "all" tab but filtered for pending requests */}
        </TabsContent>
      </Tabs>
    </div>
  );
}