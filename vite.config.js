import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        cars: 'pages/cars.html',
        booking: 'pages/booking.html',
        offers: 'pages/offers.html',
        about: 'pages/about.html',
        contact: 'pages/contact.html',
        faq: 'pages/faq.html'
      }
    }
  }
});
