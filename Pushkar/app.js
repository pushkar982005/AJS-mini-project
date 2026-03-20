const app = angular.module('RestaurantApp', []);

app.controller('BookingController', ['$scope', '$timeout', function($scope, $timeout) {
  // Initialization
  $scope.isSubmitted = false;
  $scope.booking = {
    date: '',
    time: '',
    guests: '2',
    name: '',
    phone: '',
    specialRequest: ''
  };

  // Mock Menu Data
  $scope.menuItems = [
    { name: 'Truffle Scallops', desc: 'Pan-seared ocean scallops with black truffle butter.', price: '$28' },
    { name: 'Wagyu Ribeye', desc: 'Japanese Wagyu A5, smoked with cherry wood.', price: '$85' },
    { name: 'Saffron Risotto', desc: 'Arborio rice with Iranian saffron and edible gold leaf.', price: '$35' },
    { name: 'Octopus Carpaccio', desc: 'Thinly sliced octopus with lemon zest & chili oil.', price: '$22' }
  ];

  // Booking Function
  $scope.submitBooking = function() {
    if (!$scope.booking.name || !$scope.booking.phone || !$scope.booking.date) {
      alert('Please fill out all required fields.');
      return;
    }

    // Simulate API call
    console.log('Booking Request:', $scope.booking);
    
    // UI Feedback
    $scope.isSubmitted = true;
    
    // Clear form after delay
    $timeout(() => {
      $scope.isSubmitted = false;
      $scope.booking = {
        date: '',
        time: '',
        guests: '2',
        name: '',
        phone: '',
        specialRequest: ''
      };
    }, 5000);
  };

  // Smooth Scroll
  $scope.scrollTo = function(id) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
}]);