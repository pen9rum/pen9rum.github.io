import React from 'react';
import { bookingUrl, trackBookingClick } from '../utils/engagement';

const BookingButton = ({ className = 'btn btn-primary btn-lg', label = 'Book a Collaboration Meeting' }) => (
  <a
    className={`booking-button ${className}`}
    href={bookingUrl()}
    target="_blank"
    rel="noopener noreferrer"
    onClick={trackBookingClick}
  >
    <i className="far fa-calendar-alt me-2"></i>
    {label}
  </a>
);

export default BookingButton;
