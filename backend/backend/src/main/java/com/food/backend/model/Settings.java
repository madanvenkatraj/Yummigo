package com.food.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "settings")
public class Settings {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "logo_image")
    private String logoImage;

    @Column(name = "title_logo_image")
    private String titleLogoImage;
    
    @Column(name = "company_name")
    private String companyName;
    
    @Column(name = "phone_number")
    private String phoneNumber;
    
    @Column(name = "email")
    private String email;
    
    @Column(name = "address")
    private String address;
    
    @Column(name = "facebook_url")
    private String facebookUrl;
    
    @Column(name = "twitter_url")
    private String twitterUrl;
    
    @Column(name = "linkedin_url")
    private String linkedinUrl;
    
    @Column(name = "about_description")
    private String aboutDescription;
    
    @Column(name = "copyright_text")
    private String copyrightText;
    
    // Header settings
    @Column(name = "header_image")
    private String headerImage;
    
    @Column(name = "header_title")
    private String headerTitle;
    
    @Column(name = "header_description")
    private String headerDescription;
    
    // Default constructor
    public Settings() {}
    
    // Constructor with all fields
    public Settings(String logoImage, String companyName, String phoneNumber, String email, 
                   String address, String facebookUrl, String twitterUrl, String linkedinUrl, 
                   String aboutDescription, String copyrightText, String headerImage, 
                   String headerTitle, String headerDescription) {
        this.logoImage = logoImage;
        this.companyName = companyName;
        this.phoneNumber = phoneNumber;
        this.email = email;
        this.address = address;
        this.facebookUrl = facebookUrl;
        this.twitterUrl = twitterUrl;
        this.linkedinUrl = linkedinUrl;
        this.aboutDescription = aboutDescription;
        this.copyrightText = copyrightText;
        this.headerImage = headerImage;
        this.headerTitle = headerTitle;
        this.headerDescription = headerDescription;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getLogoImage() {
        return logoImage;
    }
    
    public void setLogoImage(String logoImage) {
        this.logoImage = logoImage;
    }

    public String getTitleLogoImage() {
        return titleLogoImage;
    }

    public void setTitleLogoImage(String titleLogoImage) {
        this.titleLogoImage = titleLogoImage;
    }
    
    public String getCompanyName() {
        return companyName;
    }
    
    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }
    
    public String getPhoneNumber() {
        return phoneNumber;
    }
    
    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public String getAddress() {
        return address;
    }
    
    public void setAddress(String address) {
        this.address = address;
    }
    
    public String getFacebookUrl() {
        return facebookUrl;
    }
    
    public void setFacebookUrl(String facebookUrl) {
        this.facebookUrl = facebookUrl;
    }
    
    public String getTwitterUrl() {
        return twitterUrl;
    }
    
    public void setTwitterUrl(String twitterUrl) {
        this.twitterUrl = twitterUrl;
    }
    
    public String getLinkedinUrl() {
        return linkedinUrl;
    }
    
    public void setLinkedinUrl(String linkedinUrl) {
        this.linkedinUrl = linkedinUrl;
    }
    
    public String getAboutDescription() {
        return aboutDescription;
    }
    
    public void setAboutDescription(String aboutDescription) {
        this.aboutDescription = aboutDescription;
    }
    
    public String getCopyrightText() {
        return copyrightText;
    }
    
    public void setCopyrightText(String copyrightText) {
        this.copyrightText = copyrightText;
    }
    
    // Header settings getters and setters
    public String getHeaderImage() {
        return headerImage;
    }
    
    public void setHeaderImage(String headerImage) {
        this.headerImage = headerImage;
    }
    
    public String getHeaderTitle() {
        return headerTitle;
    }
    
    public void setHeaderTitle(String headerTitle) {
        this.headerTitle = headerTitle;
    }
    
    public String getHeaderDescription() {
        return headerDescription;
    }
    
    public void setHeaderDescription(String headerDescription) {
        this.headerDescription = headerDescription;
    }
    
    @Override
    public String toString() {
        return "Settings{" +
                "id=" + id +
                ", logoImage='" + logoImage + '\'' +
                ", titleLogoImage='" + titleLogoImage + '\'' +
                ", companyName='" + companyName + '\'' +
                ", phoneNumber='" + phoneNumber + '\'' +
                ", email='" + email + '\'' +
                ", address='" + address + '\'' +
                ", facebookUrl='" + facebookUrl + '\'' +
                ", twitterUrl='" + twitterUrl + '\'' +
                ", linkedinUrl='" + linkedinUrl + '\'' +
                ", aboutDescription='" + aboutDescription + '\'' +
                ", copyrightText='" + copyrightText + '\'' +
                ", headerImage='" + headerImage + '\'' +
                ", headerTitle='" + headerTitle + '\'' +
                ", headerDescription='" + headerDescription + '\'' +
                '}';
    }
}
