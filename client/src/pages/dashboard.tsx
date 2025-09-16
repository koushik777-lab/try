import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import { useBooking } from "@/hooks/use-booking";
import { Booking, Enquiry } from "@shared/schema";
import { Calendar, MapPin, Phone, Mail, User, Package, CreditCard, Clock, CheckCircle, XCircle } from "lucide-react";
import BookingModal from "@/components/modals/booking-modal";

export default function Dashboard() {
  const { user } = useAuth();
  const { openBookingModal } = useBooking();

  const { data: bookings = [], isLoading: bookingsLoading } = useQuery<Booking[]>({
    queryKey: ['/api/bookings', user?.id],
    queryFn: () => fetch(`/api/bookings?userId=${user?.id}`).then(res => res.json()),
    enabled: !!user?.id,
  });

  const { data: enquiries = [], isLoading: enquiriesLoading } = useQuery<Enquiry[]>({
    queryKey: ['/api/enquiries'],
    enabled: !!user?.id,
  });

  const userEnquiries = enquiries.filter(enquiry => enquiry.email === user?.email);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getServiceTypeIcon = (type: string) => {
    switch (type) {
      case 'tour': return <MapPin className="h-5 w-5 text-primary" />;
      case 'accommodation': return <Package className="h-5 w-5 text-primary" />;
      case 'shraddha': return <User className="h-5 w-5 text-primary" />;
      case 'product': return <Package className="h-5 w-5 text-primary" />;
      default: return <Package className="h-5 w-5 text-primary" />;
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold mb-4">Please log in to access your dashboard</h1>
        <Button onClick={() => window.location.href = '/login'} data-testid="login-redirect">
          Go to Login
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Welcome Section */}
          <div className="mb-12">
            <h1 className="text-4xl font-serif font-bold mb-4">Welcome back, {user.firstName}!</h1>
            <p className="text-muted-foreground text-lg">
              Manage your spiritual journey and track your bookings from your personal dashboard.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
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
                    <p className="text-sm text-muted-foreground">Confirmed</p>
                    <p className="text-2xl font-bold text-green-600">
                      {bookings.filter(b => b.status === 'confirmed').length}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pending</p>
                    <p className="text-2xl font-bold text-yellow-600">
                      {bookings.filter(b => b.status === 'pending').length}
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Enquiries</p>
                    <p className="text-2xl font-bold text-blue-600">{userEnquiries.length}</p>
                  </div>
                  <Mail className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profile & Content Tabs */}
          <Tabs defaultValue="bookings" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="bookings" data-testid="tab-bookings">My Bookings</TabsTrigger>
              <TabsTrigger value="enquiries" data-testid="tab-enquiries">My Enquiries</TabsTrigger>
              <TabsTrigger value="profile" data-testid="tab-profile">Profile</TabsTrigger>
              <TabsTrigger value="new-booking" data-testid="tab-new-booking">New Booking</TabsTrigger>
            </TabsList>

            {/* Bookings Tab */}
            <TabsContent value="bookings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="mr-2 h-5 w-5" />
                    Your Bookings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {bookingsLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                  ) : bookings.length === 0 ? (
                    <div className="text-center py-8">
                      <Package className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No bookings yet</h3>
                      <p className="text-muted-foreground mb-4">Start your spiritual journey by booking your first service.</p>
                      <Button onClick={() => openBookingModal()} data-testid="create-first-booking">
                        Create Your First Booking
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {bookings.map((booking) => (
                        <Card key={booking.id} className="border-l-4 border-l-primary">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between">
                              <div className="flex items-start space-x-4">
                                <div>{getServiceTypeIcon(booking.serviceType)}</div>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-2">
                                    <h3 className="font-semibold capitalize">{booking.serviceType} Service</h3>
                                    <Badge className={getStatusColor(booking.status || 'pending')}>
                                      <div className="flex items-center space-x-1">
                                        {getStatusIcon(booking.status || 'pending')}
                                        <span className="capitalize">{booking.status || 'pending'}</span>
                                      </div>
                                    </Badge>
                                  </div>
                                  
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center">
                                      <User className="h-4 w-4 mr-2" />
                                      {booking.fullName}
                                    </div>
                                    <div className="flex items-center">
                                      <Phone className="h-4 w-4 mr-2" />
                                      {booking.phone}
                                    </div>
                                    <div className="flex items-center">
                                      <Mail className="h-4 w-4 mr-2" />
                                      {booking.email}
                                    </div>
                                    {booking.preferredDate && (
                                      <div className="flex items-center">
                                        <Calendar className="h-4 w-4 mr-2" />
                                        {new Date(booking.preferredDate).toLocaleDateString()}
                                      </div>
                                    )}
                                  </div>
                                  
                                  {booking.participants && (
                                    <div className="mt-2 text-sm text-muted-foreground">
                                      Participants: {booking.participants}
                                    </div>
                                  )}
                                  
                                  {booking.requirements && (
                                    <div className="mt-2">
                                      <p className="text-sm text-muted-foreground">
                                        <strong>Requirements:</strong> {booking.requirements}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                              <div className="text-right">
                                {booking.totalAmount && (
                                  <p className="text-lg font-bold text-primary">
                                    ₹{parseFloat(booking.totalAmount).toLocaleString()}
                                  </p>
                                )}
                                <p className="text-xs text-muted-foreground">
                                  Booked on {booking.createdAt ? new Date(booking.createdAt).toLocaleDateString() : 'N/A'}
                                </p>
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

            {/* Enquiries Tab */}
            <TabsContent value="enquiries" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="mr-2 h-5 w-5" />
                    Your Enquiries
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {enquiriesLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                  ) : userEnquiries.length === 0 ? (
                    <div className="text-center py-8">
                      <Mail className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No enquiries yet</h3>
                      <p className="text-muted-foreground">Your enquiries will appear here once you contact us.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {userEnquiries.map((enquiry) => (
                        <Card key={enquiry.id} className="border-l-4 border-l-blue-500">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between">
                              <div>
                                <div className="flex items-center space-x-2 mb-2">
                                  <h3 className="font-semibold">{enquiry.subject || 'General Enquiry'}</h3>
                                  <Badge variant="outline" className={
                                    enquiry.status === 'resolved' ? 'border-green-500 text-green-700' :
                                    enquiry.status === 'in-progress' ? 'border-yellow-500 text-yellow-700' :
                                    'border-blue-500 text-blue-700'
                                  }>
                                    {enquiry.status || 'new'}
                                  </Badge>
                                </div>
                                <p className="text-muted-foreground mb-3">{enquiry.message}</p>
                                <div className="text-sm text-muted-foreground">
                                  Service: {enquiry.serviceType || 'General'}
                                </div>
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {enquiry.createdAt ? new Date(enquiry.createdAt).toLocaleDateString() : 'N/A'}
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

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="mr-2 h-5 w-5" />
                    Your Profile
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                        <p className="text-lg">{user.firstName} {user.lastName}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Username</label>
                        <p className="text-lg">{user.username}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Email</label>
                        <p className="text-lg">{user.email}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Phone</label>
                        <p className="text-lg">{user.phone || 'Not provided'}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Account Type</label>
                        <p className="text-lg">{user.isAdmin ? 'Administrator' : 'Regular User'}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Member Since</label>
                        <p className="text-lg">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t">
                    <h3 className="text-lg font-semibold mb-4">Spiritual Journey Stats</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-primary">{bookings.length}</div>
                        <div className="text-sm text-muted-foreground">Total Bookings</div>
                      </div>
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {bookings.filter(b => b.status === 'confirmed').length}
                        </div>
                        <div className="text-sm text-muted-foreground">Completed</div>
                      </div>
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          {userEnquiries.length}
                        </div>
                        <div className="text-sm text-muted-foreground">Enquiries</div>
                      </div>
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">
                          {bookings.filter(b => b.serviceType === 'shraddha').length}
                        </div>
                        <div className="text-sm text-muted-foreground">Spiritual Services</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* New Booking Tab */}
            <TabsContent value="new-booking" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="mr-2 h-5 w-5" />
                    Create New Booking
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Calendar className="mx-auto h-16 w-16 text-primary mb-6" />
                    <h3 className="text-xl font-semibold mb-4">Start Your Next Spiritual Journey</h3>
                    <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                      Book your next spiritual experience, accommodation, or service with us. 
                      Let us help you on your path to enlightenment.
                    </p>
                    <div className="space-y-3">
                      <Button 
                        onClick={() => openBookingModal()}
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                        size="lg"
                        data-testid="open-booking-modal"
                      >
                        Create New Booking
                      </Button>
                      <p className="text-sm text-muted-foreground">
                        Or browse our <a href="/travel" className="text-primary hover:text-primary/80">travel packages</a>, 
                        <a href="/accommodation" className="text-primary hover:text-primary/80 ml-1">accommodations</a>, or 
                        <a href="/store" className="text-primary hover:text-primary/80 ml-1">spiritual products</a>.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <BookingModal />
    </>
  );
}
