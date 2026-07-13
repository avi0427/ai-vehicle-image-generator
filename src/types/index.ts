/**
 * ============================================================
 * Shared Application Types
 * ============================================================
 * This file must remain independent from the service layer.
 * Never import from "@/lib/*" here.
 * ============================================================
 */

/* -------------------------------------------------------------------------- */
/*                                   COMMON                                   */
/* -------------------------------------------------------------------------- */

export type VehicleString = string;

/* -------------------------------------------------------------------------- */
/*                                AD CONTENT                                  */
/* -------------------------------------------------------------------------- */

export interface AdContent {
  slogan: string;
  story: string;
  caption: string;
}

/* -------------------------------------------------------------------------- */
/*                            GENERATION RESULT                               */
/* -------------------------------------------------------------------------- */

export interface GenerationResult {
  imageUrl: string;
  ad: AdContent;
}

/* -------------------------------------------------------------------------- */
/*                             VEHICLE CONFIG                                 */
/* -------------------------------------------------------------------------- */

export interface VehicleConfig {
  brand: VehicleString;
  model: VehicleString;
  vehicleType: VehicleString;

  bodyColor: VehicleString;
  bodyColorFinish: VehicleString;

  wheelDesign: VehicleString;
  wheelColor: VehicleString;
  brakeCaliperColor: VehicleString;

  bodyKit: VehicleString;
  spoiler: VehicleString;
  frontSplitter: VehicleString;
  rearDiffuser: VehicleString;
  roofStyle: VehicleString;
  carbonParts: VehicleString;
  windowTint: VehicleString;

  headlights: VehicleString;
  drlStyle: VehicleString;

  rideHeight: VehicleString;
  suspension: VehicleString;
  exhaustType: VehicleString;

  engineType: VehicleString;
  powerOutput: VehicleString;

  interiorColor: VehicleString;
  interiorMaterial: VehicleString;
  seats: VehicleString;
  steeringWheel: VehicleString;
  ambientLighting: VehicleString;

  environment: VehicleString;
  location: VehicleString;
  weather: VehicleString;
  timeOfDay: VehicleString;

  cameraAngle: VehicleString;
  lens: VehicleString;
  renderingStyle: VehicleString;
}

/* -------------------------------------------------------------------------- */
/*                            PROMPT CONFIG                                   */
/* -------------------------------------------------------------------------- */

export type VehicleEmotion =
  | "aggressive"
  | "luxury"
  | "futuristic"
  | "calm";

export interface VehiclePromptConfig extends VehicleConfig {
  emotion?: VehicleEmotion;
  campaign?: VehicleString;
}

/* -------------------------------------------------------------------------- */
/*                              UI CONFIG                                     */
/* -------------------------------------------------------------------------- */

export interface ConfigOption {
  id: string;
  label: string;
  value: string;
  color?: string;
  image?: string;
}

export interface ConfigSection {
  id: string;
  title: string;
  description: string;
  key: keyof VehicleConfig;
  options: ConfigOption[];
  type: "select" | "color";
}

/* -------------------------------------------------------------------------- */
/*                            GENERATION STATUS                               */
/* -------------------------------------------------------------------------- */

export type GenerationStatus =
  | "idle"
  | "creating_prompt"
  | "optimizing"
  | "generating_image"
  | "almost_done"
  | "complete"
  | "error";

/* -------------------------------------------------------------------------- */
/*                              API RESPONSES                                */
/* -------------------------------------------------------------------------- */

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface GenerateImageResponse
  extends ApiResponse<GenerationResult> {
  imageUrl: string;
  ad?: AdContent;
}