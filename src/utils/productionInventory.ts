import { HdPaperType, PanniType, RawMaterial } from '../types';

export interface ProductionConsumption {
  materialName: string;
  calculatedAmount: number;
  unit: string;
  panniTypeId?: string;
  hdPaperTypeId?: string;
}

export function isDryProductionMaterial(materialName: string) {
  const name = materialName.toLowerCase();
  return name.includes('panni')
    || name.includes('maia')
    || name.includes('pva glue')
    || name.includes('brown paper');
}

export function getConsumptionCostPerUnit(
  consumption: Pick<ProductionConsumption, 'materialName' | 'panniTypeId' | 'hdPaperTypeId'>,
  materials: RawMaterial[],
  panniTypes: PanniType[],
  hdPaperTypes: HdPaperType[],
) {
  const material = materials.find((item) => item.name.toLowerCase() === consumption.materialName.toLowerCase());
  const panni = consumption.panniTypeId
    ? panniTypes.find((item) => item.id === consumption.panniTypeId)
    : undefined;
  const hdPaper = consumption.hdPaperTypeId
    ? hdPaperTypes.find((item) => item.id === consumption.hdPaperTypeId)
    : undefined;
  return material?.costPerUnit ?? panni?.costPerUnit ?? hdPaper?.costPerUnit ?? 0;
}
