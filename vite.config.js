import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        cars: resolve(__dirname, 'pages/cars.html'),
        booking: resolve(__dirname, 'pages/booking.html'),
        offers: resolve(__dirname, 'pages/offers.html'),
        about: resolve(__dirname, 'pages/about.html'),
        contact: resolve(__dirname, 'pages/contact.html'),
        faq: resolve(__dirname, 'pages/faq.html')
      }
    }
  }
});
