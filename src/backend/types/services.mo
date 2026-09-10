import Debug "mo:core/Debug";
import CommonTypes "common";

module {
  public type ServiceId = CommonTypes.ServiceId;

  // Represents a named service offering listed in the platform
  public type Service = {
    id : ServiceId;
    name : Text;
    tagline : Text;
    description : Text;
    category : ServiceCategory;
    keyCapabilities : [CommonTypes.ContentItem];
    metrics : [CommonTypes.Metric];
    createdAt : CommonTypes.Timestamp;
  };

  // Top-level category groupings for services
  public type ServiceCategory = {
    #primary;
    #strategic;
    #technology;
    #practice;   // Used for named practice areas like AI Chip Deployment
  };

  // A practice area is a specialised, branded service line
  public type Practice = {
    id : ServiceId;
    name : Text;
    tagline : Text;
    overview : Text;
    capabilities : [CommonTypes.ContentItem];
    useCases : [CommonTypes.ContentItem];
    benefits : [CommonTypes.Metric];
    technologies : [Text];
    createdAt : CommonTypes.Timestamp;
  };
};
