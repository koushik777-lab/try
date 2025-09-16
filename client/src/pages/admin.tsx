import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Product, 
  TravelPackage, 
  Accommodation, 
  Booking, 
  Enquiry, 
  Article,
  InsertProduct,
  InsertTravelPackage,
  InsertAccommodation,
  InsertArticle
} from "@shared/schema";
import { 
  Package, 
  MapPin, 
  Building, 
  Calendar, 
  Mail, 
  FileText, 
  Users, 
  TrendingUp,
  Edit,
  Trash2,
  Plus,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  DollarSign
} from "lucide-react";

export default function Admin() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [selectedTab, setSelectedTab] = useState("dashboard");
  const [editingItem, setEditingItem] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<any>({});

  // Data queries
  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const { data: travelPackages = [], isLoading: packagesLoading } = useQuery<TravelPackage[]>({
    queryKey: ['/api/travel'],
  });

  const { data: accommodations = [], isLoading: accommodationsLoading } = useQuery<Accommodation[]>({
    queryKey: ['/api/accommodations'],
  });

  const { data: bookings = [], isLoading: bookingsLoading } = useQuery<Booking[]>({
    queryKey: ['/api/bookings'],
  });

  const { data: enquiries = [], isLoading: enquiriesLoading } = useQuery<Enquiry[]>({
    queryKey: ['/api/enquiries'],
  });

  const { data: articles = [], isLoading: articlesLoading } = useQuery<Article[]>({
    queryKey: ['/api/articles'],
  });

  // Mutations
  const createProductMutation = useMutation({
    mutationFn: (data: InsertProduct) => apiRequest('POST', '/api/products', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      toast({ title: "Product created successfully" });
      setShowForm(false);
      setFormData({});
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InsertProduct> }) => 
      apiRequest('PUT', `/api/products/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      toast({ title: "Product updated successfully" });
      setEditingItem(null);
      setFormData({});
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: (id: string) => apiRequest('DELETE', `/api/products/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      toast({ title: "Product deleted successfully" });
    },
  });

  const createTravelMutation = useMutation({
    mutationFn: (data: InsertTravelPackage) => apiRequest('POST', '/api/travel', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/travel'] });
      toast({ title: "Travel package created successfully" });
      setShowForm(false);
      setFormData({});
    },
  });

  const updateTravelMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<InsertTravelPackage> }) => 
      apiRequest('PUT', `/api/travel/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/travel'] });
      toast({ title: "Travel package updated successfully" });
      setEditingItem(null);
      setFormData({});
    },
  });

  const deleteTravelMutation = useMutation({
    mutationFn: (id: string) => apiRequest('DELETE', `/api/travel/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/travel'] });
      toast({ title: "Travel package deleted successfully" });
    },
  });

  const updateBookingMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: { status: string } }) => 
      apiRequest('PUT', `/api/bookings/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bookings'] });
      toast({ title: "Booking status updated successfully" });
    },
  });

  const updateEnquiryMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: { status: string } }) => 
      apiRequest('PUT', `/api/enquiries/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/enquiries'] });
      toast({ title: "Enquiry status updated successfully" });
    },
  });

  // Check admin access
  if (!user?.isAdmin) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold mb-4">Access Denied</h1>
        <p className="text-muted-foreground">You don't have permission to access the admin panel.</p>
      </div>
    );
  }

  // Helper functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'new': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleFormSubmit = async (e: React.FormEvent, type: string) => {
    e.preventDefault();
    
    try {
      if (editingItem) {
        // Update existing item
        switch (type) {
          case 'product':
            await updateProductMutation.mutateAsync({ id: editingItem.id, data: formData });
            break;
          case 'travel':
            await updateTravelMutation.mutateAsync({ id: editingItem.id, data: formData });
            break;
        }
      } else {
        // Create new item
        switch (type) {
          case 'product':
            await createProductMutation.mutateAsync(formData);
            break;
          case 'travel':
            await createTravelMutation.mutateAsync(formData);
            break;
        }
      }
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    }
  };

  const totalRevenue = bookings.reduce((sum, booking) => 
    sum + (booking.totalAmount ? parseFloat(booking.totalAmount) : 0), 0
  );

  return (
    <div className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-serif font-bold mb-4">Admin Dashboard</h1>
          <p className="text-muted-foreground text-lg">
            Manage your spiritual business with comprehensive tools and analytics.
          </p>
        </div>

        {/* Admin Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard" data-testid="admin-tab-dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="products" data-testid="admin-tab-products">Products</TabsTrigger>
            <TabsTrigger value="travel" data-testid="admin-tab-travel">Travel</TabsTrigger>
            <TabsTrigger value="accommodations" data-testid="admin-tab-accommodations">Hotels</TabsTrigger>
            <TabsTrigger value="bookings" data-testid="admin-tab-bookings">Bookings</TabsTrigger>
            <TabsTrigger value="enquiries" data-testid="admin-tab-enquiries">Enquiries</TabsTrigger>
          </TabsList>

          {/* Dashboard Overview */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Revenue</p>
                      <p className="text-2xl font-bold text-green-600">₹{totalRevenue.toLocaleString()}</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Bookings</p>
                      <p className="text-2xl font-bold text-primary">{bookings.length}</p>
                    </div>
                    <Calendar className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Products</p>
                      <p className="text-2xl font-bold text-blue-600">{products.length}</p>
                    </div>
                    <Package className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Enquiries</p>
                      <p className="text-2xl font-bold text-purple-600">{enquiries.length}</p>
                    </div>
                    <Mail className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {bookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{booking.fullName}</p>
                          <p className="text-sm text-muted-foreground">
                            {booking.serviceType} • {booking.createdAt ? new Date(booking.createdAt).toLocaleDateString() : 'N/A'}
                          </p>
                        </div>
                        <Badge className={getStatusColor(booking.status || 'pending')}>
                          {booking.status || 'pending'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Enquiries</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {enquiries.slice(0, 5).map((enquiry) => (
                      <div key={enquiry.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{enquiry.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {enquiry.subject || 'General'} • {enquiry.createdAt ? new Date(enquiry.createdAt).toLocaleDateString() : 'N/A'}
                          </p>
                        </div>
                        <Badge className={getStatusColor(enquiry.status || 'new')}>
                          {enquiry.status || 'new'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Products Management */}
          <TabsContent value="products" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">Products Management</h2>
              <Dialog open={showForm} onOpenChange={setShowForm}>
                <DialogTrigger asChild>
                  <Button data-testid="add-product">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Product
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>{editingItem ? 'Edit Product' : 'Add New Product'}</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={(e) => handleFormSubmit(e, 'product')} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Product Name *</Label>
                        <Input
                          id="name"
                          value={formData.name || ''}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          required
                          data-testid="product-name-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="category">Category *</Label>
                        <Select 
                          value={formData.category || ''} 
                          onValueChange={(value) => setFormData({...formData, category: value})}
                        >
                          <SelectTrigger data-testid="product-category-select">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="rudraksha">Rudraksha</SelectItem>
                            <SelectItem value="handicraft">Handicraft</SelectItem>
                            <SelectItem value="spiritual">Spiritual Items</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="description">Description *</Label>
                      <Textarea
                        id="description"
                        value={formData.description || ''}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        required
                        data-testid="product-description-input"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="price">Price *</Label>
                        <Input
                          id="price"
                          type="number"
                          step="0.01"
                          value={formData.price || ''}
                          onChange={(e) => setFormData({...formData, price: e.target.value})}
                          required
                          data-testid="product-price-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="originalPrice">Original Price</Label>
                        <Input
                          id="originalPrice"
                          type="number"
                          step="0.01"
                          value={formData.originalPrice || ''}
                          onChange={(e) => setFormData({...formData, originalPrice: e.target.value})}
                          data-testid="product-original-price-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="stock">Stock</Label>
                        <Input
                          id="stock"
                          type="number"
                          value={formData.stock || 0}
                          onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value)})}
                          data-testid="product-stock-input"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="imageUrl">Image URL *</Label>
                      <Input
                        id="imageUrl"
                        value={formData.imageUrl || ''}
                        onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                        required
                        data-testid="product-image-input"
                      />
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button type="button" variant="outline" onClick={() => {
                        setShowForm(false);
                        setEditingItem(null);
                        setFormData({});
                      }}>
                        Cancel
                      </Button>
                      <Button type="submit" data-testid="save-product">
                        {editingItem ? 'Update' : 'Create'} Product
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((product) => (
                      <TableRow key={product.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded object-cover" />
                            <div>
                              <p className="font-medium">{product.name}</p>
                              <p className="text-sm text-muted-foreground">ID: {product.id}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="capitalize">{product.category}</TableCell>
                        <TableCell>₹{parseFloat(product.price).toLocaleString()}</TableCell>
                        <TableCell>{product.stock}</TableCell>
                        <TableCell>
                          <Badge className={product.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                            {product.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setEditingItem(product);
                                setFormData(product);
                                setShowForm(true);
                              }}
                              data-testid={`edit-product-${product.id}`}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => deleteProductMutation.mutate(product.id)}
                              data-testid={`delete-product-${product.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Travel Packages Management */}
          <TabsContent value="travel" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">Travel Packages</h2>
              <Dialog open={showForm} onOpenChange={setShowForm}>
                <DialogTrigger asChild>
                  <Button data-testid="add-travel-package">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Package
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>{editingItem ? 'Edit Package' : 'Add New Package'}</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={(e) => handleFormSubmit(e, 'travel')} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Package Name *</Label>
                        <Input
                          id="name"
                          value={formData.name || ''}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          required
                          data-testid="travel-name-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="destination">Destination *</Label>
                        <Input
                          id="destination"
                          value={formData.destination || ''}
                          onChange={(e) => setFormData({...formData, destination: e.target.value})}
                          required
                          data-testid="travel-destination-input"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="description">Description *</Label>
                      <Textarea
                        id="description"
                        value={formData.description || ''}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        required
                        data-testid="travel-description-input"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="price">Price *</Label>
                        <Input
                          id="price"
                          type="number"
                          step="0.01"
                          value={formData.price || ''}
                          onChange={(e) => setFormData({...formData, price: e.target.value})}
                          required
                          data-testid="travel-price-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="duration">Duration *</Label>
                        <Input
                          id="duration"
                          value={formData.duration || ''}
                          onChange={(e) => setFormData({...formData, duration: e.target.value})}
                          required
                          data-testid="travel-duration-input"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="imageUrl">Image URL *</Label>
                      <Input
                        id="imageUrl"
                        value={formData.imageUrl || ''}
                        onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                        required
                        data-testid="travel-image-input"
                      />
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button type="button" variant="outline" onClick={() => {
                        setShowForm(false);
                        setEditingItem(null);
                        setFormData({});
                      }}>
                        Cancel
                      </Button>
                      <Button type="submit" data-testid="save-travel-package">
                        {editingItem ? 'Update' : 'Create'} Package
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Package</TableHead>
                      <TableHead>Destination</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {travelPackages.map((pkg) => (
                      <TableRow key={pkg.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <img src={pkg.imageUrl} alt={pkg.name} className="w-10 h-10 rounded object-cover" />
                            <div>
                              <p className="font-medium">{pkg.name}</p>
                              <p className="text-sm text-muted-foreground">ID: {pkg.id}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{pkg.destination}</TableCell>
                        <TableCell>{pkg.duration}</TableCell>
                        <TableCell>₹{parseFloat(pkg.price).toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge className={pkg.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                            {pkg.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setEditingItem(pkg);
                                setFormData(pkg);
                                setShowForm(true);
                              }}
                              data-testid={`edit-travel-${pkg.id}`}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => deleteTravelMutation.mutate(pkg.id)}
                              data-testid={`delete-travel-${pkg.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Accommodations Management */}
          <TabsContent value="accommodations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Accommodations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Building className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Accommodation Management</h3>
                  <p className="text-muted-foreground">
                    Accommodation management features will be available here.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bookings Management */}
          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Booking Management</CardTitle>
              </CardHeader>
              <CardContent>
                {bookingsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <Card key={booking.id} className="border-l-4 border-l-primary">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <h3 className="font-semibold">{booking.fullName}</h3>
                                <Badge className={getStatusColor(booking.status || 'pending')}>
                                  {booking.status || 'pending'}
                                </Badge>
                              </div>
                              <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                                <div>Email: {booking.email}</div>
                                <div>Phone: {booking.phone}</div>
                                <div>Service: {booking.serviceType}</div>
                                <div>Participants: {booking.participants}</div>
                              </div>
                              {booking.requirements && (
                                <p className="text-sm text-muted-foreground">
                                  Requirements: {booking.requirements}
                                </p>
                              )}
                            </div>
                            <div className="flex items-center space-x-2">
                              <Select 
                                value={booking.status || 'pending'} 
                                onValueChange={(value) => 
                                  updateBookingMutation.mutate({ id: booking.id, data: { status: value } })
                                }
                              >
                                <SelectTrigger className="w-32" data-testid={`booking-status-${booking.id}`}>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="pending">Pending</SelectItem>
                                  <SelectItem value="confirmed">Confirmed</SelectItem>
                                  <SelectItem value="cancelled">Cancelled</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enquiries Management */}
          <TabsContent value="enquiries" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Enquiry Management</CardTitle>
              </CardHeader>
              <CardContent>
                {enquiriesLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {enquiries.map((enquiry) => (
                      <Card key={enquiry.id} className="border-l-4 border-l-blue-500">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <h3 className="font-semibold">{enquiry.name}</h3>
                                <Badge className={getStatusColor(enquiry.status || 'new')}>
                                  {enquiry.status || 'new'}
                                </Badge>
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Subject: {enquiry.subject || 'General Enquiry'}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Email: {enquiry.email}
                              </div>
                              <p className="text-sm">{enquiry.message}</p>
                              <div className="text-xs text-muted-foreground">
                                {enquiry.createdAt ? new Date(enquiry.createdAt).toLocaleString() : 'N/A'}
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Select 
                                value={enquiry.status || 'new'} 
                                onValueChange={(value) => 
                                  updateEnquiryMutation.mutate({ id: enquiry.id, data: { status: value } })
                                }
                              >
                                <SelectTrigger className="w-32" data-testid={`enquiry-status-${enquiry.id}`}>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="new">New</SelectItem>
                                  <SelectItem value="in-progress">In Progress</SelectItem>
                                  <SelectItem value="resolved">Resolved</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
