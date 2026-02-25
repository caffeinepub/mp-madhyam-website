import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";



actor {
  include MixinStorage();

  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile type (needed for authorization component)
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (not Principal.equal(caller, user) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Site Settings
  public type SiteSettings = {
    logoUrl : Text;
    siteTextBar : Text;
    cmName : Text;
    cmQuote : Text;
    employmentLinkUrl : Text;
    clientLoggingUrl : Text;
  };

  var siteSettings : SiteSettings = {
    logoUrl = "";
    siteTextBar = "मध्यप्रदेश शासन का मल्टी मीडिया संचार उपक्रम, जनसंपर्क, विज्ञापन, मुद्रण, फ़िल्म निर्माण, फ़ोटोग्राफ़ी और इवेंट मैनेजमेंट में विशेषज्ञता, शासकीय विज्ञापन सेवाओं के लिए संपर्क करें";
    cmName = "श्री मो. शाह";
    cmQuote = "विकास की नई गाथा लिखेगा मध्यप्रदेश";
    employmentLinkUrl = "";
    clientLoggingUrl = "";
  };

  public query func getSiteSettings() : async SiteSettings {
    siteSettings;
  };

  public shared ({ caller }) func updateSiteSettings(settings : SiteSettings) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update site settings");
    };
    siteSettings := settings;
  };

  // Services Management
  public type Service = {
    id : Text;
    title : Text;
    shortDescription : Text;
    detailedContent : Text;
    displayOrder : Nat;
    iconUrl : ?Text;
  };

  let services = Map.empty<Text, Service>();
  var serviceIdCounter : Nat = 0;

  public query func getServices() : async [Service] {
    let servicesArray = services.values().toArray();
    servicesArray.sort(
      func(a, b) {
        Nat.compare(a.displayOrder, b.displayOrder);
      }
    );
  };

  public query func getService(id : Text) : async ?Service {
    services.get(id);
  };

  public shared ({ caller }) func createService(
    title : Text,
    shortDescription : Text,
    detailedContent : Text,
    displayOrder : Nat,
    iconUrl : ?Text,
  ) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create services");
    };
    let id = serviceIdCounter.toText();
    serviceIdCounter += 1;
    let service : Service = {
      id;
      title;
      shortDescription;
      detailedContent;
      displayOrder;
      iconUrl;
    };
    services.add(id, service);
    id;
  };

  public shared ({ caller }) func updateService(
    id : Text,
    title : Text,
    shortDescription : Text,
    detailedContent : Text,
    displayOrder : Nat,
    iconUrl : ?Text,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update services");
    };
    let service : Service = {
      id;
      title;
      shortDescription;
      detailedContent;
      displayOrder;
      iconUrl;
    };
    services.add(id, service);
  };

  public shared ({ caller }) func deleteService(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete services");
    };
    services.remove(id);
  };

  // Officers Management
  public type Officer = {
    id : Text;
    name : Text;
    designation : Text;
    displayOrder : Nat;
    photoUrl : ?Text;
  };

  let officers = Map.empty<Text, Officer>();
  var officerIdCounter : Nat = 0;

  public query func getOfficers() : async [Officer] {
    let officersArray = officers.values().toArray();
    officersArray.sort(
      func(a, b) {
        Nat.compare(a.displayOrder, b.displayOrder);
      }
    );
  };

  public query func getOfficer(id : Text) : async ?Officer {
    officers.get(id);
  };

  public shared ({ caller }) func createOfficer(
    name : Text,
    designation : Text,
    displayOrder : Nat,
    photoUrl : ?Text,
  ) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create officers");
    };
    let id = officerIdCounter.toText();
    officerIdCounter += 1;
    let officer : Officer = {
      id;
      name;
      designation;
      displayOrder;
      photoUrl;
    };
    officers.add(id, officer);
    id;
  };

  public shared ({ caller }) func updateOfficer(
    id : Text,
    name : Text,
    designation : Text,
    displayOrder : Nat,
    photoUrl : ?Text,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update officers");
    };
    let officer : Officer = {
      id;
      name;
      designation;
      displayOrder;
      photoUrl;
    };
    officers.add(id, officer);
  };

  public shared ({ caller }) func deleteOfficer(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete officers");
    };
    officers.remove(id);
  };

  // PDF Documents Management
  public type PdfCategory = {
    #gradation;
    #tender;
    #employeeAssets;
  };

  public type PdfDocument = {
    id : Text;
    title : Text;
    category : PdfCategory;
    publishDate : Text;
    isPublished : Bool;
    pdfUrl : Text;
  };

  let pdfDocuments = Map.empty<Text, PdfDocument>();
  var pdfIdCounter : Nat = 0;

  public query func getPublishedPdfs(category : PdfCategory) : async [PdfDocument] {
    pdfDocuments.values().toArray().filter(
      func(pdf) {
        pdf.category == category and pdf.isPublished
      }
    );
  };

  public shared ({ caller }) func uploadPdfDocument(
    title : Text,
    category : PdfCategory,
    publishDate : Text,
    isPublished : Bool,
    pdfUrl : Text,
  ) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can upload PDFs");
    };
    let id = pdfIdCounter.toText();
    pdfIdCounter += 1;
    let pdf : PdfDocument = {
      id;
      title;
      category;
      publishDate;
      isPublished;
      pdfUrl;
    };
    pdfDocuments.add(id, pdf);
    id;
  };

  public shared ({ caller }) func updatePdfDocument(
    id : Text,
    title : Text,
    category : PdfCategory,
    publishDate : Text,
    isPublished : Bool,
    pdfUrl : Text,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update PDFs");
    };
    let pdf : PdfDocument = {
      id;
      title;
      category;
      publishDate;
      isPublished;
      pdfUrl;
    };
    pdfDocuments.add(id, pdf);
  };

  public shared ({ caller }) func deletePdfDocument(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete PDFs");
    };
    pdfDocuments.remove(id);
  };

  // About Us Sections
  public type AboutSection = {
    id : Text;
    title : Text;
    content : Text;
    displayOrder : Nat;
  };

  let aboutSections = Map.empty<Text, AboutSection>();
  var aboutSectionIdCounter : Nat = 0;

  public query func getAboutSections() : async [AboutSection] {
    let aboutArray = aboutSections.values().toArray();
    aboutArray.sort(
      func(a, b) {
        Nat.compare(a.displayOrder, b.displayOrder);
      }
    );
  };

  public shared ({ caller }) func createAboutSection(
    title : Text,
    content : Text,
    displayOrder : Nat,
  ) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create about sections");
    };
    let id = aboutSectionIdCounter.toText();
    aboutSectionIdCounter += 1;
    let section : AboutSection = {
      id;
      title;
      content;
      displayOrder;
    };
    aboutSections.add(id, section);
    id;
  };

  public shared ({ caller }) func updateAboutSection(
    id : Text,
    title : Text,
    content : Text,
    displayOrder : Nat,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update about sections");
    };
    let section : AboutSection = {
      id;
      title;
      content;
      displayOrder;
    };
    aboutSections.add(id, section);
  };

  public shared ({ caller }) func deleteAboutSection(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete about sections");
    };
    aboutSections.remove(id);
  };

  // Contact Information
  public type ContactInfo = {
    address : Text;
    phone : Text;
    email : Text;
  };

  var contactInfo : ContactInfo = {
    address = "मध्यप्रदेश शासन, भोपाल";
    phone = "+91-755-XXXXXXX";
    email = "contact@mpmadhyam.gov.in";
  };

  public query func getContactInfo() : async ContactInfo {
    contactInfo;
  };

  public shared ({ caller }) func updateContactInfo(info : ContactInfo) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update contact information");
    };
    contactInfo := info;
  };
};
