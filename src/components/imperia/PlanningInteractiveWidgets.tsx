'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Database,
  AlertTriangle,
  Play,
  RotateCcw,
  Calculator,
  TrendingDown,
  Layers,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Package,
} from 'lucide-react';

type LangCode = 'es' | 'en' | 'de' | 'fr' | 'nl' | 'pt';

function resolveLang(lang?: string): LangCode {
  if (lang === 'es' || lang === 'en' || lang === 'de' || lang === 'fr' || lang === 'nl' || lang === 'pt') {
    return lang;
  }
  return 'es';
}

/* -------------------------------------------------------------------------- */
/* 1. SOURCING GLOBAL — SIMULADOR DE OPTIMIZACIÓN DE COMPRAS (MOBILE-FIRST)    */
/* -------------------------------------------------------------------------- */
type PurchaseUnitId = 'units' | 'kg' | 'sqm' | 'liters' | 'pallet' | 'containers';
type PrecisionMode = 'standard' | 'milli';

interface UnitConfig {
  id: PurchaseUnitId;
  label: Record<LangCode, string>;
  shortUnit: Record<LangCode, string>;
  supportsPrecision: boolean;
  standardPrecisionLabel?: Record<LangCode, string>;
  milliPrecisionLabel?: Record<LangCode, string>;
  milliShortUnit?: Record<LangCode, string>;
  defaultPrice: number;
  defaultOptimization: number;
  defaultVolume: number;
  priceMaxSlider: number;
  priceStepStandard: number;
  priceStepMilli: number;
  volMinSlider: number;
  volMaxSlider: number;
  volStepStandard: number;
  volStepMilli: number;
  originRoute: Record<LangCode, string>;
}

const PURCHASE_UNITS: UnitConfig[] = [
  {
    id: 'units',
    label: {
      es: 'Unidades / Piezas',
      en: 'Units / Pieces',
      de: 'Stück / Einheiten',
      fr: 'Unités / Pièces',
      nl: 'Stuks / Eenheden',
      pt: 'Unidades / Peças',
    },
    shortUnit: { es: 'uds', en: 'pcs', de: 'Stk', fr: 'pcs', nl: 'st', pt: 'un' },
    supportsPrecision: false,
    defaultPrice: 14.5,
    defaultOptimization: 48,
    defaultVolume: 2500,
    priceMaxSlider: 150,
    priceStepStandard: 0.5,
    priceStepMilli: 0.01,
    volMinSlider: 100,
    volMaxSlider: 25000,
    volStepStandard: 100,
    volStepMilli: 1,
    originRoute: {
      es: 'Directo Fábrica · Unidades',
      en: 'Direct Factory · Pieces',
      de: 'Direkt ab Werk · Stück',
      fr: 'Direct Usine · Pièces',
      nl: 'Direct Fabriek · Stuks',
      pt: 'Direto Fábrica · Peças',
    },
  },
  {
    id: 'kg',
    label: {
      es: 'Kilogramos',
      en: 'Kilograms',
      de: 'Kilogramm',
      fr: 'Kilogrammes',
      nl: 'Kilogram',
      pt: 'Quilogramas',
    },
    shortUnit: { es: 'kg', en: 'kg', de: 'kg', fr: 'kg', nl: 'kg', pt: 'kg' },
    supportsPrecision: true,
    standardPrecisionLabel: {
      es: 'kg (0.00)',
      en: 'kg (0.00)',
      de: 'kg (0.00)',
      fr: 'kg (0.00)',
      nl: 'kg (0.00)',
      pt: 'kg (0.00)',
    },
    milliPrecisionLabel: {
      es: '0.000 kg (gramos)',
      en: '0.000 kg (grams)',
      de: '0.000 kg (Gramm)',
      fr: '0.000 kg (grammes)',
      nl: '0.000 kg (gram)',
      pt: '0.000 kg (gramas)',
    },
    milliShortUnit: { es: 'kg (g)', en: 'kg (g)', de: 'kg (g)', fr: 'kg (g)', nl: 'kg (g)', pt: 'kg (g)' },
    defaultPrice: 4.8,
    defaultOptimization: 42,
    defaultVolume: 6000,
    priceMaxSlider: 50,
    priceStepStandard: 0.25,
    priceStepMilli: 0.005,
    volMinSlider: 10,
    volMaxSlider: 30000,
    volStepStandard: 100,
    volStepMilli: 0.05,
    originRoute: {
      es: 'Granel / Materia Prima (kg / g)',
      en: 'Bulk / Raw Material (kg / g)',
      de: 'Rohmaterial (kg / g)',
      fr: 'Matière Première (kg / g)',
      nl: 'Grondstof (kg / g)',
      pt: 'Matéria-Prima (kg / g)',
    },
  },
  {
    id: 'sqm',
    label: {
      es: 'Metros cuadrados',
      en: 'Square meters',
      de: 'Quadratmeter',
      fr: 'Mètres carrés',
      nl: 'Vierkante meter',
      pt: 'Metros quadrados',
    },
    shortUnit: { es: 'm²', en: 'm²', de: 'm²', fr: 'm²', nl: 'm²', pt: 'm²' },
    supportsPrecision: true,
    standardPrecisionLabel: {
      es: 'm² (0.00)',
      en: 'm² (0.00)',
      de: 'm² (0.00)',
      fr: 'm² (0.00)',
      nl: 'm² (0.00)',
      pt: 'm² (0.00)',
    },
    milliPrecisionLabel: {
      es: '0.000 m² (milésimas / cm)',
      en: '0.000 m² (thousandths / cm)',
      de: '0.000 m² (Tausendstel / cm)',
      fr: '0.000 m² (millièmes / cm)',
      nl: '0.000 m² (duizendsten / cm)',
      pt: '0.000 m² (milésimos / cm)',
    },
    milliShortUnit: { es: 'm² (cm)', en: 'm² (cm)', de: 'm² (cm)', fr: 'm² (cm)', nl: 'm² (cm)', pt: 'm² (cm)' },
    defaultPrice: 12.5,
    defaultOptimization: 55,
    defaultVolume: 4500,
    priceMaxSlider: 80,
    priceStepStandard: 0.5,
    priceStepMilli: 0.005,
    volMinSlider: 10,
    volMaxSlider: 20000,
    volStepStandard: 100,
    volStepMilli: 0.05,
    originRoute: {
      es: 'Superficies / Láminas (m² / cm)',
      en: 'Surfaces / Sheets (m² / cm)',
      de: 'Flächen / Platten (m² / cm)',
      fr: 'Surfaces / Panneaux (m² / cm)',
      nl: 'Oppervlakken / Platen (m² / cm)',
      pt: 'Superfícies / Chapas (m² / cm)',
    },
  },
  {
    id: 'liters',
    label: {
      es: 'Litros',
      en: 'Liters',
      de: 'Liter',
      fr: 'Litres',
      nl: 'Liters',
      pt: 'Litros',
    },
    shortUnit: { es: 'L', en: 'L', de: 'L', fr: 'L', nl: 'L', pt: 'L' },
    supportsPrecision: true,
    standardPrecisionLabel: {
      es: 'L (0.00)',
      en: 'L (0.00)',
      de: 'L (0.00)',
      fr: 'L (0.00)',
      nl: 'L (0.00)',
      pt: 'L (0.00)',
    },
    milliPrecisionLabel: {
      es: '0.000 L (milésimas / ml)',
      en: '0.000 L (thousandths / ml)',
      de: '0.000 L (Tausendstel / ml)',
      fr: '0.000 L (millièmes / ml)',
      nl: '0.000 L (duizendsten / ml)',
      pt: '0.000 L (milésimos / ml)',
    },
    milliShortUnit: { es: 'L (ml)', en: 'L (ml)', de: 'L (ml)', fr: 'L (ml)', nl: 'L (ml)', pt: 'L (ml)' },
    defaultPrice: 3.6,
    defaultOptimization: 40,
    defaultVolume: 8000,
    priceMaxSlider: 45,
    priceStepStandard: 0.2,
    priceStepMilli: 0.005,
    volMinSlider: 10,
    volMaxSlider: 30000,
    volStepStandard: 100,
    volStepMilli: 0.05,
    originRoute: {
      es: 'Líquidos / Químicos (L / ml)',
      en: 'Liquids / Chemicals (L / ml)',
      de: 'Flüssigkeiten (L / ml)',
      fr: 'Liquides / Fluides (L / ml)',
      nl: 'Vloeistoffen (L / ml)',
      pt: 'Líquidos / Fluidos (L / ml)',
    },
  },
  {
    id: 'pallet',
    label: {
      es: 'Pallet',
      en: 'Pallet',
      de: 'Palette',
      fr: 'Palette',
      nl: 'Pallet',
      pt: 'Palete',
    },
    shortUnit: { es: 'pallets', en: 'pallets', de: 'Pal.', fr: 'pal.', nl: 'pallets', pt: 'paletes' },
    supportsPrecision: false,
    defaultPrice: 460,
    defaultOptimization: 45,
    defaultVolume: 80,
    priceMaxSlider: 2500,
    priceStepStandard: 10,
    priceStepMilli: 1,
    volMinSlider: 1,
    volMaxSlider: 500,
    volStepStandard: 2,
    volStepMilli: 1,
    originRoute: {
      es: 'Logística Paletizada (LCL / FTL)',
      en: 'Palletized Logistics (LCL / FTL)',
      de: 'Paletten-Logistik (LCL / FTL)',
      fr: 'Logistique Palettisée (LCL / FTL)',
      nl: 'Palletlogistiek (LCL / FTL)',
      pt: 'Logística Paletizada (LCL / FTL)',
    },
  },
  {
    id: 'containers',
    label: {
      es: 'Contenedores',
      en: 'Containers',
      de: 'Container',
      fr: 'Conteneurs',
      nl: 'Containers',
      pt: 'Contêineres',
    },
    shortUnit: { es: 'FCL', en: 'FCL', de: 'FCL', fr: 'FCL', nl: 'FCL', pt: 'FCL' },
    supportsPrecision: false,
    defaultPrice: 18500,
    defaultOptimization: 52,
    defaultVolume: 12,
    priceMaxSlider: 60000,
    priceStepStandard: 250,
    priceStepMilli: 50,
    volMinSlider: 1,
    volMaxSlider: 60,
    volStepStandard: 1,
    volStepMilli: 1,
    originRoute: {
      es: 'Carga Completa 40ft HC (FCL)',
      en: 'Full Container Load 40ft HC (FCL)',
      de: 'Komplettladung 40ft HC (FCL)',
      fr: 'Conteneur Complet 40ft HC (FCL)',
      nl: 'Volle Container 40ft HC (FCL)',
      pt: 'Contêiner Completo 40ft HC (FCL)',
    },
  },
];

const SOURCING_COPY: Record<
  LangCode,
  {
    title: string;
    productFieldLabel: string;
    productPlaceholder: string;
    unitSelectorLabel: string;
    precisionLabel: string;
    currentPriceLabel: string;
    optimizationLabel: string;
    volumeLabel: string;
    optimizedUnit: string;
    optimizedSub: string;
    unitSaving: string;
    vsActualSub: string;
    totalSaving: string;
    totalSavingSub: string;
    termsGate: string;
    termsSub: string;
    barCurrent: string;
    barOptimized: string;
    markupNote: string;
    decreaseAria: string;
    increaseAria: string;
  }
> = {
  es: {
    title: 'Simulador de Optimización de Compras: Actual vs. Directo Fábrica',
    productFieldLabel: 'Producto o Material',
    productPlaceholder: 'Ej: Tornillería M8, Polietileno, Cartón...',
    unitSelectorLabel: 'Unidad de compra',
    precisionLabel: 'Escala decimal:',
    currentPriceLabel: 'Precio actual (€)',
    optimizationLabel: 'Optimización (%)',
    volumeLabel: 'Volumen anual',
    optimizedUnit: 'Precio Optimizado',
    optimizedSub: 'directo fábrica',
    unitSaving: 'Ahorro Unitario',
    vsActualSub: 'vs precio actual',
    totalSaving: 'Ahorro Anual Est.',
    totalSavingSub: 'Margen neto recuperado',
    termsGate: 'Pago Blindado 30/70 B/L',
    termsSub: '30% anticipo · 70% B/L',
    barCurrent: 'Coste Actual (Intermediario / Proveedor actual)',
    barOptimized: 'Fábrica Directa Optimizada (Neto + Flete + PSI + TARIC)',
    markupNote: 'Puedes seleccionar la unidad de compra, activar precisión decimal y escribir o ajustar cualquier valor con las flechas.',
    decreaseAria: 'Disminuir valor',
    increaseAria: 'Aumentar valor',
  },
  en: {
    title: 'Purchase Optimization Simulator: Current vs. Direct Factory',
    productFieldLabel: 'Product or Material',
    productPlaceholder: 'E.g.: M8 Fasteners, Polyethylene, Packaging, Steel...',
    unitSelectorLabel: 'Purchase unit',
    precisionLabel: 'Decimal scale:',
    currentPriceLabel: 'Current price (€)',
    optimizationLabel: 'Cost optimization (%)',
    volumeLabel: 'Annual volume',
    optimizedUnit: 'Optimized Price',
    optimizedSub: 'direct factory',
    unitSaving: 'Unit Savings',
    vsActualSub: 'vs current price',
    totalSaving: 'Est. Annual Savings',
    totalSavingSub: 'Recovered net margin',
    termsGate: 'Protected 30/70 B/L Gate',
    termsSub: '30% deposit · 70% B/L',
    barCurrent: 'Current Cost (Current Supplier / Intermediary)',
    barOptimized: 'Optimized Direct Factory (Net + Freight + PSI + TARIC)',
    markupNote: 'Select your purchase unit, toggle decimal precision if needed, and type or adjust any value with the arrows.',
    decreaseAria: 'Decrease value',
    increaseAria: 'Increase value',
  },
  de: {
    title: 'Einkaufs-Optimierungsrechner: Aktuell vs. Direkt ab Werk',
    productFieldLabel: 'Produkt oder Material',
    productPlaceholder: 'Z. B.: M8-Schrauben, Polyethylen, Verpackung, Blech...',
    unitSelectorLabel: 'Einkaufseinheit',
    precisionLabel: 'Dezimalstufe:',
    currentPriceLabel: 'Aktueller Preis (€)',
    optimizationLabel: 'Kostenoptimierung (%)',
    volumeLabel: 'Jahresmenge',
    optimizedUnit: 'Optimierter Preis',
    optimizedSub: 'direkt ab Werk',
    unitSaving: 'Stückersparnis',
    vsActualSub: 'ggü. Ist-Preis',
    totalSaving: 'Jährliche Ersparnis',
    totalSavingSub: 'Gesicherte Nettomarge',
    termsGate: '30/70 B/L Schutz',
    termsSub: '30% Anzahlung · 70% B/L',
    barCurrent: 'Aktuelle Kosten (Händler / Bisheriger Lieferant)',
    barOptimized: 'Optimiert Direkt ab Werk (Netto + Fracht + PSI + TARIC)',
    markupNote: 'Einheit wählen, bei Bedarf Dezimalgenauigkeit aktivieren und Werte direkt eingeben oder per Pfeil anpassen.',
    decreaseAria: 'Wert verringern',
    increaseAria: 'Wert erhöhen',
  },
  fr: {
    title: 'Simulateur d’Optimisation Achats : Actuel vs. Direct Usine',
    productFieldLabel: 'Produit ou Matériau',
    productPlaceholder: 'Ex : Visserie M8, Polyéthylène, Carton, Profilés...',
    unitSelectorLabel: 'Unité d’achat',
    precisionLabel: 'Précision :',
    currentPriceLabel: 'Prix actuel (€)',
    optimizationLabel: 'Optimisation (%)',
    volumeLabel: 'Volume annuel',
    optimizedUnit: 'Prix Optimisé',
    optimizedSub: 'direct usine',
    unitSaving: 'Gain Unitaire',
    vsActualSub: 'vs prix actuel',
    totalSaving: 'Économie Annuelle',
    totalSavingSub: 'Marge nette récupérée',
    termsGate: 'Contrat Sécurisé 30/70 B/L',
    termsSub: '30% acompte · 70% B/L',
    barCurrent: 'Coût Actuel (Fournisseur / Distributeur actuel)',
    barOptimized: 'Direct Usine Optimisé (Net + Fret + PSI + TARIC)',
    markupNote: 'Choisissez votre unité d’achat, ajustez la précision décimale si nécessaire et saisissez ou modifiez via les flèches.',
    decreaseAria: 'Diminuer la valeur',
    increaseAria: 'Augmenter la valeur',
  },
  nl: {
    title: 'Inkoopoptimalisatie Simulator: Huidige Prijs vs. Direct Fabriek',
    productFieldLabel: 'Product of Materiaal',
    productPlaceholder: 'Bijv.: M8-bevestiging, Polyethyleen, Verpakking, Staal...',
    unitSelectorLabel: 'Inkoopeenheid',
    precisionLabel: 'Decimale schaal:',
    currentPriceLabel: 'Huidige prijs (€)',
    optimizationLabel: 'Optimalisatie (%)',
    volumeLabel: 'Jaarvolume',
    optimizedUnit: 'Geoptimaliseerde Prijs',
    optimizedSub: 'direct fabriek',
    unitSaving: 'Besparing per eenheid',
    vsActualSub: 't.o.v. huidige prijs',
    totalSaving: 'Jaarbesparing (Est.)',
    totalSavingSub: 'Herwonnen nettomarge',
    termsGate: 'Beschermde 30/70 B/L',
    termsSub: '30% aanbetaling · 70% B/L',
    barCurrent: 'Huidige Kosten (Tussenhandel / Huidige leverancier)',
    barOptimized: 'Geoptimaliseerd Direct Fabriek (Netto + Vracht + PSI + TARIC)',
    markupNote: 'Kies de inkoopeenheid, schakel zo nodig decimaalprecisie in en typ een waarde of gebruik de pijltjes.',
    decreaseAria: 'Waarde verlagen',
    increaseAria: 'Waarde verhogen',
  },
  pt: {
    title: 'Simulador de Otimização de Compras: Atual vs. Direto de Fábrica',
    productFieldLabel: 'Produto ou Material',
    productPlaceholder: 'Ex.: Parafusos M8, Polietileno, Embalagem, Aço...',
    unitSelectorLabel: 'Unidade de compra',
    precisionLabel: 'Escala decimal:',
    currentPriceLabel: 'Preço atual (€)',
    optimizationLabel: 'Otimização (%)',
    volumeLabel: 'Volume anual',
    optimizedUnit: 'Preço Otimizado',
    optimizedSub: 'direto de fábrica',
    unitSaving: 'Economia Unitária',
    vsActualSub: 'vs preço atual',
    totalSaving: 'Economia Anual Est.',
    totalSavingSub: 'Margem líquida recuperada',
    termsGate: 'Pagamento Protegido 30/70 B/L',
    termsSub: '30% sinal · 70% B/L',
    barCurrent: 'Custo Atual (Distribuidor / Fornecedor atual)',
    barOptimized: 'Direto de Fábrica Otimizado (Líquido + Frete + PSI + TARIC)',
    markupNote: 'Selecione a unidade de compra, ajuste a precisão decimal se necessário e digite ou mova com as setas.',
    decreaseAria: 'Diminuir valor',
    increaseAria: 'Aumentar valor',
  },
};

function roundPrecision(val: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
}

interface MetricStepperProps {
  label: string;
  unitBadge: string;
  value: number;
  decimals: number;
  min: number;
  sliderMax: number;
  step: number;
  accentClass: string;
  textColorClass: string;
  decreaseAria: string;
  increaseAria: string;
  onChange: (next: number) => void;
}

function MetricStepperCard({
  label,
  unitBadge,
  value,
  decimals,
  min,
  sliderMax,
  step,
  accentClass,
  textColorClass,
  decreaseAria,
  increaseAria,
  onChange,
}: MetricStepperProps) {
  const formatVal = (v: number) => (decimals === 0 ? String(Math.round(v)) : v.toFixed(decimals));
  const [draft, setDraft] = useState<string>(() => formatVal(value));
  const isFocusedRef = useRef(false);

  useEffect(() => {
    if (!isFocusedRef.current) {
      setDraft(formatVal(value));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, decimals]);

  const applyDelta = (delta: number) => {
    const next = Math.max(min, roundPrecision(value + delta, Math.max(decimals, 3)));
    setDraft(formatVal(next));
    onChange(next);
  };

  return (
    <div className="space-y-2 p-3 rounded-xl bg-slate-900/80 border border-white/5 min-w-0">
      <div className="flex items-center justify-between gap-1.5 text-[11px] text-slate-400">
        <span className="truncate font-medium">{label}</span>
        <span className="text-[10px] font-mono text-slate-500 shrink-0">{unitBadge}</span>
      </div>

      {/* Tactile Stepper Row: Arrow Left + Editable Input + Arrow Right */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => applyDelta(-step)}
          aria-label={`${decreaseAria}: ${label}`}
          className="h-10 w-10 sm:h-8 sm:w-8 shrink-0 rounded-lg bg-slate-950 border border-white/10 text-slate-300 hover:text-white hover:border-sky-400/50 active:scale-95 flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="relative flex-1 min-w-0">
          <input
            type="text"
            inputMode="decimal"
            aria-label={label}
            value={draft}
            onFocus={() => {
              isFocusedRef.current = true;
            }}
            onChange={(e) => {
              const raw = e.target.value;
              setDraft(raw);
              const parsed = parseFloat(raw.replace(',', '.'));
              if (!Number.isNaN(parsed) && parsed >= min) {
                onChange(parsed);
              }
            }}
            onBlur={() => {
              isFocusedRef.current = false;
              const parsed = parseFloat(draft.replace(',', '.'));
              if (Number.isNaN(parsed) || parsed < min) {
                setDraft(formatVal(value));
              } else {
                const cleaned = Math.max(min, roundPrecision(parsed, Math.max(decimals, 3)));
                onChange(cleaned);
                setDraft(formatVal(cleaned));
              }
            }}
            className={`w-full h-10 sm:h-8 px-2 rounded-lg bg-slate-950 border border-white/10 focus:border-sky-400/70 focus:outline-none text-center font-mono text-sm sm:text-xs font-bold tabular-nums ${textColorClass}`}
          />
        </div>

        <button
          type="button"
          onClick={() => applyDelta(step)}
          aria-label={`${increaseAria}: ${label}`}
          className="h-10 w-10 sm:h-8 sm:w-8 shrink-0 rounded-lg bg-slate-950 border border-white/10 text-slate-300 hover:text-white hover:border-sky-400/50 active:scale-95 flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Synced Range Slider */}
      <input
        type="range"
        min={min}
        max={Math.max(sliderMax, value)}
        step={step}
        value={value}
        onChange={(e) => {
          const next = Number(e.target.value);
          setDraft(formatVal(next));
          onChange(next);
        }}
        className={`w-full cursor-pointer ${accentClass}`}
      />
    </div>
  );
}

export function SourcingComparatorWidget({ lang }: { lang?: string }) {
  const lc = resolveLang(lang);
  const copy = SOURCING_COPY[lc];
  const [materialName, setMaterialName] = useState('');
  const [unitIdx, setUnitIdx] = useState(0);
  const [precisionMode, setPrecisionMode] = useState<PrecisionMode>('standard');
  const [currentPrice, setCurrentPrice] = useState(PURCHASE_UNITS[0].defaultPrice);
  const [optimizationPct, setOptimizationPct] = useState(PURCHASE_UNITS[0].defaultOptimization);
  const [volume, setVolume] = useState(PURCHASE_UNITS[0].defaultVolume);

  const activeUnit = PURCHASE_UNITS[unitIdx];
  const isMilli = activeUnit.supportsPrecision && precisionMode === 'milli';
  const priceDecimals = isMilli ? 3 : 2;
  const volDecimals = isMilli ? 3 : 0;
  const displayUnit =
    isMilli && activeUnit.milliShortUnit ? activeUnit.milliShortUnit[lc] : activeUnit.shortUnit[lc];

  const selectUnit = (idx: number) => {
    const next = PURCHASE_UNITS[idx];
    setUnitIdx(idx);
    setPrecisionMode('standard');
    setCurrentPrice(next.defaultPrice);
    setOptimizationPct(next.defaultOptimization);
    setVolume(next.defaultVolume);
  };

  const priceStep = isMilli ? activeUnit.priceStepMilli : activeUnit.priceStepStandard;
  const volStep = isMilli ? activeUnit.volStepMilli : activeUnit.volStepStandard;

  const safeOpt = Math.max(0, Math.min(95, optimizationPct));
  const optimizedPrice = Math.max(0, roundPrecision(currentPrice * (1 - safeOpt / 100), priceDecimals));
  const unitSavings = Math.max(0, roundPrecision(currentPrice - optimizedPrice, priceDecimals));
  const totalSavings = Math.round(unitSavings * volume);
  const totalOptimized = Math.round(optimizedPrice * volume);
  const deposit30 = Math.round(totalOptimized * 0.3);
  const ratioPct =
    currentPrice > 0 ? Math.max(5, Math.min(100, Math.round((optimizedPrice / currentPrice) * 100))) : 100;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
          <TrendingDown className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>{copy.title}</span>
        </span>
        <span className="text-[10px] font-mono text-sky-400">{activeUnit.originRoute[lc]}</span>
      </div>

      {/* Product or Material Name Input + Purchase Unit Selector (Mobile-First) */}
      <div className="p-3 sm:p-3.5 rounded-xl bg-slate-950/70 border border-white/5 space-y-3">
        <label className="block space-y-1.5">
          <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
            <Package className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            {copy.productFieldLabel}
          </span>
          <input
            type="text"
            value={materialName}
            onChange={(e) => setMaterialName(e.target.value)}
            placeholder={copy.productPlaceholder}
            className="w-full min-h-[42px] sm:min-h-[36px] px-3 rounded-lg bg-slate-900 border border-white/10 focus:border-sky-400/70 focus:outline-none text-sm sm:text-xs text-white placeholder:text-slate-500"
          />
        </label>

        <div className="space-y-1.5">
          <div className="text-[11px] font-semibold text-slate-300">{copy.unitSelectorLabel}:</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {PURCHASE_UNITS.map((u, idx) => {
              const isSelected = unitIdx === idx;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => selectUnit(idx)}
                  className={`min-h-[44px] sm:min-h-[38px] px-2.5 py-2 rounded-lg text-xs sm:text-[11px] font-medium text-left transition-all cursor-pointer border flex items-center justify-between gap-1.5 ${
                    isSelected
                      ? 'bg-sky-500/20 border-sky-400/60 text-white shadow-sm'
                      : 'bg-slate-900/70 border-white/5 text-slate-400 hover:text-slate-200 hover:border-white/15'
                  }`}
                >
                  <span className="font-semibold leading-tight">{u.label[lc]}</span>
                  <span
                    className={`text-[10px] font-mono shrink-0 ${
                      isSelected ? 'text-emerald-300' : 'text-slate-500'
                    }`}
                  >
                    {u.shortUnit[lc]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-unit / Decimal Precision Selector (for kg, m², Liters) */}
        {activeUnit.supportsPrecision && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/5">
            <span className="text-[11px] text-slate-400">{copy.precisionLabel}</span>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setPrecisionMode('standard')}
                className={`px-2.5 py-1.5 sm:py-1 rounded-md text-[11px] font-mono transition-all cursor-pointer border ${
                  precisionMode === 'standard'
                    ? 'bg-sky-500/20 border-sky-400/60 text-white font-semibold'
                    : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {activeUnit.standardPrecisionLabel?.[lc]}
              </button>
              <button
                type="button"
                onClick={() => setPrecisionMode('milli')}
                className={`px-2.5 py-1.5 sm:py-1 rounded-md text-[11px] font-mono transition-all cursor-pointer border ${
                  precisionMode === 'milli'
                    ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200 font-semibold'
                    : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {activeUnit.milliPrecisionLabel?.[lc]}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Hybrid Controls (Editable Input + Left/Right Arrows + Slider) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-white/5">
        <MetricStepperCard
          label={copy.currentPriceLabel}
          unitBadge={`€ / ${displayUnit}`}
          value={currentPrice}
          decimals={priceDecimals}
          min={isMilli ? 0.001 : 0.01}
          sliderMax={activeUnit.priceMaxSlider}
          step={priceStep}
          accentClass="accent-sky-400"
          textColorClass="text-white"
          decreaseAria={copy.decreaseAria}
          increaseAria={copy.increaseAria}
          onChange={setCurrentPrice}
        />

        <MetricStepperCard
          label={copy.optimizationLabel}
          unitBadge="%"
          value={safeOpt}
          decimals={0}
          min={0}
          sliderMax={85}
          step={1}
          accentClass="accent-emerald-400"
          textColorClass="text-emerald-400"
          decreaseAria={copy.decreaseAria}
          increaseAria={copy.increaseAria}
          onChange={(v) => setOptimizationPct(Math.min(95, Math.max(0, Math.round(v))))}
        />

        <MetricStepperCard
          label={copy.volumeLabel}
          unitBadge={displayUnit}
          value={volume}
          decimals={volDecimals}
          min={isMilli ? 0.001 : 1}
          sliderMax={activeUnit.volMaxSlider}
          step={volStep}
          accentClass="accent-blue-400"
          textColorClass="text-sky-300"
          decreaseAria={copy.decreaseAria}
          increaseAria={copy.increaseAria}
          onChange={setVolume}
        />
      </div>

      {/* Live Output KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 min-w-0">
          <div className="text-[11px] text-slate-400 leading-tight">{copy.optimizedUnit}</div>
          <div className="text-base sm:text-lg font-bold font-mono tabular-nums text-sky-400 mt-0.5 break-all">
            €{optimizedPrice.toFixed(priceDecimals)}
          </div>
          <div className="text-[10px] text-slate-500 leading-tight">
            /{displayUnit} · {copy.optimizedSub}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 min-w-0">
          <div className="text-[11px] text-slate-400 leading-tight">{copy.unitSaving}</div>
          <div className="text-base sm:text-lg font-bold font-mono tabular-nums text-emerald-400 mt-0.5 break-all">
            €{unitSavings.toFixed(priceDecimals)}
          </div>
          <div className="text-[10px] text-emerald-400/80 leading-tight">
            -{safeOpt}% {copy.vsActualSub}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-emerald-500/20 min-w-0">
          <div className="text-[11px] text-slate-400 leading-tight">{copy.totalSaving}</div>
          <div className="text-base sm:text-lg font-bold font-mono tabular-nums text-white mt-0.5 break-all">
            €{totalSavings.toLocaleString()}
          </div>
          <div className="text-[10px] text-emerald-400 leading-tight">{copy.totalSavingSub}</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 min-w-0">
          <div className="text-[11px] text-slate-400 leading-tight">{copy.termsGate}</div>
          <div className="text-sm sm:text-base font-bold font-mono tabular-nums text-purple-300 mt-1 break-all">
            €{deposit30.toLocaleString()}
          </div>
          <div className="text-[10px] text-slate-500 leading-tight">{copy.termsSub}</div>
        </div>
      </div>

      {/* Live Comparison Bars */}
      <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/5 space-y-2.5">
        <div>
          <div className="flex flex-wrap justify-between gap-1 text-[11px] text-slate-400 mb-1">
            <span>
              {materialName.trim() ? `${materialName.trim()} · ` : ''}
              {copy.barCurrent}
            </span>
            <span className="font-mono text-red-300 shrink-0">
              €{currentPrice.toFixed(priceDecimals)}/{displayUnit}
            </span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div className="bg-red-400/85 h-full rounded-full transition-all duration-300" style={{ width: '100%' }} />
          </div>
        </div>

        <div>
          <div className="flex flex-wrap justify-between gap-1 text-[11px] text-slate-300 mb-1">
            <span className="text-sky-300 font-medium">{copy.barOptimized}</span>
            <span className="font-mono text-emerald-400 font-semibold shrink-0">
              €{optimizedPrice.toFixed(priceDecimals)}/{displayUnit} ({ratioPct}%)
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
/* 3. OPTIMIZACIÓN OPERATIVA — CALCULADORA DE COSTE DE MÁQUINA / PLANTA PARADA */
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
    barRecovered: 'Capital anual recuperado con Optimización Operativa + DMAIC/8D',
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
    barRecovered: 'Annual capital recovered via Operational Optimization + DMAIC/8D',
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
    barRecovered: 'Jährlich zurückgewonnene Marge (Operative Optimierung + DMAIC)',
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
    barRecovered: 'Marge annuelle récupérée (Optimisation Opérationnelle + DMAIC/8D)',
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
    barRecovered: 'Jaarlijks herwonnen marge (Operationele Optimalisatie + DMAIC/8D)',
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
    barRecovered: 'Margem anual recuperada (Otimização Operacional + DMAIC/8D)',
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
