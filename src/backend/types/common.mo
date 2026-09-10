import Debug "mo:core/Debug";

module {
  // Shared identifier types
  public type ServiceId = Text;
  public type Timestamp = Int;

  // Generic key-value metadata for service pages
  public type MetadataEntry = {
    key : Text;
    value : Text;
  };

  // A content item with a title, body text, and optional icon name
  public type ContentItem = {
    title : Text;
    body : Text;
    icon : ?Text;
  };

  // A stat / metric displayed on a service page
  public type Metric = {
    title : Text;
    value : Text;
    unit : ?Text;
  };
};
