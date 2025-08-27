import React, { useState, useEffect } from 'react';
import Card from './Card';
import Input from './Input';
import { useNavigate, useLocation } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { addMerchant } from '../../api/admin/AddmerchantApi';

interface AddressFormData {
  FullName: string;
  MobilePhone: string;
  Email: string;
  Region: string;
  City: string;
  SubCity: string;
  Latitude: string;
  Longitude: string;
}

const AddressForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSuccess, setIsSuccess] = useState(false); // ✅ success state

  const [formData, setFormData] = useState<AddressFormData>({
    FullName: '',
    MobilePhone: '',
    Email: '',
    Region: '',
    City: '',
    SubCity: '',
    Latitude: '',
    Longitude: '',
  });

  const logoFile = (location.state as any)?.logoFile as File | null;

  useEffect(() => {
    if (!logoFile) {
      alert('Missing logo file, please start from the first step.');
      navigate('/business-info');
    }
  }, [logoFile, navigate]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    let value = e.target.value;
    if (e.target.name === 'Email') {
      value = value.trim();
    }
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Optional client email format validation (simple)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.Email)) {
      alert('Please enter a valid email address.');
      return;
    }

    try {
      const businessDataString = localStorage.getItem('merchantBusinessData');
      if (!businessDataString || !logoFile) {
        alert('Missing business info or logo file. Please go back and complete the form.');
        return;
      }

      const businessData = JSON.parse(businessDataString);
      const formPayload = new FormData();

      // Append business fields
      formPayload.append('Username', businessData.Username);
      formPayload.append('Email', formData.Email);
      formPayload.append('BusinessName', businessData.BusinessName);
      formPayload.append('BrandName', businessData.BrandName);
      formPayload.append('TradeLicenseNumber', businessData.TradeLicenseNumber);
      formPayload.append('VatRegistrationNumber', businessData.VatRegistrationNumber);
      formPayload.append('Description', businessData.Description);
      formPayload.append('LogoFile', logoFile);

      // Append contact & address
      formPayload.append('FullName', formData.FullName);
      formPayload.append('MobilePhone', formData.MobilePhone);
      formPayload.append('Region', formData.Region);
      formPayload.append('City', formData.City);
      formPayload.append('SubCity', formData.SubCity);
      formPayload.append('Latitude', formData.Latitude);
      formPayload.append('Longitude', formData.Longitude);

      console.log('📦 Final payload:');
      for (const pair of formPayload.entries()) {
        console.log(pair[0], pair[1]);
      }

      await addMerchant(formPayload);
            setIsSuccess(true);

   setTimeout(() => {
        localStorage.removeItem('merchantBusinessData');
        navigate('/admin-merchant', { state: { justAdded: true } });
      }, 2000);
            // localStorage.removeItem('merchantBusinessData');
      // navigate('/admin-merchant', { state: { justAdded: true } });
    } catch (error) {
      console.error('❌ Submission failed:', error);
      alert('Failed to add merchant.');
    }
  };

  const LocationMarker = () => {
    useMapEvents({
      click(e) {
        setFormData((prev) => ({
          ...prev,
          Latitude: e.latlng.lat.toString(),
          Longitude: e.latlng.lng.toString(),
        }));
      },
    });
    return null;
  };

  return (
        <div className="relative">
      {/* ✅ Success overlay */}
      {isSuccess && (
  <div className="absolute inset-0 bg-white/90 flex items-center justify-center z-[9999] rounded-lg">
    <div className="text-center">
      <div className="text-green-600 text-5xl mb-4">✅</div>
      <p className="text-lg font-semibold">Merchant added successfully!</p>
    </div>
  </div>
)}

    <form onSubmit={handleSubmit} className="space-y-6">
      <Card title="Business location address and contact">
        <div className="grid md:grid-cols-3 gap-4">
          <Input
            label="Full Name"
            name="FullName"
            required
            value={formData.FullName}
            onChange={handleChange}
          />
          <div>
            <label className="text-sm font-medium text-gray-700">Mobile Phone *</label>
            <div className="flex">
              <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-100 rounded-l-md text-sm">
                +251
              </span>
              <input
                type="text"
                name="MobilePhone"
                className="w-full border border-gray-300 rounded-r-md px-3 py-2 focus:outline-none focus:ring focus:ring-green-500"
                placeholder="Enter phone number"
                required
                value={formData.MobilePhone}
                onChange={handleChange}
              />
            </div>
          </div>
          <Input
            label="Email Address"
            name="Email"
            required
            type="email"
            value={formData.Email}
            onChange={handleChange}
          />
        </div>
      </Card>

      <Card title="Primary contact person Information">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="flex flex-col space-y-1">
            <label id="region-label" className="text-sm font-medium text-gray-700">
              Region / State *
            </label>
            <select
              name="Region"
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-green-500"
              onChange={handleChange}
              required
              aria-labelledby="region-label"
              value={formData.Region}
            >
              <option value="">Select business region or state</option>
              <option value="Addis Ababa">Addis Ababa</option>
              <option value="Oromia">Oromia</option>
              <option value="Amhara">Amhara</option>
            </select>
          </div>

          <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-gray-700">City *</label>
            <select
              name="City"
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-green-500"
              onChange={handleChange}
              required
              aria-labelledby="region-label"
              value={formData.City}
            >
              <option value="">Select business city</option>
              <option value="Addis Ababa">Addis Ababa</option>
              <option value="Adama">Adama</option>
              <option value="Bahir Dar">Bahir Dar</option>
            </select>
          </div>

          <Input
            label="Sub-City / Woreda"
            name="SubCity"
            required
            value={formData.SubCity}
            onChange={handleChange}
          />
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <div className="h-40 rounded-lg overflow-hidden border border-gray-300">
            <MapContainer
              center={[9.03, 38.74]}
              zoom={13}
              scrollWheelZoom={true}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker
                position={[
                  parseFloat(formData.Latitude) || 9.03,
                  parseFloat(formData.Longitude) || 38.74,
                ]}
              />
              <LocationMarker />
            </MapContainer>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Latitude"
              name="Latitude"
              required
              value={formData.Latitude}
              onChange={handleChange}
            />
            <Input
              label="Longitude"
              name="Longitude"
              required
              value={formData.Longitude}
              onChange={handleChange}
            />
          </div>
        </div>
      </Card>

      <div className="flex justify-between">
        <button
          type="button"
          className="px-4 py-2 rounded-md bg-gray-100 text-gray-700 hover:bg-gray-200"
          onClick={() => navigate('/business-info')}
        >
          ← Previous
        </button>

        
    <div className="flex-1 mx-4 h-2 bg-gray-200 rounded-full overflow-hidden">
      <div className="w-full h-full bg-green-500 transition-all"></div>
    </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700"
        >
          Save
        </button>
      </div>
    </form>
    </div>
  );
};

export default AddressForm;
