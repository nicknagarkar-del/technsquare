import Map "mo:core/Map";
import ServiceTypes "../types/services";
import ServicesLib "../lib/services";

mixin (
  services  : Map.Map<ServiceTypes.ServiceId, ServiceTypes.Service>,
  practices : Map.Map<ServiceTypes.ServiceId, ServiceTypes.Practice>,
) {
  /// Returns metadata for a single service by its slug/id.
  public query func getService(id : ServiceTypes.ServiceId) : async ?ServiceTypes.Service {
    ServicesLib.getService(services, id);
  };

  /// Returns all services, optionally filtered by category.
  public query func listServices(
    category : ?ServiceTypes.ServiceCategory,
  ) : async [ServiceTypes.Service] {
    ServicesLib.listServices(services, category);
  };

  /// Returns metadata for a single practice area by its slug/id.
  /// AI Chip Deployment Practice will be served via this endpoint.
  public query func getPractice(id : ServiceTypes.ServiceId) : async ?ServiceTypes.Practice {
    ServicesLib.getPractice(practices, id);
  };

  /// Returns all practice areas.
  public query func listPractices() : async [ServiceTypes.Practice] {
    ServicesLib.listPractices(practices);
  };
};
