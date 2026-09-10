import Map "mo:core/Map";
import ServiceTypes "types/services";
import ServicesMixin "mixins/services-api";

actor {
  let services  = Map.empty<ServiceTypes.ServiceId, ServiceTypes.Service>();
  let practices = Map.empty<ServiceTypes.ServiceId, ServiceTypes.Practice>();

  include ServicesMixin(services, practices);
};
