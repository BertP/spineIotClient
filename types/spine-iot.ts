export type EndpointNotifyChangeType = 'createReplace' | 'delete';

export interface SpineUsecase {
  name: string;
  usecaseVersion: string;
  usecaseMajorVersion: string;
  actor: string;
  scenarioSupport: number[];
  isOnThisEntity: boolean;
  childEntities: number[];
}

export interface SpineUsecaseWithAddress {
  deviceId: string;
  entityId: number;
  usecase: SpineUsecase;
}

export interface SpineUsecaseWithAddressObjectChange {
  change: EndpointNotifyChangeType;
  usecase: SpineUsecaseWithAddress;
}

export interface SpineFeatureWithAddressBase {
  deviceId: string;
  entityId: number;
  featureObjType: string;
  featureType: string;
}

export interface SpineFeatureWithAddress extends SpineFeatureWithAddressBase {
  data: any; // Simplified for now, can be expanded based on specific featureObjTypes
}

export interface SpineFeatureWithAddressObjectChange {
  change: EndpointNotifyChangeType;
  feature: SpineFeatureWithAddress;
}

export interface SpineDevice {
  deviceId: string;
  deviceType: string;
  entityId?: number; // Optional if referring to the device as a whole
}

export interface SpineDeviceObjectChange {
  change: EndpointNotifyChangeType;
  device: SpineDevice;
}

export interface SpineEntity {
  deviceId: string;
  entityId: number;
  parentEntityId?: number;
  entityType: string;
}

export interface SpineEntityObjectChange {
  change: EndpointNotifyChangeType;
  entity: SpineEntity;
}

export type SpineWebhookPayload = (
  | SpineDeviceObjectChange
  | SpineEntityObjectChange
  | SpineFeatureWithAddressObjectChange
  | SpineUsecaseWithAddressObjectChange
)[];
