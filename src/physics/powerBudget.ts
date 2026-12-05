// Optical power budget: how much light is lost between transmitter and receiver.
// Losses add up in dB; power in dBm = transmit power − total loss.

export interface BudgetInput {
  lengthKm: number;
  attenuationDbPerKm: number;
  spliceCount: number;
  spliceLossDb: number;
  connectorCount: number;
  connectorLossDb: number;
  /** Splitter insertion loss in dB (0 if no splitter). */
  splitterLossDb: number;
  txPowerDbm: number;
  rxSensitivityDbm: number;
}

export interface BudgetResult {
  fiberLossDb: number;
  spliceLossDb: number;
  connectorLossDb: number;
  splitterLossDb: number;
  totalLossDb: number;
  receivedPowerDbm: number;
  /** Margin = received power − receiver sensitivity. Must be >= 0 for the link to work. */
  marginDb: number;
  works: boolean;
}

export function powerBudget(i: BudgetInput): BudgetResult {
  const values = Object.values(i);
  if (values.some((v) => !Number.isFinite(v))) throw new RangeError('All inputs must be finite numbers');
  if (i.lengthKm < 0 || i.spliceCount < 0 || i.connectorCount < 0) throw new RangeError('Negative amounts');

  const fiberLossDb = i.lengthKm * i.attenuationDbPerKm;
  const splice = i.spliceCount * i.spliceLossDb;
  const connector = i.connectorCount * i.connectorLossDb;
  const totalLossDb = fiberLossDb + splice + connector + i.splitterLossDb;
  const receivedPowerDbm = i.txPowerDbm - totalLossDb;
  const marginDb = receivedPowerDbm - i.rxSensitivityDbm;

  return {
    fiberLossDb,
    spliceLossDb: splice,
    connectorLossDb: connector,
    splitterLossDb: i.splitterLossDb,
    totalLossDb,
    receivedPowerDbm,
    marginDb,
    works: marginDb >= 0,
  };
}
