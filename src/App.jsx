import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Mail, Clock, Building } from 'lucide-react';

const ContactUs = () => {
  const [selectedLocation, setSelectedLocation] = useState(1); // Default to Nepal location

  const locations = [
    {
      name: "Des Moines, Iowa, United States",
      lat: 41.5868,
      lng: -93.6250
    },
    {
      name: "Kupondole, Lalitpur, Nepal",
      lat: 27.6648,
      lng: 85.3080
    },
    {
      name: "Ekta Vihar, New Delhi, India",
      lat: 28.6139,
      lng: 77.2090
    }
  ];

  const contactInfo = [
    {
      icon: <Phone className="contact-icon" />,
      label: "Admin & Sales:",
      value: "+977 981-3482367"
    },
    {
      icon: <Phone className="contact-icon" />,
      label: "Support:",
      value: "+977 979-8242729"
    },
    {
      icon: <Phone className="contact-icon" />,
      label: "Renew & Support:",
      value: "+977 982-3567890"
    },
    {
      icon: <Phone className="contact-icon" />,
      label: "Training:",
      value: "+977 970-3217654"
    },
    {
      icon: <Phone className="contact-icon" />,
      label: "Global Sales:",
      value: "+977 982-1234567 & +977 9709054210"
    },
    {
      icon: <div className="bangladesh-flag"></div>,
      label: "Sales & Support:",
      value: "+880 18222297634 (Bangladesh)"
    },
    {
      icon: <Phone className="contact-icon" />,
      label: "Office:",
      value: "01-8134224"
    },
    {
      icon: <Mail className="contact-icon" />,
      label: "",
      value: "info@consultancy.com"
    }
  ];

  return (
    <div className="contact-container">
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          background: #f8f9fa;
          line-height: 1.6;
        }

        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 20px;
        }

        .contact-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .contact-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #000;
          margin-bottom: 10px;
          position: relative;
          display: inline-block;
        }

        .contact-title::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 3px;
          background: #00d4aa;
          border-radius: 2px;
        }

        .company-section {
          margin-bottom: 40px;
        }

        .company-name {
          font-size: 1.8rem;
          font-weight: 600;
          color: #000;
          margin-bottom: 20px;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 0;
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          overflow: hidden;
          min-height: 600px;
        }

        .contact-info {
          padding: 40px 30px;
          background: #fff;
          border-right: 1px solid #e9ecef;
        }

        .location-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 12px;
          font-size: 1.3rem;
          color: #333;
        }

        .location-icon {
          width: 18px;
          
          color: #666;
          flex-shrink: 0;
          margin-top: 3px;
        }

        .location-text {
          line-height: 1.5;
        }

        .contact-methods {
          margin-top: 30px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 15px;
          font-size: 1.3rem;
          color: #333;
        }

        .contact-icon {
          width: 16px;
          height: 16px;
          color: #666;
          flex-shrink: 0;
        }

        .bangladesh-flag {
          width: 16px;
          height: 12px;
          position: relative;
          border: 1px solid #ddd;
          flex-shrink: 0;
        }

        .bangladesh-flag::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 40%;
          background: #006a4e;
        }

        .bangladesh-flag::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 60%;
          background: #f42a41;
        }

        .contact-label {
          font-weight: 500;
          color: #333;
          margin-right: 5px;
        }

        .contact-value {
          color: #333;
        }

        .map-container {
          position: relative;
          background: #f8f9fa;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .map-embed {
          width: 100%;
          height: 100%;
          border: none;
          min-height: 600px;
        }

        .location-buttons {
          position: absolute;
          bottom: 20px;
          left: 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          z-index: 10;
        }

        .location-button {
          padding: 8px 16px;
          background: rgba(255, 255, 255, 0.95);
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
          color: #333;
          font-weight: 500;
        }

        .location-button:hover {
          background: #f8f9fa;
          border-color: #000000;
        }

        .location-button.active {
          background: #000000;
          color: white;
          border-color: #000000;
        }

        .map-info {
          position: absolute;
          bottom: 30px;
          right: 30px;
          background: rgba(255, 255, 255, 0.95);
          padding: 15px 20px;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.12);
          border-left: 4px solid #000000;
          z-index: 10;
          min-width: 200px;
          max-width: 220px;
        }

        .map-info-title {
          font-weight: 600;
          font-size: 1rem;
          color: #333;
          margin-bottom: 6px;
        }

        .map-info-address {
          font-size: 0.85rem;
          color: #666;
          line-height: 1.4;
          font-weight: 400;
        }

        .ratings {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 8px;
        }

        .stars {
          color: #ffc107;
          font-size: 0.9rem;
        }

        .rating-text {
          font-size: 0.8rem;
          color: #666;
          font-weight: 400;
        }

        @media (max-width: 768px) {
          .contact-container {
            padding: 20px 15px;
          }

          .contact-title {
            font-size: 2rem;
          }

          .company-name {
            font-size: 1.5rem;
          }

          .contact-content {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .contact-info {
            padding: 30px 20px;
            border-right: none;
            border-bottom: 1px solid #e9ecef;
          }

          .map-container {
            min-height: 400px;
          }

          .location-buttons {
            position: relative;
            top: 0;
            left: 0;
            flex-direction: row;
            flex-wrap: wrap;
            padding: 15px;
            background: rgba(248, 249, 250, 0.95);
            margin: 0;
          }

          .location-button {
            font-size: 0.8rem;
            padding: 6px 12px;
          }

          .map-info {
            position: relative;
            bottom: auto;
            right: auto;
            margin: 15px;
            margin-top: 0;
          }
        }

        @media (max-width: 480px) {
          .contact-title {
            font-size: 1.8rem;
          }

          .company-name {
            font-size: 1.3rem;
          }

          .contact-info {
            padding: 20px 15px;
          }

          .contact-item {
            font-size: 0.9rem;
          }

          .location-item {
            font-size: 0.9rem;
          }
        }
      `}</style>

      <div className="contact-header">
        <h1 className="contact-title">Contact Us</h1>
      </div>

      <div className="company-section">
        <h2 className="company-name">A Global</h2>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <div className="location-item">
            <MapPin className="location-icon" />
            <div className="location-text">Des Moines, Iowa, United States</div>
          </div>
          
          <div className="location-item">
            <MapPin className="location-icon" />
            <div className="location-text">
              Kupondole, Lalitpur, Nepal (Opp. to Hotel Himalaya | Nepal)
            </div>
          </div>
          
          <div className="location-item">
            <MapPin className="location-icon" />
            <div className="location-text">Ekta Vihar, New Delhi, India</div>
          </div>

          <div className="contact-methods">
            {contactInfo.map((contact, index) => (
              <div key={index} className="contact-item">
                {contact.icon}
                <div>
                  <span className="contact-label">{contact.label}</span>
                  <span className="contact-value">{contact.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="map-container">
          <div className="location-buttons">
            {locations.map((location, index) => (
              <button
                key={index}
                className={`location-button ${selectedLocation === index ? 'active' : ''}`}
                onClick={() => setSelectedLocation(index)}
              >
                {location.name.split(',')[0]}
              </button>
            ))}
          </div>

          <iframe
            className="map-embed"
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${locations[selectedLocation].lng-0.01},${locations[selectedLocation].lat-0.01},${locations[selectedLocation].lng+0.01},${locations[selectedLocation].lat+0.01}&layer=mapnik&marker=${locations[selectedLocation].lat},${locations[selectedLocation].lng}`}
            title={`Map of ${locations[selectedLocation].name}`}
          />

          <div className="map-info">
            <div className="map-info-title">A Global</div>
            <div className="map-info-address">
              Kupondole (Opposite to Hotel<br />
              Himalaya), Lalitpur 44600
            </div>
            <div className="ratings">
              <span className="stars">★★★★★</span>
              <span className="rating-text">45 reviews</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};



export default ContactUs;
 
