'use client';

import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import {
    LuRuler, LuWeight, LuBeaker, LuSquare, LuGauge, LuClock, LuThermometer,
    LuHardDrive, LuCompass, LuZap, LuPower, LuFuel, LuTriangle,
    LuArrowLeft, LuSearch, LuStar, LuChevronDown, LuArrowLeftRight
} from 'react-icons/lu';
import styles from './UnitConverter.module.css';

interface UnitDef {
    id: string;
    label: string;
    factor: number;
}

interface UnitCategory {
    name: string;
    icon: React.ReactNode;
    units: UnitDef[];
}

/* ================= CATEGORIES ================= */
const categories: UnitCategory[] = [
    {
        name: 'Length',
        icon: <LuRuler size={16} />,
        units: [
            { id: 'mm', label: 'Millimeters (mm)', factor: 0.001 },
            { id: 'cm', label: 'Centimeters (cm)', factor: 0.01 },
            { id: 'dm', label: 'Decimeters (dm)', factor: 0.1 },
            { id: 'm', label: 'Meters (m)', factor: 1 },
            { id: 'km', label: 'Kilometers (km)', factor: 1000 },
            { id: 'in', label: 'Inches (in)', factor: 0.0254 },
            { id: 'ft', label: 'Feet (ft)', factor: 0.3048 },
            { id: 'yd', label: 'Yards (yd)', factor: 0.9144 },
            { id: 'mi', label: 'Miles (mi)', factor: 1609.344 },
            { id: 'nmi', label: 'Nautical Miles (nmi)', factor: 1852 },
            { id: 'µm', label: 'Micrometers (µm)', factor: 0.000001 },
            { id: 'nm_len', label: 'Nanometers (nm)', factor: 1e-9 },
        ],
    },
    {
        name: 'Weight',
        icon: <LuWeight size={16} />,
        units: [
            { id: 'mg', label: 'Milligrams (mg)', factor: 0.000001 },
            { id: 'g', label: 'Grams (g)', factor: 0.001 },
            { id: 'kg', label: 'Kilograms (kg)', factor: 1 },
            { id: 't', label: 'Metric Tons (t)', factor: 1000 },
            { id: 'oz', label: 'Ounces (oz)', factor: 0.028349523125 },
            { id: 'lb', label: 'Pounds (lb)', factor: 0.45359237 },
            { id: 'st', label: 'Stones (st)', factor: 6.35029318 },
            { id: 'ust', label: 'US Tons (short)', factor: 907.18474 },
            { id: 'lt', label: 'Imperial Tons (long)', factor: 1016.0469088 },
            { id: 'ct', label: 'Carats (ct)', factor: 0.0002 },
            { id: 'µg', label: 'Micrograms (µg)', factor: 1e-9 },
        ],
    },
    {
        name: 'Volume',
        icon: <LuBeaker size={16} />,
        units: [
            { id: 'ml', label: 'Milliliters (mL)', factor: 0.001 },
            { id: 'cl', label: 'Centiliters (cL)', factor: 0.01 },
            { id: 'dl', label: 'Deciliters (dL)', factor: 0.1 },
            { id: 'l', label: 'Liters (L)', factor: 1 },
            { id: 'm3', label: 'Cubic Meters (m³)', factor: 1000 },
            { id: 'cm3', label: 'Cubic Centimeters (cm³)', factor: 0.001 },
            { id: 'gal_us', label: 'US Gallons', factor: 3.785411784 },
            { id: 'gal_uk', label: 'Imperial Gallons', factor: 4.54609 },
            { id: 'qt_us', label: 'US Quarts (qt)', factor: 0.946352946 },
            { id: 'qt_uk', label: 'Imperial Quarts (qt)', factor: 1.1365225 },
            { id: 'pt_us', label: 'US Pints (pt)', factor: 0.473176473 },
            { id: 'pt_uk', label: 'Imperial Pints (pt)', factor: 0.56826125 },
            { id: 'cup', label: 'US Cups', factor: 0.2365882365 },
            { id: 'fl_oz_us', label: 'US Fluid Ounces (fl oz)', factor: 0.0295735296 },
            { id: 'fl_oz_uk', label: 'Imperial Fluid Ounces', factor: 0.0284130625 },
            { id: 'tbsp', label: 'Tablespoons (tbsp)', factor: 0.0147867648 },
            { id: 'tsp', label: 'Teaspoons (tsp)', factor: 0.0049289216 },
            { id: 'bbl', label: 'Barrels - oil (bbl)', factor: 158.987295 },
        ],
    },
    {
        name: 'Area',
        icon: <LuSquare size={16} />,
        units: [
            { id: 'mm2', label: 'Square Millimeters (mm²)', factor: 0.000001 },
            { id: 'cm2', label: 'Square Centimeters (cm²)', factor: 0.0001 },
            { id: 'm2', label: 'Square Meters (m²)', factor: 1 },
            { id: 'km2', label: 'Square Kilometers (km²)', factor: 1000000 },
            { id: 'ha', label: 'Hectares (ha)', factor: 10000 },
            { id: 'ac', label: 'Acres (ac)', factor: 4046.8564224 },
            { id: 'in2', label: 'Square Inches (in²)', factor: 0.00064516 },
            { id: 'ft2', label: 'Square Feet (ft²)', factor: 0.09290304 },
            { id: 'yd2', label: 'Square Yards (yd²)', factor: 0.83612736 },
            { id: 'mi2', label: 'Square Miles (mi²)', factor: 2589988.110336 },
        ],
    },
    {
        name: 'Speed',
        icon: <LuGauge size={16} />,
        units: [
            { id: 'ms_speed', label: 'Meters/second (m/s)', factor: 1 },
            { id: 'kmh', label: 'Kilometers/hour (km/h)', factor: 0.277778 },
            { id: 'mph', label: 'Miles/hour (mph)', factor: 0.44704 },
            { id: 'kn', label: 'Knots (kn)', factor: 0.514444 },
            { id: 'fts', label: 'Feet/second (ft/s)', factor: 0.3048 },
            { id: 'mach', label: 'Mach', factor: 343 },
        ],
    },
    {
        name: 'Time',
        icon: <LuClock size={16} />,
        units: [
            { id: 'ns', label: 'Nanoseconds (ns)', factor: 1e-9 },
            { id: 'µs_time', label: 'Microseconds (µs)', factor: 0.000001 },
            { id: 'ms_time', label: 'Milliseconds (ms)', factor: 0.001 },
            { id: 's', label: 'Seconds (s)', factor: 1 },
            { id: 'min', label: 'Minutes (min)', factor: 60 },
            { id: 'h', label: 'Hours (h)', factor: 3600 },
            { id: 'd', label: 'Days (d)', factor: 86400 },
            { id: 'wk', label: 'Weeks (wk)', factor: 604800 },
            { id: 'mo', label: 'Months (avg)', factor: 2629746 },
            { id: 'yr', label: 'Years (yr)', factor: 31556952 },
        ],
    },
    {
        name: 'Data',
        icon: <LuHardDrive size={16} />,
        units: [
            { id: 'bit', label: 'Bits (b)', factor: 1 },
            { id: 'byte', label: 'Bytes (B)', factor: 8 },
            { id: 'kb', label: 'Kilobytes (KB)', factor: 8000 },
            { id: 'kib', label: 'Kibibytes (KiB)', factor: 8192 },
            { id: 'mb_data', label: 'Megabytes (MB)', factor: 8000000 },
            { id: 'mib', label: 'Mebibytes (MiB)', factor: 8388608 },
            { id: 'gb', label: 'Gigabytes (GB)', factor: 8e9 },
            { id: 'gib', label: 'Gibibytes (GiB)', factor: 8589934592 },
            { id: 'tb', label: 'Terabytes (TB)', factor: 8e12 },
            { id: 'tib', label: 'Tebibytes (TiB)', factor: 8796093022208 },
            { id: 'pb', label: 'Petabytes (PB)', factor: 8e15 },
        ],
    },
    {
        name: 'Pressure',
        icon: <LuCompass size={16} />,
        units: [
            { id: 'pa', label: 'Pascals (Pa)', factor: 1 },
            { id: 'hpa', label: 'Hectopascals (hPa)', factor: 100 },
            { id: 'kpa', label: 'Kilopascals (kPa)', factor: 1000 },
            { id: 'mpa_pres', label: 'Megapascals (MPa)', factor: 1000000 },
            { id: 'bar', label: 'Bar', factor: 100000 },
            { id: 'mbar', label: 'Millibar', factor: 100 },
            { id: 'atm', label: 'Atmospheres (atm)', factor: 101325 },
            { id: 'psi', label: 'PSI', factor: 6894.76 },
            { id: 'mmhg', label: 'mmHg (Torr)', factor: 133.322 },
            { id: 'inhg', label: 'Inches of Mercury (inHg)', factor: 3386.39 },
        ],
    },
    {
        name: 'Energy',
        icon: <LuZap size={16} />,
        units: [
            { id: 'j', label: 'Joules (J)', factor: 1 },
            { id: 'kj', label: 'Kilojoules (kJ)', factor: 1000 },
            { id: 'cal', label: 'Calories (cal)', factor: 4.184 },
            { id: 'kcal', label: 'Kilocalories (kcal)', factor: 4184 },
            { id: 'wh', label: 'Watt-hours (Wh)', factor: 3600 },
            { id: 'kwh', label: 'Kilowatt-hours (kWh)', factor: 3600000 },
            { id: 'ev', label: 'Electron Volts (eV)', factor: 1.602176634e-19 },
            { id: 'btu', label: 'BTU', factor: 1055.06 },
            { id: 'ft_lbf', label: 'Foot-pounds (ft·lbf)', factor: 1.35582 },
        ],
    },
    {
        name: 'Power',
        icon: <LuPower size={16} />,
        units: [
            { id: 'w', label: 'Watts (W)', factor: 1 },
            { id: 'mw_pow', label: 'Milliwatts (mW)', factor: 0.001 },
            { id: 'kw', label: 'Kilowatts (kW)', factor: 1000 },
            { id: 'mw_mega', label: 'Megawatts (MW)', factor: 1000000 },
            { id: 'hp', label: 'Horsepower (hp)', factor: 745.7 },
            { id: 'btu_h', label: 'BTU/hour', factor: 0.29307107 },
        ],
    },
    {
        name: 'Fuel',
        icon: <LuFuel size={16} />,
        units: [
            { id: 'km_l', label: 'km per liter (km/L)', factor: 1 },
            { id: 'mpg_us', label: 'Miles/gallon US (mpg)', factor: 0.425144 },
            { id: 'mpg_uk', label: 'Miles/gallon UK', factor: 0.354006 },
            { id: 'l_100km', label: 'Liters/100km (L/100km)', factor: -1 },
        ],
    },
    {
        name: 'Angle',
        icon: <LuTriangle size={16} />,
        units: [
            { id: 'deg', label: 'Degrees (°)', factor: 1 },
            { id: 'rad', label: 'Radians (rad)', factor: 57.2957795131 },
            { id: 'grad', label: 'Gradians (gon)', factor: 0.9 },
            { id: 'arcmin', label: 'Arcminutes (\')', factor: 1 / 60 },
            { id: 'arcsec', label: 'Arcseconds (")', factor: 1 / 3600 },
            { id: 'rev', label: 'Revolutions', factor: 360 },
        ],
    },
];

const temperatureCategory = {
    name: 'Temp',
    icon: <LuThermometer size={16} />,
    units: [
        { id: 'c', label: 'Celsius (°C)', factor: 0 },
        { id: 'f', label: 'Fahrenheit (°F)', factor: 0 },
        { id: 'k', label: 'Kelvin (K)', factor: 0 },
        { id: 'r', label: 'Rankine (°R)', factor: 0 },
    ],
};

function convertTemperature(value: number, from: string, to: string): number {
    let celsius: number;
    switch (from) {
        case 'c': celsius = value; break;
        case 'f': celsius = (value - 32) * 5 / 9; break;
        case 'k': celsius = value - 273.15; break;
        case 'r': celsius = (value - 491.67) * 5 / 9; break;
        default: celsius = value;
    }
    switch (to) {
        case 'c': return celsius;
        case 'f': return celsius * 9 / 5 + 32;
        case 'k': return celsius + 273.15;
        case 'r': return (celsius + 273.15) * 9 / 5;
        default: return celsius;
    }
}

/* ================= SEARCHABLE SELECT ================= */
interface SearchableSelectProps {
    units: { id: string; label: string }[];
    value: string;
    onChange: (id: string) => void;
    favorites: string[];
    onToggleFavorite: (id: string) => void;
    id?: string;
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({
    units, value, onChange, favorites, onToggleFavorite, id,
}) => {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');
    const ref = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    useEffect(() => {
        if (open && inputRef.current) inputRef.current.focus();
    }, [open]);

    const filtered = useMemo(() => {
        const q = search.toLowerCase();
        const matched = units.filter(u => u.label.toLowerCase().includes(q) || u.id.toLowerCase().includes(q));
        return matched.sort((a, b) => {
            const aFav = favorites.includes(a.id) ? 0 : 1;
            const bFav = favorites.includes(b.id) ? 0 : 1;
            return aFav - bFav;
        });
    }, [units, search, favorites]);

    const selected = units.find(u => u.id === value);

    return (
        <div className={styles.searchSelect} ref={ref} id={id}>
            <button type="button" className={styles.selectTrigger} onClick={() => setOpen(!open)}>
                <span className={styles.selectValue}>{selected?.label || 'Select unit'}</span>
                <LuChevronDown size={14} className={`${styles.chevron} ${open ? styles.chevronUp : ''}`} />
            </button>
            {open && (
                <div className={styles.dropdown}>
                    <div className={styles.searchWrapper}>
                        <LuSearch size={14} />
                        <input ref={inputRef} type="text" className={styles.searchInput} placeholder="Search units..." value={search} onChange={(e) => setSearch(e.target.value)} />
                    </div>
                    <div className={styles.optionsList}>
                        {filtered.length === 0 && <div className={styles.noResults}>No units found</div>}
                        {filtered.map((u) => (
                            <div key={u.id} className={`${styles.option} ${u.id === value ? styles.optionActive : ''}`}>
                                <button type="button" className={styles.optionBtn} onClick={() => { onChange(u.id); setOpen(false); setSearch(''); }}>
                                    {u.label}
                                </button>
                                <button type="button" className={`${styles.favBtn} ${favorites.includes(u.id) ? styles.favActive : ''}`} onClick={(e) => { e.stopPropagation(); onToggleFavorite(u.id); }} title={favorites.includes(u.id) ? 'Remove favorite' : 'Add favorite'}>
                                    <LuStar size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

/* ================= MAIN COMPONENT ================= */
interface UnitConverterProps {
    onBack: () => void;
}

const UnitConverter: React.FC<UnitConverterProps> = ({ onBack }) => {
    const allCategoryNames = useMemo(() => ['Temp', ...categories.map(c => c.name)], []);
    const [activeCategoryName, setActiveCategoryName] = useState('Length');
    const [fromValue, setFromValue] = useState('1');
    const [fromUnit, setFromUnit] = useState('');
    const [toUnit, setToUnit] = useState('');
    const [favorites, setFavorites] = useState<string[]>([]);

    useEffect(() => {
        try {
            const stored = localStorage.getItem('converter-favorites');
            if (stored) setFavorites(JSON.parse(stored));
        } catch { /* ignore */ }
    }, []);

    const saveFavorites = (fav: string[]) => {
        setFavorites(fav);
        localStorage.setItem('converter-favorites', JSON.stringify(fav));
    };

    const toggleFavorite = (unitId: string) => {
        const next = favorites.includes(unitId) ? favorites.filter(f => f !== unitId) : [...favorites, unitId];
        saveFavorites(next);
    };

    const isTemperature = activeCategoryName === 'Temp';
    const activeCategory = isTemperature ? null : categories.find(c => c.name === activeCategoryName);
    const currentUnits = isTemperature ? temperatureCategory.units : (activeCategory?.units || []);
    const currentIcon = isTemperature ? temperatureCategory.icon : activeCategory?.icon;

    useEffect(() => {
        if (currentUnits.length >= 2) {
            setFromUnit(currentUnits[0].id);
            setToUnit(currentUnits[1].id);
        }
        setFromValue('1');
    }, [activeCategoryName]); // eslint-disable-line react-hooks/exhaustive-deps

    const result = useMemo(() => {
        const val = parseFloat(fromValue);
        if (isNaN(val) || !fromUnit || !toUnit) return '';
        if (isTemperature) return convertTemperature(val, fromUnit, toUnit);
        if (!activeCategory) return '';
        const from = activeCategory.units.find(u => u.id === fromUnit);
        const to = activeCategory.units.find(u => u.id === toUnit);
        if (!from || !to) return '';
        if (activeCategoryName === 'Fuel') {
            if (from.factor === -1 || to.factor === -1) {
                if (from.factor === -1 && to.factor === -1) return val;
                if (from.factor === -1) return (100 / val) / to.factor;
                return 100 / (val * from.factor);
            }
        }
        return (val * from.factor) / to.factor;
    }, [fromValue, fromUnit, toUnit, isTemperature, activeCategory, activeCategoryName]);

    const formattedResult = useMemo(() => {
        if (result === '' || result === undefined) return '—';
        const num = typeof result === 'number' ? result : parseFloat(String(result));
        if (isNaN(num)) return '—';
        if (Math.abs(num) >= 1e10 || (Math.abs(num) < 1e-6 && num !== 0)) return num.toExponential(6);
        return parseFloat(num.toFixed(8)).toString();
    }, [result]);

    const handleSwap = useCallback(() => { setFromUnit(toUnit); setToUnit(fromUnit); }, [fromUnit, toUnit]);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <button type="button" className={styles.backBtn} onClick={onBack} id="converter-back">
                    <LuArrowLeft size={18} /> Back to Dashboard
                </button>
                <div className={styles.titleGroup}>
                    <div className={styles.titleIcon}><LuArrowLeftRight size={22} /></div>
                    <div>
                        <h2 className={styles.title}>Unit Converter</h2>
                        <p className={styles.subtitle}>Convert between {allCategoryNames.length} categories</p>
                    </div>
                </div>
            </div>

            {/* Category Tabs - Wrap */}
            <div className={styles.categoryTabs}>
                {allCategoryNames.map((catName) => {
                    const cat = catName === 'Temp' ? temperatureCategory : categories.find(c => c.name === catName);
                    return (
                        <button key={catName} type="button" className={`${styles.categoryTab} ${activeCategoryName === catName ? styles.activeTab : ''}`} onClick={() => setActiveCategoryName(catName)}>
                            <span className={styles.tabIcon}>{cat?.icon}</span>
                            <span className={styles.tabLabel}>{catName}</span>
                        </button>
                    );
                })}
            </div>

            {/* Converter Panel */}
            <div className={styles.converterPanel}>
                <div className={styles.panelGlass} />
                <div className={styles.panelContent}>
                    <div className={styles.categoryHeader}>
                        <span className={styles.categoryIcon}>{currentIcon}</span>
                        <h3 className={styles.categoryName}>{activeCategoryName}</h3>
                    </div>

                    <div className={styles.unitRow}>
                        <label className={styles.unitLabel}>From</label>
                        <div className={styles.inputGroup}>
                            <input id="converter-input" type="number" className={styles.numberInput} value={fromValue} onChange={(e) => setFromValue(e.target.value)} placeholder="Enter value" />
                            <SearchableSelect id="converter-from-unit" units={currentUnits} value={fromUnit} onChange={setFromUnit} favorites={favorites} onToggleFavorite={toggleFavorite} />
                        </div>
                    </div>

                    <div className={styles.swapRow}>
                        <button type="button" className={styles.swapBtn} onClick={handleSwap} title="Swap units">
                            <LuArrowLeftRight size={18} />
                        </button>
                    </div>

                    <div className={styles.unitRow}>
                        <label className={styles.unitLabel}>To</label>
                        <div className={styles.inputGroup}>
                            <div className={styles.resultDisplay} id="converter-result">{formattedResult}</div>
                            <SearchableSelect id="converter-to-unit" units={currentUnits} value={toUnit} onChange={setToUnit} favorites={favorites} onToggleFavorite={toggleFavorite} />
                        </div>
                    </div>

                    <div className={styles.formulaHint}>
                        <span className={styles.formulaLabel}>
                            {fromValue || '1'} {currentUnits.find(u => u.id === fromUnit)?.label?.split('(')[0]?.trim() || ''} = <strong>{formattedResult}</strong> {currentUnits.find(u => u.id === toUnit)?.label?.split('(')[0]?.trim() || ''}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UnitConverter;
