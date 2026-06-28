export const demoCsvText = `time,engine_temp,rpm,airspeed,altitude,throttle,oil_pressure,vibration,fuel_flow,status
00:00,72,2100,120,1800,45,48,1.2,18,Normal
00:10,75,2180,135,2200,50,46,1.5,20,Normal
00:20,79,2260,145,2600,55,44,1.9,22,Normal
00:30,83,2350,152,3000,60,41,2.5,24,Normal
00:40,86,2450,160,3300,64,38,3.2,26,Warning
00:50,90,2550,168,3500,68,34,5.5,29,Critical
01:00,88,2480,165,3600,66,36,4.8,27,Warning
01:10,84,2380,155,3600,61,39,3.7,25,Normal`;

export const requiredColumns = [
  "time",
  "engine_temp",
  "rpm",
  "airspeed",
  "altitude",
  "throttle",
  "oil_pressure",
  "vibration",
  "fuel_flow",
  "status",
];

const MAX_DASHBOARD_ROWS = 1500;

const columnAliases = {
  time: ["time", "timestamp"],
  engine_temp: ["engine_temp", "engine_temperature"],
  rpm: ["rpm"],
  airspeed: ["airspeed", "air_speed"],
  altitude: ["altitude"],
  throttle: ["throttle"],
  oil_pressure: ["oil_pressure", "oil pressure"],
  vibration: ["vibration"],
  fuel_flow: ["fuel_flow", "fuel flow"],
  status: ["status", "health_status"],
};

const metadataAliases = {
  aircraftModel: [
    "aircraft_model",
    "aircraft model",
    "model",
    "aircraft",
    "aircraft_type",
    "sim_aircraft",
  ],
  frequencyRange: [
    "frequency_range",
    "frequency range",
    "sampling_rate",
    "sampling_rate_hz",
    "sample_rate",
    "telemetry_frequency",
    "data_frequency",
  ],
  frequencyMin: ["frequency_min_hz", "frequency_min", "min_frequency"],
  frequencyMax: ["frequency_max_hz", "frequency_max", "max_frequency"],
};

function normalizeKey(key) {
  return String(key || "")
    .trim()
    .toLowerCase()
    .replaceAll(" ", "_");
}

function mapRow(row) {
  const normalizedRow = {};

  Object.keys(row).forEach((key) => {
    normalizedRow[normalizeKey(key)] = row[key];
  });

  const mapped = {};

  Object.entries(columnAliases).forEach(([targetKey, aliases]) => {
    const foundAlias = aliases.find(
      (alias) => normalizedRow[normalizeKey(alias)] !== undefined
    );

    mapped[targetKey] = foundAlias
      ? normalizedRow[normalizeKey(foundAlias)]
      : "";
  });

  return mapped;
}

function getMetadataValue(row, aliases, fallback = "") {
  const normalizedRow = {};

  Object.keys(row || {}).forEach((key) => {
    normalizedRow[normalizeKey(key)] = row[key];
  });

  const foundAlias = aliases.find(
    (alias) => normalizedRow[normalizeKey(alias)] !== undefined
  );

  const value = foundAlias ? normalizedRow[normalizeKey(foundAlias)] : "";

  return value !== undefined && value !== null && String(value).trim() !== ""
    ? String(value).trim()
    : fallback;
}

function downsampleRows(rows, maxRows = MAX_DASHBOARD_ROWS) {
  if (!rows || rows.length <= maxRows) {
    return rows || [];
  }

  const step = Math.ceil(rows.length / maxRows);
  return rows.filter((_, index) => index % step === 0).slice(0, maxRows);
}

function buildDatasetMetadata(rows, datasetName, metadataOverride = {}) {
  const firstRow = rows?.[0] || {};

  const csvAircraftModel = getMetadataValue(
    firstRow,
    metadataAliases.aircraftModel,
    ""
  );

  const csvFrequencyRange = getMetadataValue(
    firstRow,
    metadataAliases.frequencyRange,
    ""
  );

  const csvFrequencyMin = getMetadataValue(
    firstRow,
    metadataAliases.frequencyMin,
    ""
  );

  const csvFrequencyMax = getMetadataValue(
    firstRow,
    metadataAliases.frequencyMax,
    ""
  );

  const frequencyFromMinMax =
    csvFrequencyMin && csvFrequencyMax
      ? `${csvFrequencyMin} Hz - ${csvFrequencyMax} Hz`
      : "";

  return {
    aircraftModel:
      metadataOverride.aircraftModel?.trim() ||
      csvAircraftModel ||
      "Cessna 172 Skyhawk - Simulated",

    frequencyRange:
      metadataOverride.frequencyRange?.trim() ||
      frequencyFromMinMax ||
      csvFrequencyRange ||
      "10 Hz telemetry sampling",

    telemetrySource:
      metadataOverride.telemetrySource ||
      (datasetName === "Built-in Demo Dataset"
        ? "Built-in Demo Dataset"
        : "Uploaded CSV Dataset"),

    missionControlMode:
      metadataOverride.missionControlMode || "Dataset Replay Mode",

    aircraftSelectionNote:
      "Aircraft selection is handled inside Microsoft Flight Simulator.",
  };
}

function toNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

export function validateCsvHeaders(headers = []) {
  const normalizedHeaders = headers.map((header) => normalizeKey(header));

  const missingColumns = requiredColumns.filter((requiredColumn) => {
    const aliases = columnAliases[requiredColumn] || [requiredColumn];

    return !aliases.some((alias) =>
      normalizedHeaders.includes(normalizeKey(alias))
    );
  });

  return {
    isValid: missingColumns.length === 0,
    missingColumns,
  };
}

export function predictHealth(row) {
  const engineTemp = toNumber(row.engine_temp);
  const oilPressure = toNumber(row.oil_pressure);
  const vibration = toNumber(row.vibration);

  if (vibration >= 5.0 || oilPressure < 35 || engineTemp >= 90) {
    return "Critical";
  }

  if (vibration >= 3.3 || oilPressure <= 39 || engineTemp >= 84) {
    return "Warning";
  }

  return "Normal";
}

export function buildDashboardData(
  rows,
  datasetName = "Built-in Demo Dataset",
  metadataOverride = {}
) {
  let health = 100;

  const totalRecords = rows.length;
  const displayRows = downsampleRows(rows);
  const cleanRows = displayRows.map(mapRow).filter((row) => row.time !== "");

  const telemetryData = cleanRows.map((row) => {
    const predictedStatus = predictHealth(row);

    if (predictedStatus === "Warning") health -= 5;
    if (predictedStatus === "Critical") health -= 10;

    health = Math.max(0, health);

    return {
      time: row.time,
      temp: toNumber(row.engine_temp),
      rpm: toNumber(row.rpm),
      airspeed: toNumber(row.airspeed),
      altitude: toNumber(row.altitude),
      throttle: toNumber(row.throttle),
      oil: toNumber(row.oil_pressure),
      vibration: toNumber(row.vibration),
      fuelFlow: toNumber(row.fuel_flow),
      status: predictedStatus,
      health,
    };
  });

  const predictionRows = telemetryData.map((row) => ({
    time: row.time,
    temp: row.temp,
    vibration: row.vibration,
    oil: row.oil,
    status: row.status,
  }));

  const latest = telemetryData[telemetryData.length - 1] || {};
  const criticalEvents = telemetryData.filter(
    (row) => row.status === "Critical"
  ).length;
  const warningEvents = telemetryData.filter(
    (row) => row.status === "Warning"
  ).length;

  return {
    datasetName,
    metadata: buildDatasetMetadata(rows, datasetName, metadataOverride),
    telemetryData,
    predictionRows,
    summary: {
      aircraftHealth: latest.status || "Normal",
      twinHealth: latest.health || 100,
      telemetryRecords: totalRecords,
      displayedRecords: telemetryData.length,
      criticalEvents,
      warningEvents,
    },
  };
}

const demoRows = demoCsvText
  .trim()
  .split("\n")
  .slice(1)
  .map((line) => {
    const [
      time,
      engine_temp,
      rpm,
      airspeed,
      altitude,
      throttle,
      oil_pressure,
      vibration,
      fuel_flow,
      status,
    ] = line.split(",");

    return {
      time,
      engine_temp,
      rpm,
      airspeed,
      altitude,
      throttle,
      oil_pressure,
      vibration,
      fuel_flow,
      status,
    };
  });

export const defaultDashboardData = buildDashboardData(demoRows);