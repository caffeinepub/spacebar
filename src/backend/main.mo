import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";



actor {
  // Authorization setup
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  type Inquiry = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Int;
  };

  type PortfolioProject = {
    id : Nat;
    imagePath : Text;
    title : Text;
  };

  module PortfolioProject {
    public func compare(a : PortfolioProject, b : PortfolioProject) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  // State
  let inquiries = List.empty<Inquiry>();
  let portfolioProjects = Map.empty<Nat, PortfolioProject>();

  // Initialization helper for portfolio projects (add at first upgrade)
  public shared ({ caller }) func addDefaultPortfolioProjects() : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can add default projects");
    };
    let existing = portfolioProjects.size();
    if (existing >= 14) {
      Runtime.trap("Portfolio already initialized with at least 14 projects. ");
    };

    let imagePrefix = "images/portfolio/";
    let titles = [
      "Coffee & Side Tables",
      "Sofas",
      "Doors",
      "Beds",
      "Custom Closets",
      "Living Room Storage",
      "entertainment furniture",
      "Kitchen Furniture",
      "Dining Tables",
      "Nightstands",
      "Chairs",
      "Bedroom Storage",
      "Bookcases",
      "Bathroom Furniture",
      "Exterior Furniture",
    ];

    for (i in Nat.range(0, titles.size())) {
      let project : PortfolioProject = {
        id = i;
        imagePath = imagePrefix # titles[i] # ".webp";
        title = titles[i];
      };
      portfolioProjects.add(i, project);
    };
  };

  // Public Functions

  // 1. Submit Inquiry
  public shared ({ caller }) func submitInquiry(name : Text, email : Text, message : Text) : async () {
    let inquiry : Inquiry = {
      name;
      email;
      message;
      timestamp = Time.now();
    };
    inquiries.add(inquiry);
  };

  // 2. Get All Inquiries (Admin only)
  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can view inquiries");
    };
    inquiries.toArray();
  };

  // 3. Get All Portfolio Projects
  public query ({ caller }) func getAllPortfolioProjects() : async [PortfolioProject] {
    portfolioProjects.values().toArray().sort();
  };

  // 4. Update Project Title (Admin only)
  public shared ({ caller }) func updateProjectTitle(projectId : Nat, newTitle : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can update project titles");
    };

    switch (portfolioProjects.get(projectId)) {
      case (null) { Runtime.trap("Project not found") };
      case (?project) {
        let updatedProject : PortfolioProject = {
          project with title = newTitle;
        };
        portfolioProjects.add(projectId, updatedProject);
      };
    };
  };

  // 5. Reorder Projects (Admin only)
  public shared ({ caller }) func reorderProjects(newOrder : [Nat]) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admin can reorder projects");
    };

    let newProjects = Map.empty<Nat, PortfolioProject>();

    for ((newId, oldId) in Nat.range(0, newOrder.size()).zip(newOrder.values())) {
      switch (portfolioProjects.get(oldId)) {
        case (null) { Runtime.trap("Project not found") };
        case (?project) {
          let updatedProject : PortfolioProject = {
            project with id = newId;
          };
          newProjects.add(newId, updatedProject);
        };
      };
    };

    // Replace old map with reordered projects
    portfolioProjects.clear();
    for ((id, project) in newProjects.entries()) {
      portfolioProjects.add(id, project);
    };
  };

  // Helper: Compare new project order with existing
  func compareProjectOrder(newOrder : [Nat], orderedProjects : [PortfolioProject]) : Bool {
    let size = Nat.min(newOrder.size(), orderedProjects.size());
    for (i in Nat.range(0, size)) {
      if (orderedProjects[i].id != newOrder[i]) {
        return false;
      };
    };
    true;
  };
};

