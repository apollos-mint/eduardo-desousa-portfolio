'use client';

import React, { useState } from 'react';
import {
  Database,
  AlertTriangle,
  Play,
  RotateCcw,
  Calculator,
  TrendingDown,
  Layers,
  CheckCircle2,
} from 'lucide-react';

type LangCode = 'es' | 'en' | 'de' | 'fr' | 'nl' | 'pt';

function resolveLang(lang?: string): LangCode {
  if (lang === 'es' || lang === 'en' || lang === 'de' || lang === 'fr' || lang === 'nl' || lang === 'pt') {
    return lang;
  }
  return 'es';
}

/* -------------------------------------------------------------------------- */
/* 1. SOURCING GLOBAL — COMPARADOR DE PRECIOS ACTUAL VS. OPTIMIZADO           */
/* -------------------------------------------------------------------------- */
interface SourcingPreset {
  id: string;
  label: Record<LangCode, string>;
  unit: string;
  currentPrice: number;
  discountPct: number;
  volume: number;
  origin: string;
}

const SOURCING_PRESETS: SourcingPreset[] = [
  {
    id: 'grass',
    label: {
      es: 'Césped Artificial PE/PP',
      en: 'PE/PP Artificial Grass',
      de: 'Kunstrasen PE/PP',
      fr: 'Gazon Synthétique PE/PP',
      nl: 'Kunstgras PE/PP',
      pt: 'Grama Sintética PE/PP',
    },
    unit: 'm²',
    currentPrice: 11.5,
    discountPct: 62,
    volume: 6650,
    origin: 'China Direct (Ningbo/Qingdao)',
  },
  {
    id: 'porcelain',
    label: {
      es: 'Porcelánico Rectificado',
      en: 'Rectified Porcelain Tiles',
      de: 'Rektifiziertes Feinsteinzeug',
      fr: 'Grès Cérame Rectifié',
      nl: 'Gerectificeerd Porcellanato',
      pt: 'Porcelanato Retificado',
    },
    unit: 'm²',
    currentPrice: 22.0,
    discountPct: 46,
    volume: 3200,
    origin: 'India Direct (Morbi / Rajkot)',
  },
  {
    id: 'pvc',
    label: {
      es: 'Panel Mármol PVC/UV',
      en: 'PVC/UV Marble Sheets',
      de: 'PVC/UV Marmorpaneele',
      fr: 'Panneaux Marbre PVC/UV',
      nl: 'PVC/UV Marmerpanelen',
      pt: 'Painéis Mármore PVC/UV',
    },
    unit: 'm²',
    currentPrice: 16.5,
    discountPct: 58,
    volume: 4000,
    origin: 'China Direct (Linyi / Shanghai)',
  },
  {
    id: 'oem',
    label: {
      es: 'Mecanizado OEM AL6061',
      en: 'CNC OEM Part AL6061',
      de: 'CNC-Frästeil AL6061',
      fr: 'Usinage OEM AL6061',
      nl: 'CNC OEM Onderdeel AL6061',
      pt: 'Usinagem OEM AL6061',
    },
    unit: 'ud',
    currentPrice: 31.2,
    discountPct: 59,
    volume: 2500,
    origin: 'China Direct + PSI/CLI',
  },
];

const SOURCING_COPY: Record<
  LangCode,
  {
    title: string;
    currentPriceLabel: string;
    discountLabel: string;
    volumeLabel: string;
    optimizedUnit: string;
    unitSaving: string;
    totalSaving: string;
    termsGate: string;
    barCurrent: string;
    barOptimized: string;
    markupNote: string;
  }
> = {
  es: {
    title: 'Comparador Interactivo: Precio Actual vs. Directo Fábrica',
    currentPriceLabel: 'Precio actual distribuidor (€)',
    discountLabel: 'Desintermediación BOM (%)',
    volumeLabel: 'Volumen lote / anual',
    optimizedUnit: 'Precio Optimizado',
    unitSaving: 'Ahorro Unitario',
    totalSaving: 'Ahorro Lote / Anual',
    termsGate: 'Pago Blindado 30/70 B/L',
    barCurrent: 'Intermediario / Distribuidor UE',
    barOptimized: 'Fábrica Directa (Neto + Flete + PSI + TARIC)',
    markupNote: 'Incluye validación documental, PSI/CLI en origen y estructura contractual 30/70 contra B/L.',
  },
  en: {
    title: 'Interactive Comparator: Current Price vs. Direct Factory',
    currentPriceLabel: 'Current distributor price (€)',
    discountLabel: 'BOM Disintermediation (%)',
    volumeLabel: 'Batch / annual volume',
    optimizedUnit: 'Optimized Price',
    unitSaving: 'Unit Savings',
    totalSaving: 'Batch / Annual Savings',
    termsGate: 'Protected 30/70 B/L Gate',
    barCurrent: 'EU Distributor / Broker Price',
    barOptimized: 'Direct Factory Landed (FOB + Freight + PSI + TARIC)',
    markupNote: 'Includes factory verification, origin PSI/CLI audit, and 30/70 B/L milestone protection.',
  },
  de: {
    title: 'Interaktiver Preisvergleich: Aktuell vs. Direkt ab Werk',
    currentPriceLabel: 'Aktueller Händlerpreis (€)',
    discountLabel: 'BOM-Disintermediation (%)',
    volumeLabel: 'Losgröße / Jahresmenge',
    optimizedUnit: 'Optimierter Preis',
    unitSaving: 'Stückersparnis',
    totalSaving: 'Gesamtersparnis',
    termsGate: '30/70 B/L Schutz',
    barCurrent: 'Traditioneller Händler / Importeur',
    barOptimized: 'Direktbeschaffung ab Werk (FOB + Fracht + PSI + TARIC)',
    markupNote: 'Inklusive Werksprüfung, PSI/CLI vor Ort und 30/70-Konnossement-Sicherung.',
  },
  fr: {
    title: 'Comparateur Interactif : Prix Actuel vs. Direct Usine',
    currentPriceLabel: 'Prix distributeur actuel (€)',
    discountLabel: 'Désintermédiation BOM (%)',
    volumeLabel: 'Volume lot / annuel',
    optimizedUnit: 'Prix Optimisé',
    unitSaving: 'Gain Unitaire',
    totalSaving: 'Économie Totale',
    termsGate: 'Contrat Sécurisé 30/70 B/L',
    barCurrent: 'Distributeur / Courtier UE',
    barOptimized: 'Direct Usine (FOB + Fret + PSI + TARIC)',
    markupNote: 'Inclut audit usine, inspection PSI/CLI à la source et jalon sécurisé 30/70 B/L.',
  },
  nl: {
    title: 'Interactieve Vergelijker: Huidige Prijs vs. Direct Fabriek',
    currentPriceLabel: 'Huidige leveranciersprijs (€)',
    discountLabel: 'BOM-Desintermediatie (%)',
    volumeLabel: 'Batch- / jaarvolume',
    optimizedUnit: 'Geoptimaliseerde Prijs',
    unitSaving: 'Besparing per eenheid',
    totalSaving: 'Totale Besparing',
    termsGate: 'Beschermde 30/70 B/L',
    barCurrent: 'Traditionele Europese Tussenhandel',
    barOptimized: 'Direct Fabriek (FOB + Zeevracht + PSI + TARIC)',
    markupNote: 'Inclusief fabrieksverificatie, PSI/CLI-inspectie ter plaatse en 30/70 B/L-structuur.',
  },
  pt: {
    title: 'Comparador Interativo: Preço Atual vs. Direto de Fábrica',
    currentPriceLabel: 'Preço atual distribuidor (€)',
    discountLabel: 'Desintermediação BOM (%)',
    volumeLabel: 'Volume lote / anual',
    optimizedUnit: 'Preço Otimizado',
    unitSaving: 'Economia Unitária',
    totalSaving: 'Economia Total',
    termsGate: 'Pagamento Protegido 30/70 B/L',
    barCurrent: 'Distribuidor / Intermediário UE',
    barOptimized: 'Direto de Fábrica (FOB + Frete + PSI + TARIC)',
    markupNote: 'Inclui auditoria de fábrica, inspeção PSI/CLI na origem e proteção contratual 30/70 B/L.',
  },
};

export function SourcingComparatorWidget({ lang }: { lang?: string }) {
  const lc = resolveLang(lang);
  const copy = SOURCING_COPY[lc];
  const [presetIdx, setPresetIdx] = useState(0);
  const [currentPrice, setCurrentPrice] = useState(SOURCING_PRESETS[0].currentPrice);
  const [discountPct, setDiscountPct] = useState(SOURCING_PRESETS[0].discountPct);
  const [volume, setVolume] = useState(SOURCING_PRESETS[0].volume);

  const activePreset = SOURCING_PRESETS[presetIdx];

  const selectPreset = (idx: number) => {
    const p = SOURCING_PRESETS[idx];
    setPresetIdx(idx);
    setCurrentPrice(p.currentPrice);
    setDiscountPct(p.discountPct);
    setVolume(p.volume);
  };

  const optimizedPrice = Math.max(0.5, Number((currentPrice * (1 - discountPct / 100)).toFixed(2)));
  const unitSavings = Math.max(0, Number((currentPrice - optimizedPrice).toFixed(2)));
  const totalSavings = Math.round(unitSavings * volume);
  const totalOptimized = Math.round(optimizedPrice * volume);
  const deposit30 = Math.round(totalOptimized * 0.3);
  const ratioPct = Math.max(18, Math.min(92, Math.round((optimizedPrice / currentPrice) * 100)));

  return (
    <div className="space-y-4">
      {/* Category Preset Chips */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
          <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
          {copy.title}
        </span>
        <span className="text-[10px] font-mono text-sky-400">{activePreset.origin}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {SOURCING_PRESETS.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPreset(idx)}
            className={`px-2.5 py-2 rounded-lg text-[11px] font-medium text-left transition-all cursor-pointer border ${
              presetIdx === idx
                ? 'bg-sky-500/20 border-sky-400/60 text-white shadow-sm'
                : 'bg-slate-950/60 border-white/5 text-slate-400 hover:text-slate-200 hover:border-white/15'
            }`}
          >
            <div className="truncate font-semibold">{p.label[lc]}</div>
            <div className="text-[10px] font-mono text-emerald-400 mt-0.5">-{p.discountPct}% BOM</div>
          </button>
        ))}
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-white/5">
        <label className="space-y-1.5 block">
          <div className="flex justify-between items-baseline gap-2 text-[11px] text-slate-400">
            <span>{copy.currentPriceLabel}</span>
            <span className="font-mono font-bold text-white whitespace-nowrap shrink-0">€{currentPrice.toFixed(2)}/{activePreset.unit}</span>
          </div>
          <input
            type="range"
            min={4}
            max={60}
            step={0.5}
            value={currentPrice}
            onChange={(e) => setCurrentPrice(Number(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
        </label>

        <label className="space-y-1.5 block">
          <div className="flex justify-between items-baseline gap-2 text-[11px] text-slate-400">
            <span>{copy.discountLabel}</span>
            <span className="font-mono font-bold text-emerald-400 whitespace-nowrap shrink-0">-{discountPct}%</span>
          </div>
          <input
            type="range"
            min={25}
            max={75}
            step={1}
            value={discountPct}
            onChange={(e) => setDiscountPct(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </label>

        <label className="space-y-1.5 block">
          <div className="flex justify-between items-baseline gap-2 text-[11px] text-slate-400">
            <span>{copy.volumeLabel}</span>
            <span className="font-mono font-bold text-sky-300 whitespace-nowrap shrink-0">{volume.toLocaleString()} {activePreset.unit}</span>
          </div>
          <input
            type="range"
            min={500}
            max={15000}
            step={250}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full accent-blue-400 cursor-pointer"
          />
        </label>
      </div>

      {/* Live Output KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
          <div className="text-[11px] text-slate-400">{copy.optimizedUnit}</div>
          <div className="text-lg sm:text-xl font-bold font-mono text-sky-400 mt-0.5">
            €{optimizedPrice.toFixed(2)}
          </div>
          <div className="text-[10px] text-slate-500">/{activePreset.unit} landed</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
          <div className="text-[11px] text-slate-400">{copy.unitSaving}</div>
          <div className="text-lg sm:text-xl font-bold font-mono text-emerald-400 mt-0.5">
            €{unitSavings.toFixed(2)}
          </div>
          <div className="text-[10px] text-emerald-400/80">-{discountPct}% vs actual</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-emerald-500/20">
          <div className="text-[11px] text-slate-400">{copy.totalSaving}</div>
          <div className="text-lg sm:text-xl font-bold font-mono text-white mt-0.5">
            €{totalSavings.toLocaleString()}
          </div>
          <div className="text-[10px] text-emerald-400">Net margin recovery</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
          <div className="text-[11px] text-slate-400">{copy.termsGate}</div>
          <div className="text-sm sm:text-base font-bold font-mono text-purple-300 mt-1">
            €{deposit30.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-500">30% dep · 70% B/L</div>
        </div>
      </div>

      {/* Live Comparison Bars */}
      <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/5 space-y-2.5">
        <div>
          <div className="flex justify-between text-[11px] text-slate-400 mb-1">
            <span>{copy.barCurrent}</span>
            <span className="font-mono text-red-300">€{currentPrice.toFixed(2)}/{activePreset.unit}</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div className="bg-red-400/85 h-full rounded-full transition-all duration-300" style={{ width: '100%' }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[11px] text-slate-300 mb-1">
            <span className="text-sky-300 font-medium">{copy.barOptimized}</span>
            <span className="font-mono text-emerald-400 font-semibold">
              €{optimizedPrice.toFixed(2)}/{activePreset.unit} ({ratioPct}%)
            </span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-sky-400 to-emerald-400 h-full rounded-full transition-all duration-300"
              style={{ width: `${ratioPct}%` }}
            />
          </div>
        </div>

        <div className="text-[10px] text-slate-500 pt-0.5">{copy.markupNote}</div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. DIGITALIZACIÓN & PROCESOS — WIDGET TEST EN VIVO PARA OPTIASSET CMMS     */
/* -------------------------------------------------------------------------- */
type WoStatus = 'ABIERTA' | 'EN CURSO' | 'VERIFICADA QC' | 'CERRADA OK';

interface SimulatedWo {
  id: string;
  assetCode: string;
  title: string;
  status: WoStatus;
  mttrMin: number;
}

const OPTIASSET_ASSETS = [
  { code: 'CNC-02', name: 'Centro Mecanizado 5 Ejes' },
  { code: 'EXT-04', name: 'Línea Extrusión PVC' },
  { code: 'TUV-01', name: 'Polipasto Izaje ASML Stage' },
  { code: 'ASM-09', name: 'Estación Par Dinamométrico' },
];

const INITIAL_WOS: SimulatedWo[] = [
  { id: 'OT-2026-084', assetCode: 'CNC-02', title: 'Calibración husillo y sensor térmico', status: 'CERRADA OK', mttrMin: 24 },
  { id: 'OT-2026-085', assetCode: 'TUV-01', title: 'Recertificación polipasto TÜV (Pre-limpieza)', status: 'VERIFICADA QC', mttrMin: 38 },
  { id: 'OT-2026-086', assetCode: 'EXT-04', title: 'Control vibración reductor principal', status: 'ABIERTA', mttrMin: 52 },
];

const OPTIASSET_COPY: Record<
  LangCode,
  {
    sandboxTitle: string;
    simulateFault: string;
    advanceStep: string;
    resetBtn: string;
    oeeLabel: string;
    mttrLabel: string;
    openWoLabel: string;
    syncLabel: string;
    queueTitle: string;
    sqlConsole: string;
  }
> = {
  es: {
    sandboxTitle: 'OptiAsset CMMS · Entorno de Prueba Interactivo',
    simulateFault: 'Simular Avería',
    advanceStep: 'Avanzar Flujo OT',
    resetBtn: 'Reiniciar',
    oeeLabel: 'Disponibilidad OEE',
    mttrLabel: 'MTTR Medio',
    openWoLabel: 'OTs Activas',
    syncLabel: 'Motor SQL Dual',
    queueTitle: 'Órdenes de Trabajo (haz clic para seleccionar y probar)',
    sqlConsole: 'Registro Auditoría Dual-DB en vivo',
  },
  en: {
    sandboxTitle: 'OptiAsset CMMS · Live Interactive Testbench',
    simulateFault: 'Trigger Fault',
    advanceStep: 'Advance WO Step',
    resetBtn: 'Reset',
    oeeLabel: 'OEE Availability',
    mttrLabel: 'Avg. MTTR',
    openWoLabel: 'Active WOs',
    syncLabel: 'Dual SQL Engine',
    queueTitle: 'Live Work-Order Queue (click any row to step lifecycle)',
    sqlConsole: 'Live Dual-DB Audit Log',
  },
  de: {
    sandboxTitle: 'OptiAsset CMMS · Interaktive Test-Konsole',
    simulateFault: 'Störung melden',
    advanceStep: 'Status weiter',
    resetBtn: 'Reset',
    oeeLabel: 'OEE-Verfügbarkeit',
    mttrLabel: 'Ø MTTR',
    openWoLabel: 'Offene Aufträge',
    syncLabel: 'Dual-SQL-Engine',
    queueTitle: 'Aktive Arbeitsaufträge (klicken zum Testen)',
    sqlConsole: 'Live Dual-DB Audit-Log',
  },
  fr: {
    sandboxTitle: 'OptiAsset CMMS · Bac à Sable Interactif',
    simulateFault: 'Simuler Panne',
    advanceStep: 'Avancer Flux OT',
    resetBtn: 'Réinit.',
    oeeLabel: 'Disponibilité TRS',
    mttrLabel: 'MTTR Moyen',
    openWoLabel: 'OT Actifs',
    syncLabel: 'Moteur SQL Double',
    queueTitle: 'File d’Ordres de Travail (cliquer pour tester)',
    sqlConsole: 'Journal Audit Dual-DB en direct',
  },
  nl: {
    sandboxTitle: 'OptiAsset CMMS · Interactieve Testomgeving',
    simulateFault: 'Storing Melden',
    advanceStep: 'Stap Volgende',
    resetBtn: 'Reset',
    oeeLabel: 'OEE Beschikbaarheid',
    mttrLabel: 'Gem. MTTR',
    openWoLabel: 'Open Werkorders',
    syncLabel: 'Dual SQL Engine',
    queueTitle: 'Actieve Werkorders (klik om levenscyclus te testen)',
    sqlConsole: 'Live Dual-DB Auditlog',
  },
  pt: {
    sandboxTitle: 'OptiAsset CMMS · Ambiente de Teste Interativo',
    simulateFault: 'Simular Falha',
    advanceStep: 'Avançar Fluxo OS',
    resetBtn: 'Reiniciar',
    oeeLabel: 'Disponibilidade OEE',
    mttrLabel: 'MTTR Médio',
    openWoLabel: 'OSs Ativas',
    syncLabel: 'Motor SQL Dual',
    queueTitle: 'Ordens de Serviço (clique para selecionar e testar)',
    sqlConsole: 'Log de Auditoria Dual-DB ao vivo',
  },
};

const NEXT_STATUS: Record<WoStatus, WoStatus> = {
  ABIERTA: 'EN CURSO',
  'EN CURSO': 'VERIFICADA QC',
  'VERIFICADA QC': 'CERRADA OK',
  'CERRADA OK': 'CERRADA OK',
};

export function OptiAssetTestWidget({ lang }: { lang?: string }) {
  const lc = resolveLang(lang);
  const copy = OPTIASSET_COPY[lc];
  const [dbEngine, setDbEngine] = useState<'PostgreSQL 16' | 'MSSQL Server'>('PostgreSQL 16');
  const [selectedAsset, setSelectedAsset] = useState(OPTIASSET_ASSETS[0].code);
  const [workOrders, setWorkOrders] = useState<SimulatedWo[]>(INITIAL_WOS);
  const [selectedWoId, setSelectedWoId] = useState<string>(INITIAL_WOS[2].id);
  const [nextNum, setNextNum] = useState(87);
  const [sqlLine, setSqlLine] = useState(
    `SELECT asset_code, mttr_min, status FROM optiasset_wo ORDER BY updated_at DESC LIMIT 3;`
  );

  const openCount = workOrders.filter((w) => w.status !== 'CERRADA OK').length;
  const oeePct = Math.max(88.5, Number((98.9 - openCount * 1.6).toFixed(1)));
  const avgMttr = Math.round(workOrders.reduce((acc, w) => acc + w.mttrMin, 0) / workOrders.length);
  const selectedWo = workOrders.find((w) => w.id === selectedWoId) ?? workOrders[0];

  const handleTriggerFault = () => {
    const newId = `OT-2026-0${nextNum}`;
    const assetObj = OPTIASSET_ASSETS.find((a) => a.code === selectedAsset) ?? OPTIASSET_ASSETS[0];
    const newWo: SimulatedWo = {
      id: newId,
      assetCode: assetObj.code,
      title: `Alerta paro no planificado · ${assetObj.name}`,
      status: 'ABIERTA',
      mttrMin: 48,
    };
    setWorkOrders((prev) => [newWo, ...prev.slice(0, 3)]);
    setSelectedWoId(newId);
    setNextNum((n) => n + 1);
    setSqlLine(
      dbEngine === 'PostgreSQL 16'
        ? `INSERT INTO work_orders (id, asset_id, status) VALUES ('${newId}', '${assetObj.code}', 'OPEN') RETURNING updated_at;`
        : `INSERT INTO dbo.WorkOrders (OrderId, AssetCode, State) OUTPUT INSERTED.ModifiedAt VALUES ('${newId}', '${assetObj.code}', 'OPEN');`
    );
  };

  const handleAdvanceSelected = () => {
    if (!selectedWo) return;
    const next = NEXT_STATUS[selectedWo.status];
    setWorkOrders((prev) =>
      prev.map((w) =>
        w.id === selectedWo.id
          ? {
              ...w,
              status: next,
              mttrMin: next === 'CERRADA OK' ? Math.max(18, w.mttrMin - 14) : w.mttrMin,
            }
          : w
      )
    );
    setSqlLine(
      dbEngine === 'PostgreSQL 16'
        ? `UPDATE work_orders SET status = '${next}', updated_at = NOW() WHERE id = '${selectedWo.id}';`
        : `UPDATE dbo.WorkOrders SET State = '${next}', ModifiedAt = SYSUTCDATETIME() WHERE OrderId = '${selectedWo.id}';`
    );
  };

  const handleReset = () => {
    setWorkOrders(INITIAL_WOS);
    setSelectedWoId(INITIAL_WOS[2].id);
    setNextNum(87);
    setSqlLine(`SELECT asset_code, mttr_min, status FROM optiasset_wo ORDER BY updated_at DESC LIMIT 3;`);
  };

  const statusBadgeClass = (s: WoStatus) => {
    if (s === 'CERRADA OK') return 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30';
    if (s === 'VERIFICADA QC') return 'text-sky-300 bg-sky-500/15 border-sky-500/30';
    if (s === 'EN CURSO') return 'text-amber-300 bg-amber-500/15 border-amber-500/30';
    return 'text-red-300 bg-red-500/15 border-red-500/30';
  };

  return (
    <div className="space-y-4">
      {/* Header + DB Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-sky-400" />
          {copy.sandboxTitle}
        </span>

        <div className="inline-flex rounded-lg bg-slate-950 border border-white/10 p-0.5 text-[10px] font-mono">
          {(['PostgreSQL 16', 'MSSQL Server'] as const).map((engine) => (
            <button
              key={engine}
              type="button"
              onClick={() => {
                setDbEngine(engine);
                setSqlLine(`-- Switched active driver -> ${engine} (ISAH/SAP sync active)`);
              }}
              className={`px-2 py-1 rounded transition-colors cursor-pointer ${
                dbEngine === engine ? 'bg-sky-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              {engine}
            </button>
          ))}
        </div>
      </div>

      {/* Asset Picker + Interactive Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-slate-950/70 border border-white/5">
        <select
          value={selectedAsset}
          onChange={(e) => setSelectedAsset(e.target.value)}
          className="bg-slate-900 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-sky-400 cursor-pointer flex-1 min-w-[190px]"
        >
          {OPTIASSET_ASSETS.map((a) => (
            <option key={a.code} value={a.code}>
              {a.code} · {a.name}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={handleTriggerFault}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 border border-red-500/35 text-red-300 text-xs font-semibold transition-colors cursor-pointer"
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          {copy.simulateFault}
        </button>

        <button
          type="button"
          onClick={handleAdvanceSelected}
          disabled={!selectedWo || selectedWo.status === 'CERRADA OK'}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 disabled:opacity-40 border border-emerald-500/35 text-emerald-300 text-xs font-semibold transition-colors cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          {copy.advanceStep}
        </button>

        <button
          type="button"
          onClick={handleReset}
          title={copy.resetBtn}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-400 hover:text-white text-xs transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Live Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
          <div className="text-[11px] text-slate-400">{copy.oeeLabel}</div>
          <div className={`text-xl font-bold font-mono mt-0.5 ${oeePct >= 95 ? 'text-emerald-400' : 'text-amber-300'}`}>
            {oeePct}%
          </div>
          <div className="text-[10px] text-slate-500">Real-time asset status</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
          <div className="text-[11px] text-slate-400">{copy.mttrLabel}</div>
          <div className="text-xl font-bold font-mono text-sky-400 mt-0.5">{avgMttr} min</div>
          <div className="text-[10px] text-slate-500">Mobile tablet log</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
          <div className="text-[11px] text-slate-400">{copy.openWoLabel}</div>
          <div className={`text-xl font-bold font-mono mt-0.5 ${openCount === 0 ? 'text-emerald-400' : 'text-white'}`}>
            {openCount}
          </div>
          <div className="text-[10px] text-slate-500">Click row to advance</div>
        </div>
        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
          <div className="text-[11px] text-slate-400">{copy.syncLabel}</div>
          <div className="text-xs font-bold font-mono text-purple-300 mt-1.5 truncate">{dbEngine}</div>
          <div className="text-[10px] text-emerald-400 mt-0.5">SYNC OK</div>
        </div>
      </div>

      {/* Interactive Work Order List + Live SQL Log */}
      <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/5 space-y-2.5">
        <div className="flex justify-between items-center text-[11px]">
          <span className="font-semibold text-slate-300">{copy.queueTitle}</span>
          <span className="font-mono text-sky-400">{selectedWo?.id}</span>
        </div>

        <div className="space-y-1.5 font-mono text-[11px]">
          {workOrders.map((wo) => {
            const active = wo.id === selectedWo?.id;
            return (
              <button
                key={wo.id}
                type="button"
                onClick={() => setSelectedWoId(wo.id)}
                className={`w-full p-2 rounded-lg flex justify-between items-center border gap-2 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-950/40 border-sky-400/50 text-white'
                    : 'bg-slate-900/90 border-white/5 text-slate-300 hover:border-white/15'
                }`}
              >
                <span className="truncate">
                  <strong className="text-sky-300">{wo.id}</strong> [{wo.assetCode}] · {wo.title}
                </span>
                <span className={`px-2 py-0.5 rounded border text-[10px] shrink-0 font-bold ${statusBadgeClass(wo.status)}`}>
                  {wo.status}
                </span>
              </button>
            );
          })}
        </div>

        <div className="pt-1.5 border-t border-white/5">
          <div className="text-[10px] font-mono text-slate-500 mb-1">{copy.sqlConsole}</div>
          <div className="p-2 rounded bg-black/70 border border-white/5 font-mono text-[10px] text-emerald-400 break-all whitespace-pre-wrap sm:break-normal sm:overflow-x-auto sm:whitespace-nowrap">
            &gt; {sqlLine}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. DIRECCIÓN FRACCIONAL — CALCULADORA DE COSTE DE MÁQUINA / PLANTA PARADA  */
/* -------------------------------------------------------------------------- */
interface DowntimeAreaPreset {
  id: string;
  label: Record<LangCode, string>;
  operators: number;
  hourlyMarginLoss: number;
  hoursPerMonth: number;
}

const DOWNTIME_PRESETS: DowntimeAreaPreset[] = [
  {
    id: 'assembly',
    label: {
      es: 'Línea Montaje Completa',
      en: 'Full Assembly Line',
      de: 'Komplette Montagelinie',
      fr: 'Ligne d’Assemblage',
      nl: 'Volledige Assemblagelijn',
      pt: 'Linha de Montagem',
    },
    operators: 12,
    hourlyMarginLoss: 1450,
    hoursPerMonth: 18,
  },
  {
    id: 'cnc',
    label: {
      es: 'Célula CNC / Prensa',
      en: 'CNC / Press Cell',
      de: 'CNC / Presszelle',
      fr: 'Cellule CNC / Presse',
      nl: 'CNC / Perscel',
      pt: 'Célula CNC / Prensa',
    },
    operators: 3,
    hourlyMarginLoss: 680,
    hoursPerMonth: 24,
  },
  {
    id: 'extrusion',
    label: {
      es: 'Extrusión / Horno',
      en: 'Extrusion / Furnace',
      de: 'Extrusion / Ofen',
      fr: 'Extrusion / Four',
      nl: 'Extrusie / Ovenlijn',
      pt: 'Extrusão / Forno',
    },
    operators: 6,
    hourlyMarginLoss: 1100,
    hoursPerMonth: 14,
  },
  {
    id: 'dock',
    label: {
      es: 'Muelle Logístico FCL',
      en: 'FCL Loading Dock',
      de: 'FCL-Verladeterminal',
      fr: 'Quai Expédition FCL',
      nl: 'FCL Laadperron',
      pt: 'Doca Logística FCL',
    },
    operators: 4,
    hourlyMarginLoss: 420,
    hoursPerMonth: 20,
  },
];

const DOWNTIME_COPY: Record<
  LangCode,
  {
    title: string;
    operatorsLabel: string;
    marginLossLabel: string;
    hoursLabel: string;
    costPerHour: string;
    monthlyLoss: string;
    annualLoss: string;
    projectedRecovery: string;
    barCurrent: string;
    barRecovered: string;
    footnote: string;
  }
> = {
  es: {
    title: 'Calculadora de Coste por Máquina o Área de Planta Parada',
    operatorsLabel: 'Operarios afectados (€28/h MO)',
    marginLossLabel: 'Lucro cesante máquina/línea (€/h)',
    hoursLabel: 'Horas parada no planificada / mes',
    costPerHour: 'Coste / Hora Parada',
    monthlyLoss: 'Pérdida Mensual',
    annualLoss: 'Impacto Anual',
    projectedRecovery: 'Recuperación (-45% DMAIC)',
    barCurrent: 'Coste anual actual de inactividad sin contención',
    barRecovered: 'Capital anual recuperado con Dirección Fraccional + DMAIC/8D',
    footnote: 'Cálculo: (Operarios × €28/h mano de obra ociosa + margen perdido por hora) × horas mensuales × 12.',
  },
  en: {
    title: 'Machine & Plant-Area Downtime Cost Calculator',
    operatorsLabel: 'Idle operators (€28/h labor)',
    marginLossLabel: 'Lost output margin (€/h)',
    hoursLabel: 'Unplanned stop hours / month',
    costPerHour: 'Hourly Stop Cost',
    monthlyLoss: 'Monthly Bleed',
    annualLoss: 'Annualized Loss',
    projectedRecovery: 'Recovery (-45% DMAIC)',
    barCurrent: 'Current annual unplanned downtime cost',
    barRecovered: 'Annual capital recovered via Fractional Ops + DMAIC/8D',
    footnote: 'Formula: (Idle operators × €28/h + lost hourly margin) × monthly stop hours × 12.',
  },
  de: {
    title: 'Stillstandskosten-Rechner nach Maschine / Werksbereich',
    operatorsLabel: 'Betroffene Mitarbeiter (€28/h)',
    marginLossLabel: 'Entgangener Deckungsbeitrag (€/h)',
    hoursLabel: 'Ungeplante Stillstandstunden / Monat',
    costPerHour: 'Kosten / Stunde',
    monthlyLoss: 'Monatlicher Verlust',
    annualLoss: 'Jahresverlust',
    projectedRecovery: 'Einsparung (-45% DMAIC)',
    barCurrent: 'Aktuelle jährliche Stillstandskosten ohne 8D/DMAIC',
    barRecovered: 'Jährlich zurückgewonnene Marge (Fractional Ops + DMAIC)',
    footnote: 'Berechnung: (Mitarbeiter × €28/h + entgangene Maschinenmarge/h) × Stunden/Monat × 12.',
  },
  fr: {
    title: 'Calculateur de Coût d’Arrêt Machine / Zone d’Usine',
    operatorsLabel: 'Opérateurs à l’arrêt (€28/h)',
    marginLossLabel: 'Marge perdue machine/ligne (€/h)',
    hoursLabel: 'Heures d’arrêt / mois',
    costPerHour: 'Coût Horaire Arrêt',
    monthlyLoss: 'Perte Mensuelle',
    annualLoss: 'Impact Annuel',
    projectedRecovery: 'Gain Projeté (-45%)',
    barCurrent: 'Coût annuel actuel des arrêts non planifiés',
    barRecovered: 'Marge annuelle récupérée (Direction Fractionnée + DMAIC/8D)',
    footnote: 'Formule : (Opérateurs × €28/h + perte horaire machine) × heures mensuelles × 12.',
  },
  nl: {
    title: 'Stilstandkosten-Calculator per Machine / Fabriekssectie',
    operatorsLabel: 'Operators wachtend (€28/u)',
    marginLossLabel: 'Gemiste productiemarge (€/u)',
    hoursLabel: 'Ongeplande stilstand / maand',
    costPerHour: 'Kosten / Uur Stilstand',
    monthlyLoss: 'Maandelijks Verlies',
    annualLoss: 'Jaarlijkse Impact',
    projectedRecovery: 'Herstel (-45% DMAIC)',
    barCurrent: 'Huidige jaarlijkse kosten door ongeplande stilstand',
    barRecovered: 'Jaarlijks herwonnen marge (Fractional Ops + DMAIC/8D)',
    footnote: 'Formule: (Operators × €28/u + gemisteuurmarge) × maandelijkse uren × 12.',
  },
  pt: {
    title: 'Calculadora de Custo por Máquina ou Área Parada',
    operatorsLabel: 'Operadores parados (€28/h)',
    marginLossLabel: 'Margem perdida máquina/linha (€/h)',
    hoursLabel: 'Horas paradas não planejadas / mês',
    costPerHour: 'Custo / Hora Parada',
    monthlyLoss: 'Perda Mensal',
    annualLoss: 'Impacto Anual',
    projectedRecovery: 'Recuperação (-45%)',
    barCurrent: 'Custo anual atual de inatividade sem contenção',
    barRecovered: 'Margem anual recuperada (Direção Fracional + DMAIC/8D)',
    footnote: 'Fórmula: (Operadores × €28/h + margem horária perdida) × horas mensais × 12.',
  },
};

export function DowntimeCostCalculatorWidget({ lang }: { lang?: string }) {
  const lc = resolveLang(lang);
  const copy = DOWNTIME_COPY[lc];
  const [presetIdx, setPresetIdx] = useState(0);
  const [operators, setOperators] = useState(DOWNTIME_PRESETS[0].operators);
  const [marginLoss, setMarginLoss] = useState(DOWNTIME_PRESETS[0].hourlyMarginLoss);
  const [hours, setHours] = useState(DOWNTIME_PRESETS[0].hoursPerMonth);

  const selectPreset = (idx: number) => {
    const p = DOWNTIME_PRESETS[idx];
    setPresetIdx(idx);
    setOperators(p.operators);
    setMarginLoss(p.hourlyMarginLoss);
    setHours(p.hoursPerMonth);
  };

  const hourlyTotal = operators * 28 + marginLoss;
  const monthlyLoss = hourlyTotal * hours;
  const annualLoss = monthlyLoss * 12;
  const recoveredAnnual = Math.round(annualLoss * 0.45);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
          <Calculator className="w-3.5 h-3.5 text-amber-400" />
          {copy.title}
        </span>
      </div>

      {/* Area Presets */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {DOWNTIME_PRESETS.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectPreset(idx)}
            className={`px-2.5 py-2 rounded-lg text-[11px] font-medium text-left transition-all cursor-pointer border ${
              presetIdx === idx
                ? 'bg-emerald-500/20 border-emerald-400/60 text-white'
                : 'bg-slate-950/60 border-white/5 text-slate-400 hover:text-slate-200 hover:border-white/15'
            }`}
          >
            <div className="truncate font-semibold">{p.label[lc]}</div>
            <div className="text-[10px] font-mono text-amber-300 mt-0.5">{p.hoursPerMonth}h/mes</div>
          </button>
        ))}
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-950/70 border border-white/5">
        <label className="space-y-1.5 block">
          <div className="flex justify-between items-baseline gap-2 text-[11px] text-slate-400">
            <span>{copy.operatorsLabel}</span>
            <span className="font-mono font-bold text-white whitespace-nowrap shrink-0">{operators} ops</span>
          </div>
          <input
            type="range"
            min={1}
            max={25}
            step={1}
            value={operators}
            onChange={(e) => setOperators(Number(e.target.value))}
            className="w-full accent-sky-400 cursor-pointer"
          />
        </label>

        <label className="space-y-1.5 block">
          <div className="flex justify-between items-baseline gap-2 text-[11px] text-slate-400">
            <span>{copy.marginLossLabel}</span>
            <span className="font-mono font-bold text-amber-300 whitespace-nowrap shrink-0">€{marginLoss}/h</span>
          </div>
          <input
            type="range"
            min={200}
            max={3500}
            step={50}
            value={marginLoss}
            onChange={(e) => setMarginLoss(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </label>

        <label className="space-y-1.5 block">
          <div className="flex justify-between items-baseline gap-2 text-[11px] text-slate-400">
            <span>{copy.hoursLabel}</span>
            <span className="font-mono font-bold text-red-300 whitespace-nowrap shrink-0">{hours} h</span>
          </div>
          <input
            type="range"
            min={2}
            max={80}
            step={1}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="w-full accent-red-400 cursor-pointer"
          />
        </label>
      </div>

      {/* Financial Outputs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
          <div className="text-[11px] text-slate-400">{copy.costPerHour}</div>
          <div className="text-lg sm:text-xl font-bold font-mono text-amber-300 mt-0.5">
            €{hourlyTotal.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-500">MO + Lucro cesante</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
          <div className="text-[11px] text-slate-400">{copy.monthlyLoss}</div>
          <div className="text-lg sm:text-xl font-bold font-mono text-red-400 mt-0.5">
            €{monthlyLoss.toLocaleString()}
          </div>
          <div className="text-[10px] text-red-300/80">{hours} h/mes paradas</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
          <div className="text-[11px] text-slate-400">{copy.annualLoss}</div>
          <div className="text-lg sm:text-xl font-bold font-mono text-white mt-0.5">
            €{annualLoss.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-500">12-month bleed</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-emerald-500/20">
          <div className="text-[11px] text-slate-400">{copy.projectedRecovery}</div>
          <div className="text-lg sm:text-xl font-bold font-mono text-emerald-400 mt-0.5">
            +€{recoveredAnnual.toLocaleString()}
          </div>
          <div className="text-[10px] text-emerald-400/80 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> DMAIC &amp; 8D
          </div>
        </div>
      </div>

      {/* Visual Recovery Bar */}
      <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/5 space-y-2.5">
        <div>
          <div className="flex justify-between text-[11px] text-slate-400 mb-1">
            <span>{copy.barCurrent}</span>
            <span className="font-mono text-red-300">-€{annualLoss.toLocaleString()}/año</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div className="bg-red-500/80 h-full rounded-full" style={{ width: '100%' }} />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[11px] text-slate-300 mb-1">
            <span className="text-emerald-300 font-medium">{copy.barRecovered}</span>
            <span className="font-mono text-emerald-400 font-semibold">+€{recoveredAnnual.toLocaleString()} (45%)</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-400 to-sky-400 h-full rounded-full" style={{ width: '45%' }} />
          </div>
        </div>

        <div className="text-[10px] text-slate-500 flex items-center gap-1.5 pt-0.5">
          <Layers className="w-3 h-3 text-slate-500 shrink-0" />
          <span>{copy.footnote}</span>
        </div>
      </div>
    </div>
  );
}
