import Debug "mo:core/Debug";
import Map "mo:core/Map";
import List "mo:core/List";
import ServiceTypes "../types/services";
import CommonTypes "../types/common";

module {
  // ---------- Service helpers ----------

  public func getService(
    services : Map.Map<ServiceTypes.ServiceId, ServiceTypes.Service>,
    id : ServiceTypes.ServiceId,
  ) : ?ServiceTypes.Service {
    services.get(id);
  };

  public func listServices(
    services : Map.Map<ServiceTypes.ServiceId, ServiceTypes.Service>,
    category : ?ServiceTypes.ServiceCategory,
  ) : [ServiceTypes.Service] {
    let all = List.fromIter<ServiceTypes.Service>(services.values());
    switch (category) {
      case null {
        all.toArray<ServiceTypes.Service>();
      };
      case (?cat) {
        let filtered = all.filter(func(s : ServiceTypes.Service) : Bool {
          s.category == cat
        });
        filtered.toArray<ServiceTypes.Service>();
      };
    };
  };

  // ---------- Practice helpers ----------

  public func getPractice(
    practices : Map.Map<ServiceTypes.ServiceId, ServiceTypes.Practice>,
    id : ServiceTypes.ServiceId,
  ) : ?ServiceTypes.Practice {
    switch (practices.get(id)) {
      case (?p) { ?p };
      case null {
        // Seed the AI Chip Deployment practice on first read if not yet stored
        if (id == "ai-chip-deployment") {
          let practice : ServiceTypes.Practice = {
            id = "ai-chip-deployment";
            name = "AI Chip Deployment Practice";
            tagline = "End-to-end silicon-to-system deployment for AI accelerators";
            overview = "Technsquare's AI Chip Deployment Practice provides specialist engineering talent and consulting for the full AI chip lifecycle — from silicon bring-up and firmware development through integration, validation, and production deployment of AI accelerators, NPUs, and inference hardware.";
            capabilities = [
              { title = "Silicon Bring-Up"; body = "Board bring-up, power sequencing, and early silicon validation for AI ASICs and SoCs."; icon = ?"cpu" },
              { title = "Firmware & BSP Development"; body = "Bare-metal firmware, board support packages, and RTOS integration for AI inference hardware."; icon = ?"code" },
              { title = "AI Runtime Integration"; body = "Integration of TensorFlow Lite, ONNX Runtime, TVM, and vendor SDKs onto custom AI silicon."; icon = ?"layers" },
              { title = "Performance Benchmarking"; body = "TOPS/W measurement, latency profiling, and thermal characterisation of AI accelerator deployments."; icon = ?"bar-chart" },
              { title = "Production Deployment"; body = "Scale-out deployment of AI inference clusters — rack integration, networking, and OTA update pipelines."; icon = ?"server" },
              { title = "Compliance & Certification"; body = "FCC, CE, RoHS, and ISO 26262 compliance support for AI-enabled products."; icon = ?"shield" }
            ];
            useCases = [
              { title = "Edge AI Deployment"; body = "Deploy AI models on custom NPU hardware for smart cameras, robotics, and industrial IoT."; icon = ?"eye" },
              { title = "Data Centre Inference"; body = "Bring up and validate AI accelerator cards for cloud and enterprise inference workloads."; icon = ?"database" },
              { title = "Automotive AI"; body = "ADAS and autonomous driving AI chip integration aligned to AUTOSAR and ISO 26262."; icon = ?"car" },
              { title = "Healthcare AI Devices"; body = "FDA-aware deployment of AI chips in medical imaging and diagnostic devices."; icon = ?"activity" }
            ];
            benefits = [
              { title = "Faster Time-to-Silicon"; value = "30"; unit = ?"% faster bring-up" },
              { title = "Deployment Coverage"; value = "50"; unit = ?"+ AI chip programs" },
              { title = "Engineer Availability"; value = "48"; unit = ?"hr onboarding" },
              { title = "Cost Reduction"; value = "40"; unit = ?"% vs. onshore" }
            ];
            technologies = [
              "Verilog / VHDL", "SystemVerilog", "ONNX Runtime", "TensorFlow Lite",
              "TVM", "RTOS (FreeRTOS / Zephyr)", "AUTOSAR", "CUDA", "OpenCL",
              "PCIe / CXL", "MIPI", "AXI", "Python", "C / C++"
            ];
            createdAt = 0;
          };
          practices.add(id, practice);
          ?practice;
        } else {
          null;
        };
      };
    };
  };

  public func listPractices(
    practices : Map.Map<ServiceTypes.ServiceId, ServiceTypes.Practice>,
  ) : [ServiceTypes.Practice] {
    let all = List.fromIter<ServiceTypes.Practice>(practices.values());
    all.toArray<ServiceTypes.Practice>();
  };
};
