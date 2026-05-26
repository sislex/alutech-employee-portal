import { TitleSlide } from "./TitleSlide";
import { VisionSlide } from "./VisionSlide";
import { DeploymentModesSlide } from "./DeploymentModesSlide";
import { ModulesSlide } from "./ModulesSlide";
import { ProfileSlide } from "./ProfileSlide";
import { TimeManagementSlide } from "./TimeManagementSlide";
import { OrganizationSlide } from "./OrganizationSlide";
import { AIInnovationSlide } from "./AIInnovationSlide";
import { OmnichannelSlide } from "./OmnichannelSlide";
import { TechStackSlide } from "./TechStackSlide";
import { SecuritySlide } from "./SecuritySlide";
import { AISecuritySlide } from "./AISecuritySlide";
import { UseCasesSlide } from "./UseCasesSlide";
import { RoadmapSlide } from "./RoadmapSlide";
import { CompetitiveSlide } from "./CompetitiveSlide";
import { FutureReadySlide } from "./FutureReadySlide";

export const slides = [
  { id: "title", component: TitleSlide },
  { id: "vision", component: VisionSlide },
  { id: "use-cases", component: UseCasesSlide },
  // { id: "deployment", component: DeploymentModesSlide },
  { id: "modules", component: ModulesSlide },
  { id: "profile", component: ProfileSlide },
  { id: "time", component: TimeManagementSlide },
  { id: "org", component: OrganizationSlide },
  { id: "ai", component: AIInnovationSlide },
  { id: "ai-security", component: AISecuritySlide },
  { id: "security", component: SecuritySlide },
  { id: "omnichannel", component: OmnichannelSlide },
  { id: "roadmap", component: RoadmapSlide },
  { id: "competitive", component: CompetitiveSlide },
  { id: "tech", component: TechStackSlide },
  { id: "future", component: FutureReadySlide },
];
