import React, { useState, useEffect } from "react";
import "./Settings.css";
import { assets } from "../../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";
import { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const Settings = ({ url }) => {
  const navigate = useNavigate();
  const { token, admin, refreshSettings } = useContext(StoreContext);
  const [logoImage, setLogoImage] = useState(false);
  const [currentLogo, setCurrentLogo] = useState("");
  const [titleLogoImage, setTitleLogoImage] = useState(false);
  const [currentTitleLogo, setCurrentTitleLogo] = useState("");
  const [headerImage, setHeaderImage] = useState(false);
  const [currentHeaderImage, setCurrentHeaderImage] = useState("");
  const [currentHeaderMeta, setCurrentHeaderMeta] = useState({ sizeKB: null, width: null, height: null });
  const [newHeaderMeta, setNewHeaderMeta] = useState({ sizeKB: null, width: null, height: null });
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Display header image dimensions in px, cm, and mm (assuming 96 PPI)
  const PPI = 96;
  const toCm = (px) => (px / PPI) * 2.54;
  const toMm = (px) => (px / PPI) * 25.4;
  const round1 = (n) => Math.round(n * 10) / 10;
  const formatDimensions = (widthPx, heightPx) => {
    if (!widthPx || !heightPx) return '—';
    const cmW = round1(toCm(widthPx));
    const cmH = round1(toCm(heightPx));
    const mmW = Math.round(toMm(widthPx));
    const mmH = Math.round(toMm(heightPx));
    return `${widthPx}×${heightPx} px (${cmW}×${cmH} cm, ${mmW}×${mmH} mm)`;
  };
  const [data, setData] = useState({
    companyName: "",
    phoneNumber: "",
    email: "",
    address: "",
    facebookUrl: "",
    twitterUrl: "",
    linkedinUrl: "",
    aboutDescription: "",
    copyrightText: "",
    headerTitle: "",
    headerDescription: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const fetchSettings = async () => {
    try {
      const response = await axios.get(`${url}/api/settings`);
      if (response.data.success) {
        const settings = response.data.data;
        setData({
          companyName: settings.companyName || "",
          phoneNumber: settings.phoneNumber || "",
          email: settings.email || "",
          address: settings.address || "",
          facebookUrl: settings.facebookUrl || "",
          twitterUrl: settings.twitterUrl || "",
          linkedinUrl: settings.linkedinUrl || "",
          aboutDescription: settings.aboutDescription || "",
          copyrightText: settings.copyrightText || "",
          headerTitle: settings.headerTitle || "",
          headerDescription: settings.headerDescription || "",
        });
        setCurrentLogo(settings.logoImage || "");
        setCurrentTitleLogo(settings.titleLogoImage || "");
        setCurrentHeaderImage(settings.headerImage || "");
        // Load current header image metadata (size and dimensions) if present
        if (settings.headerImage) {
          try {
            const img = new Image();
            img.onload = () => {
              setCurrentHeaderMeta((prev) => ({ ...prev, width: img.naturalWidth, height: img.naturalHeight }));
            };
            img.src = `${url}/images/${settings.headerImage}`;
          } catch (_) { /* ignore */ }
          try {
            const resp = await axios.get(`${url}/images/${settings.headerImage}`, { responseType: 'arraybuffer' });
            const bytes = resp.data?.byteLength ?? 0;
            setCurrentHeaderMeta((prev) => ({ ...prev, sizeKB: (bytes / 1024).toFixed(1) }));
          } catch (_) { /* ignore */ }
        } else {
          setCurrentHeaderMeta({ sizeKB: null, width: null, height: null });
        }
      } else {
        toast.error("Failed to load settings");
      }
    } catch (error) {
      console.error("Error fetching settings:", error);
      toast.error("Failed to load settings");
    } finally {
      setInitialLoading(false);
    }
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    
    if (!token) {
      toast.error("Please login first");
      return;
    }

    // Validate required fields
    if (!data.companyName || !data.companyName.trim()) {
      toast.error("Company name is required");
      return;
    }

    if (!data.phoneNumber || !data.phoneNumber.trim()) {
      toast.error("Phone number is required");
      return;
    }

    if (!data.email || !data.email.trim()) {
      toast.error("Email is required");
      return;
    }

    setLoading(true);
    
    try {
      let logoFilename = currentLogo; // Keep current logo if no new logo uploaded
      
      // Upload new logo if selected
      if (logoImage) {
        const formData = new FormData();
        formData.append('image', logoImage);
        
        try {
          const uploadResponse = await axios.post(`${url}/api/settings/upload-logo`, formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (uploadResponse.data.success) {
            logoFilename = uploadResponse.data.filename;
            toast.success("Logo uploaded successfully!");
            // Refresh global settings so Navbar updates immediately
            await refreshSettings();
          } else {
            toast.error("Failed to upload logo: " + uploadResponse.data.message);
            setLoading(false);
            return;
          }
        } catch (error) {
          toast.error("Failed to upload logo: " + (error.response?.data?.message || error.message));
          setLoading(false);
          return;
        }
      }

      // Upload new header image if selected
      let headerImageFilename = currentHeaderImage;
      if (headerImage) {
        const formData = new FormData();
        formData.append('image', headerImage);
        
        try {
          const uploadResponse = await axios.post(`${url}/api/settings/upload-header-image`, formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (uploadResponse.data.success) {
            headerImageFilename = uploadResponse.data.filename;
            toast.success("Header image uploaded successfully!");
          } else {
            toast.error("Failed to upload header image: " + uploadResponse.data.message);
            setLoading(false);
            return;
          }
        } catch (error) {
          toast.error("Failed to upload header image: " + (error.response?.data?.message || error.message));
          setLoading(false);
          return;
        }
      }

      // Update settings with the uploaded logo filename
      const settingsData = {
        logoImage: logoFilename,
        headerImage: headerImageFilename,
        companyName: data.companyName.trim(),
        phoneNumber: data.phoneNumber.trim(),
        email: data.email.trim(),
        address: data.address.trim(),
        facebookUrl: data.facebookUrl.trim(),
        twitterUrl: data.twitterUrl.trim(),
        linkedinUrl: data.linkedinUrl.trim(),
        aboutDescription: data.aboutDescription.trim(),
        copyrightText: data.copyrightText.trim(),
        headerTitle: data.headerTitle.trim(),
        headerDescription: data.headerDescription.trim(),
      };

      const response = await axios.put(`${url}/api/settings`, settingsData, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.data.success) {
        toast.success("Settings updated successfully!");
        await fetchSettings(); // Refresh the data
      } else {
        toast.error(response.data.message || "Failed to update settings");
      }
    } catch (error) {
      console.error("Error updating settings:", error);
      toast.error(error.response?.data?.message || "Failed to update settings. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetToDefault = async () => {
    if (!window.confirm("Are you sure you want to reset all settings to default? This action cannot be undone.")) {
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${url}/api/settings/reset`, {}, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.data.success) {
        toast.success("Settings reset to default successfully!");
        await fetchSettings(); // Refresh the data
      } else {
        toast.error(response.data.message || "Failed to reset settings");
      }
    } catch (error) {
      console.error("Error resetting settings:", error);
      toast.error(error.response?.data?.message || "Failed to reset settings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!admin && !token) {
      toast.error("Please Login First");
      navigate("/");
      return;
    }
    
    fetchSettings();
  }, [admin, token, navigate, url]);

  if (initialLoading) {
    return (
      <div className="settings">
        <div className="loading">Loading settings...</div>
      </div>
    );
  }

  return (
    <div className="settings">
      <div className="settings-header">
        <h2>Website Settings</h2>
        <p>Manage your website's logo and contact information</p>
      </div>

      <form onSubmit={onSubmitHandler} className="settings-form">
        <div className="form-section">
          <h3>Logo Management</h3>
          <div className="logo-upload">
            <p>Website Logo</p>
            <label htmlFor="logo">
              <img
                src={
                  logoImage 
                    ? URL.createObjectURL(logoImage) 
                    : currentLogo 
                      ? `${url}/images/${currentLogo}` 
                      : assets.upload_area
                }
                alt="Logo"
                style={{ 
                  maxWidth: '200px', 
                  maxHeight: '100px', 
                  objectFit: 'contain',
                  border: logoImage ? '2px solid #4CAF50' : 'none'
                }}
                onError={(e) => {
                  e.target.src = assets.upload_area;
                }}
              />
            </label>
            <input
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  // Validate file type
                  if (!file.type.startsWith('image/')) {
                    toast.error("Please select an image file");
                    return;
                  }
                  // Validate file size (max 5MB)
                  if (file.size > 5 * 1024 * 1024) {
                    toast.error("Image size should be less than 5MB");
                    return;
                  }
                  setLogoImage(file);
                  toast.success("New logo selected successfully!");
                }
              }}
              type="file"
              id="logo"
              hidden
              accept="image/*"
              disabled={loading}
            />
            {logoImage && (
              <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                New logo: {logoImage.name} ({(logoImage.size / 1024).toFixed(1)} KB)
              </p>
            )}
            {currentLogo && !logoImage && (
              <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                Current logo: {currentLogo}
              </p>
            )}
          </div>

          <div className="logo-upload" style={{ marginTop: '20px' }}>
            <p>Title Logo</p>
            <label htmlFor="titleLogo">
              <img
                src={
                  titleLogoImage
                    ? URL.createObjectURL(titleLogoImage)
                    : currentTitleLogo
                      ? `${url}/images/${currentTitleLogo}`
                      : assets.upload_area
                }
                alt="Title Logo"
                style={{
                  maxWidth: '120px',
                  maxHeight: '120px',
                  objectFit: 'contain',
                  border: titleLogoImage ? '2px solid #4CAF50' : 'none'
                }}
                onError={(e) => {
                  e.target.src = assets.upload_area;
                }}
              />
            </label>
            <input
              onChange={async (e) => {
                const file = e.target.files[0];
                if (file) {
                  if (!file.type.startsWith('image/')) {
                    toast.error("Please select an image file");
                    return;
                  }
                  if (file.size > 2 * 1024 * 1024) {
                    toast.error("Image size should be less than 2MB");
                    return;
                  }
                  setTitleLogoImage(file);
                  // Upload immediately so both apps can reflect
                  try {
                    const formData = new FormData();
                    formData.append('image', file);
                    const uploadResp = await axios.post(`${url}/api/settings/upload-title-logo`, formData, {
                      headers: {
                        'Content-Type': 'multipart/form-data',
                        'Authorization': `Bearer ${token}`
                      }
                    });
                    if (uploadResp.data?.success) {
                      toast.success('Title logo uploaded');
                      setCurrentTitleLogo(uploadResp.data.filename);
                    } else {
                      toast.error(uploadResp.data?.message || 'Failed to upload title logo');
                    }
                  } catch (err) {
                    toast.error(err?.response?.data?.message || 'Failed to upload title logo');
                  }
                }
              }}
              type="file"
              id="titleLogo"
              hidden
              accept="image/*"
              disabled={loading}
            />
            {titleLogoImage && (
              <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                New title logo: {titleLogoImage.name} ({(titleLogoImage.size / 1024).toFixed(1)} KB)
              </p>
            )}
            {currentTitleLogo && !titleLogoImage && (
              <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                Current title logo: {currentTitleLogo}
              </p>
            )}
          </div>

          <div className="logo-upload" style={{ marginTop: '20px' }}>
            <p>Header Background Image</p>
            <label htmlFor="headerImage">
              <img
                src={
                  headerImage 
                    ? URL.createObjectURL(headerImage) 
                    : currentHeaderImage 
                      ? `${url}/images/${currentHeaderImage}` 
                      : assets.upload_area
                }
                alt="Header Image"
                style={{ 
                  maxWidth: '300px', 
                  maxHeight: '150px', 
                  objectFit: 'cover',
                  border: headerImage ? '2px solid #4CAF50' : 'none'
                }}
                onError={(e) => {
                  e.target.src = assets.upload_area;
                }}
              />
            </label>
            <input
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  // Validate file type
                  if (!file.type.startsWith('image/')) {
                    toast.error("Please select an image file");
                    return;
                  }
                  // Validate file size (max 5MB)
                  if (file.size > 5 * 1024 * 1024) {
                    toast.error("Image size should be less than 5MB");
                    return;
                  }
                  setHeaderImage(file);
                  // Update new image meta (size and dimensions)
                  setNewHeaderMeta((prev) => ({ ...prev, sizeKB: (file.size / 1024).toFixed(1) }));
                  const reader = new FileReader();
                  reader.onload = () => {
                    const img = new Image();
                    img.onload = () => {
                      setNewHeaderMeta((prev) => ({ ...prev, width: img.naturalWidth, height: img.naturalHeight }));
                    };
                    img.src = reader.result;
                  };
                  reader.readAsDataURL(file);
                  toast.success("New header image selected successfully!");
                }
              }}
              type="file"
              id="headerImage"
              hidden
              accept="image/*"
              disabled={loading}
            />
            {headerImage && (
              <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                New header image: {headerImage.name} ({(headerImage.size / 1024).toFixed(1)} KB)
              </p>
            )}
            {currentHeaderImage && !headerImage && (
              <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                Current header image: {currentHeaderImage}
              </p>
            )}
            {/* Image metadata display */}
            <div style={{ fontSize: '12px', color: '#555', marginTop: '6px' }}>
              {headerImage ? (
                <span>
                  Size: {newHeaderMeta.sizeKB ? `${newHeaderMeta.sizeKB} KB` : '—'}
                  {` · `}
                  Dimensions: {formatDimensions(newHeaderMeta.width, newHeaderMeta.height)}
                </span>
              ) : currentHeaderImage ? (
                <span>
                  Size: {currentHeaderMeta.sizeKB ? `${currentHeaderMeta.sizeKB} KB` : '—'}
                  {` · `}
                  Dimensions: {formatDimensions(currentHeaderMeta.width, currentHeaderMeta.height)}
                </span>
              ) : null}
              <div style={{ marginTop: 4, color: '#777' }}>
                Note: cm/mm values are approximate (assuming 96 PPI).
              </div>
            </div>
          </div>

          <div className="form-row" style={{ marginTop: '20px' }}>
            <div className="form-group">
              <label>Header Title</label>
              <input
                onChange={onChangeHandler}
                value={data.headerTitle}
                type="text"
                name="headerTitle"
                placeholder="Enter header title"
                disabled={loading}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Header Description</label>
            <textarea
              onChange={onChangeHandler}
              value={data.headerDescription}
              name="headerDescription"
              rows="3"
              placeholder="Enter header description"
              disabled={loading}
            ></textarea>
          </div>
        </div>

        <div className="form-section">
          <h3>Company Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Company Name *</label>
              <input
                onChange={onChangeHandler}
                value={data.companyName}
                type="text"
                name="companyName"
                placeholder="Enter company name"
                required
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                onChange={onChangeHandler}
                value={data.phoneNumber}
                type="text"
                name="phoneNumber"
                placeholder="Enter phone number"
                required
                disabled={loading}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Email Address *</label>
              <input
                onChange={onChangeHandler}
                value={data.email}
                type="email"
                name="email"
                placeholder="Enter email address"
                required
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input
                onChange={onChangeHandler}
                value={data.address}
                type="text"
                name="address"
                placeholder="Enter company address"
                disabled={loading}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Social Media Links</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Facebook URL</label>
              <input
                onChange={onChangeHandler}
                value={data.facebookUrl}
                type="url"
                name="facebookUrl"
                placeholder="https://facebook.com/yourpage"
                disabled={loading}
              />
            </div>
            <div className="form-group">
              <label>Twitter URL</label>
              <input
                onChange={onChangeHandler}
                value={data.twitterUrl}
                type="url"
                name="twitterUrl"
                placeholder="https://twitter.com/yourpage"
                disabled={loading}
              />
            </div>
          </div>
          <div className="form-group">
            <label>LinkedIn URL</label>
            <input
              onChange={onChangeHandler}
              value={data.linkedinUrl}
              type="url"
              name="linkedinUrl"
              placeholder="https://linkedin.com/company/yourcompany"
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Content</h3>
          <div className="form-group">
            <label>About Description</label>
            <textarea
              onChange={onChangeHandler}
              value={data.aboutDescription}
              name="aboutDescription"
              rows="4"
              placeholder="Enter company description"
              disabled={loading}
            ></textarea>
          </div>
          <div className="form-group">
            <label>Copyright Text</label>
            <input
              onChange={onChangeHandler}
              value={data.copyrightText}
              type="text"
              name="copyrightText"
              placeholder="Enter copyright text"
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            className="reset-btn" 
            onClick={resetToDefault}
            disabled={loading}
          >
            Reset to Default
          </button>
          <button type="submit" className="save-btn" disabled={loading}>
            {loading ? "SAVING..." : "SAVE SETTINGS"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
