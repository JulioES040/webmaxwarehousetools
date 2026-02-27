'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
    LuArrowLeft, LuCoffee, LuTimer, LuHistory,
    LuCircleCheck, LuBellRing, LuWaves, LuTrendingUp,
} from 'react-icons/lu';
import styles from './Productivity.module.css';

/* ──────────────────────────────────────────────
   CONSTANTS
   ────────────────────────────────────────────── */
const WORK_START = 8 * 60;
const WORK_END = 17 * 60;
const BREAK_BUDGET = 60;
const TOTAL_WORK = WORK_END - WORK_START;

const BREAK_OPTIONS = [
    { label: '3 min', minutes: 3, color: 'mint' },
    { label: '5 min', minutes: 5, color: 'sky' },
    { label: '10 min', minutes: 10, color: 'gold' },
    { label: '15 min', minutes: 15, color: 'rose' },
];

interface BreakRecord {
    id: string;
    minutes: number;
    startedAt: string;   // ISO string — safe for JSON
    endedAt?: string;
    completed: boolean;
}

/* Persisted active-break state (survives tab-switch / component remount) */
interface ActiveBreakMeta {
    id: string;
    minutes: number;
    endTime: number;     // Date.now() + duration — absolute timestamp
    startedAt: string;
}

const STORAGE_KEY = 'webmax-productivity';
const ACTIVE_BREAK_KEY = 'webmax-active-break';

/* ──────────────────────────────────────────────
   AUDIO
   ────────────────────────────────────────────── */
function playChime() {
    try {
        const ctx = new AudioContext();
        const notes = [523.25, 659.25, 783.99];
        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.type = 'sine';
            osc.frequency.value = freq;
            const t = ctx.currentTime + i * 0.22;
            gain.gain.setValueAtTime(0, t);
            gain.gain.linearRampToValueAtTime(0.35, t + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
            osc.start(t);
            osc.stop(t + 0.7);
        });
    } catch { /* ignore */ }
}

function sendNotification() {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('¡Descanso terminado! ⏰', {
            body: 'Tu descanso ha concluido. ¡Vuelve al trabajo!',
            icon: '/favicon.ico',
        });
    }
}

/* ──────────────────────────────────────────────
   HELPERS
   ────────────────────────────────────────────── */
function nowMin() {
    const d = new Date();
    return d.getHours() * 60 + d.getMinutes();
}
function pad(n: number) { return String(n).padStart(2, '0'); }
function fmtTime(iso: string) {
    const d = new Date(iso);
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function fmtCountdown(ms: number) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${pad(m)}:${pad(s)}`;
}
function workdayProgress() {
    const cur = nowMin();
    if (cur <= WORK_START) return 0;
    if (cur >= WORK_END) return 100;
    return ((cur - WORK_START) / TOTAL_WORK) * 100;
}

/* ──────────────────────────────────────────────
   COMPONENT
   ────────────────────────────────────────────── */
interface ProductivityProps { onBack: () => void; }

const Productivity: React.FC<ProductivityProps> = ({ onBack }) => {
    const [breaks, setBreaks] = useState<BreakRecord[]>([]);
    const [activeMeta, setActiveMeta] = useState<ActiveBreakMeta | null>(null);
    const [msLeft, setMsLeft] = useState(0);
    const [currentTime, setCurrentTime] = useState('');
    const [notifPerm, setNotifPerm] = useState<NotificationPermission>('default');
    const [flash, setFlash] = useState(false);

    const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const endedRef = useRef(false);   // prevents double-trigger

    /* ── Load today's break log ── */
    useEffect(() => {
        const today = new Date().toDateString();
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const { date, breaks: b } = JSON.parse(raw);
                if (date === today) setBreaks(b as BreakRecord[]);
            }
        } catch { /* ignore */ }

        if ('Notification' in window) setNotifPerm(Notification.permission);
    }, []);

    /* ── Restore active break from localStorage (survives navigation) ── */
    useEffect(() => {
        try {
            const raw = localStorage.getItem(ACTIVE_BREAK_KEY);
            if (!raw) return;
            const meta: ActiveBreakMeta = JSON.parse(raw);
            const remaining = meta.endTime - Date.now();
            if (remaining > 0) {
                // Break still running — restore it
                setActiveMeta(meta);
                setMsLeft(remaining);
            } else {
                // Break already expired while we were away — finish it immediately
                localStorage.removeItem(ACTIVE_BREAK_KEY);
                finishBreak(meta, true);
            }
        } catch { /* ignore */ }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    /* ── Save breaks list ── */
    const saveBreaks = useCallback((b: BreakRecord[]) => {
        setBreaks(b);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
            date: new Date().toDateString(),
            breaks: b,
        }));
    }, []);

    /* ── Finish a break (complete = true / cancelled = false) ── */
    const finishBreak = useCallback((meta: ActiveBreakMeta, completed: boolean) => {
        localStorage.removeItem(ACTIVE_BREAK_KEY);
        const endedAt = new Date().toISOString();

        setBreaks(cur => {
            const updated = cur.map(b =>
                b.id === meta.id ? { ...b, endedAt, completed } : b
            );
            // If the record doesn't exist yet (edge case: restored from storage
            // before the record was saved), add it now
            if (!updated.find(b => b.id === meta.id)) {
                updated.push({
                    id: meta.id, minutes: meta.minutes,
                    startedAt: meta.startedAt, endedAt, completed,
                });
            }
            localStorage.setItem(STORAGE_KEY, JSON.stringify({
                date: new Date().toDateString(),
                breaks: updated,
            }));
            return updated;
        });

        setActiveMeta(null);
        setMsLeft(0);

        if (completed) {
            playChime();
            sendNotification();
            setFlash(true);
            setTimeout(() => setFlash(false), 2000);
        }
    }, []);

    /* ── Tick: calculate countdown from absolute endTime ── */
    useEffect(() => {
        if (tickRef.current) clearInterval(tickRef.current);
        if (!activeMeta) return;

        endedRef.current = false;

        const tick = () => {
            const remaining = activeMeta.endTime - Date.now();
            if (remaining <= 0) {
                if (!endedRef.current) {
                    endedRef.current = true;
                    clearInterval(tickRef.current!);
                    finishBreak(activeMeta, true);
                }
                return;
            }
            setMsLeft(remaining);
        };

        tick(); // immediate update (especially after tab restore)
        tickRef.current = setInterval(tick, 500); // 500ms for smoother display

        return () => { if (tickRef.current) clearInterval(tickRef.current); };
    }, [activeMeta, finishBreak]);

    /* ──  Also check on tab visibility change ── */
    useEffect(() => {
        const onVisible = () => {
            if (document.visibilityState === 'visible' && activeMeta) {
                const remaining = activeMeta.endTime - Date.now();
                if (remaining <= 0 && !endedRef.current) {
                    endedRef.current = true;
                    if (tickRef.current) clearInterval(tickRef.current);
                    finishBreak(activeMeta, true);
                } else {
                    setMsLeft(Math.max(0, remaining));
                }
            }
        };
        document.addEventListener('visibilitychange', onVisible);
        return () => document.removeEventListener('visibilitychange', onVisible);
    }, [activeMeta, finishBreak]);

    /* ── Live clock ── */
    useEffect(() => {
        const tick = () => {
            const d = new Date();
            setCurrentTime(`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`);
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);

    /* ── Start break ── */
    const startBreak = (minutes: number) => {
        if (activeMeta) return;
        const id = Date.now().toString();
        const startedAt = new Date().toISOString();
        const endTime = Date.now() + minutes * 60 * 1000;

        const meta: ActiveBreakMeta = { id, minutes, endTime, startedAt };

        // Save active break meta so it survives tab switches
        localStorage.setItem(ACTIVE_BREAK_KEY, JSON.stringify(meta));

        // Add pending record to history
        const record: BreakRecord = { id, minutes, startedAt, completed: false };
        saveBreaks([...breaks, record]);

        setActiveMeta(meta);
        setMsLeft(minutes * 60 * 1000);
    };

    /* ── Cancel break ── */
    const cancelBreak = () => {
        if (tickRef.current) clearInterval(tickRef.current);
        if (activeMeta) finishBreak(activeMeta, false);
    };

    /* ── Request notification permission ── */
    const requestNotif = async () => {
        if (!('Notification' in window)) return;
        const perm = await Notification.requestPermission();
        setNotifPerm(perm);
    };

    /* ── Derived stats ── */
    const completedBreaks = breaks.filter(b => b.completed);
    const usedMinutes = completedBreaks.reduce((s, b) => s + b.minutes, 0);
    const remainingMinutes = Math.max(0, BREAK_BUDGET - usedMinutes);
    const progress = workdayProgress();
    const budgetPercent = (usedMinutes / BREAK_BUDGET) * 100;
    const isWorkHours = nowMin() >= WORK_START && nowMin() < WORK_END;
    const totalMs = activeMeta ? activeMeta.minutes * 60 * 1000 : 1;

    return (
        <div className={`${styles.container} ${flash ? styles.flash : ''}`}>

            {/* ── Header ── */}
            <div className={styles.header}>
                <button type="button" className={styles.backBtn} onClick={onBack} id="productivity-back">
                    <LuArrowLeft size={18} /> Back to Dashboard
                </button>
                <div className={styles.titleGroup}>
                    <div className={styles.titleIcon}><LuTrendingUp size={22} /></div>
                    <div>
                        <h2 className={styles.title}>Productivity</h2>
                        <p className={styles.subtitle}>Workday 8:00 AM – 5:00 PM</p>
                    </div>
                </div>
                <div className={styles.liveClockWrap}>
                    <span className={styles.liveClock}>{currentTime}</span>
                    {!isWorkHours && <span className={styles.offHours}>Fuera de jornada</span>}
                </div>
            </div>

            {/* ── Workday Progress ── */}
            <div className={styles.card}>
                <div className={styles.cardGlass} />
                <div className={styles.cardInner}>
                    <div className={styles.sectionLabel}><LuTimer size={15} /> Progreso de jornada</div>
                    <div className={styles.workdayBar}>
                        <div className={styles.workdayFill} style={{ width: `${progress}%` }} />
                        <div className={styles.lunchMarker} title="Hora de comer" />
                    </div>
                    <div className={styles.timeLabels}>
                        <span>8:00 AM</span>
                        <span>12:00 PM — Hora de comida</span>
                        <span>5:00 PM</span>
                    </div>
                </div>
            </div>

            {/* ── Break Budget ── */}
            <div className={styles.budgetRow}>
                <div className={`${styles.card} ${styles.budgetCard}`}>
                    <div className={styles.cardGlass} />
                    <div className={styles.cardInner}>
                        <div className={styles.sectionLabel}><LuWaves size={15} /> Presupuesto de descanso</div>
                        <div className={styles.budgetBar}>
                            <div
                                className={`${styles.budgetFill} ${budgetPercent >= 100 ? styles.budgetOver : ''}`}
                                style={{ width: `${Math.min(100, budgetPercent)}%` }}
                            />
                        </div>
                        <div className={styles.budgetNumbers}>
                            <span className={styles.usedMin}>{usedMinutes} min usados</span>
                            <span className={`${styles.remainMin} ${remainingMinutes === 0 ? styles.remainZero : ''}`}>
                                {remainingMinutes} min restantes
                            </span>
                        </div>
                    </div>
                </div>

                <div className={`${styles.card} ${styles.statsCard}`}>
                    <div className={styles.cardGlass} />
                    <div className={styles.cardInner}>
                        <div className={styles.sectionLabel}><LuHistory size={15} /> Hoy</div>
                        <div className={styles.statsGrid}>
                            <div className={styles.statItem}>
                                <span className={styles.statVal}>{completedBreaks.length}</span>
                                <span className={styles.statLbl}>descansos</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statVal}>{usedMinutes}</span>
                                <span className={styles.statLbl}>min usados</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statVal}>{remainingMinutes}</span>
                                <span className={styles.statLbl}>min libres</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Active Timer ── */}
            {activeMeta && (
                <div className={styles.activeTimerCard}>
                    <div className={styles.cardGlass} />
                    <div className={styles.activeInner}>
                        <div className={styles.activeLabel}>
                            <LuCoffee size={18} /> Descanso activo — {activeMeta.minutes} minutos
                        </div>
                        <div className={styles.countdown}>{fmtCountdown(msLeft)}</div>
                        <div className={styles.countdownBar}>
                            <div
                                className={styles.countdownFill}
                                style={{ width: `${(msLeft / totalMs) * 100}%` }}
                            />
                        </div>
                        <button type="button" className={styles.cancelBtn} onClick={cancelBreak}>
                            Cancelar descanso
                        </button>
                    </div>
                </div>
            )}

            {/* ── Start Break Buttons ── */}
            {!activeMeta && (
                <div className={styles.card}>
                    <div className={styles.cardGlass} />
                    <div className={styles.cardInner}>
                        <div className={styles.sectionLabel}><LuCoffee size={15} /> Iniciar descanso</div>
                        {remainingMinutes === 0 && (
                            <p className={styles.budgetWarning}>
                                ⚠️ Has agotado tu presupuesto de descansos para hoy.
                            </p>
                        )}
                        <div className={styles.breakBtns}>
                            {BREAK_OPTIONS.map(opt => {
                                const disabled = opt.minutes > remainingMinutes;
                                return (
                                    <button
                                        key={opt.minutes}
                                        id={`break-btn-${opt.minutes}`}
                                        type="button"
                                        className={`${styles.breakBtn} ${styles[`break_${opt.color}`]} ${disabled ? styles.breakBtnDisabled : ''}`}
                                        onClick={() => !disabled && startBreak(opt.minutes)}
                                        disabled={disabled}
                                        title={disabled ? 'Sin presupuesto suficiente' : `Iniciar ${opt.label}`}
                                    >
                                        <span className={styles.breakBtnTime}>{opt.label}</span>
                                        <span className={styles.breakBtnSub}>descanso</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* ── Notification Banner ── */}
            {notifPerm !== 'granted' && (
                <div className={styles.notifBanner}>
                    <LuBellRing size={16} />
                    <span>Activa las notificaciones para recibir una alerta cuando termine tu descanso.</span>
                    <button type="button" className={styles.notifBtn} onClick={requestNotif}>
                        Activar notificaciones
                    </button>
                </div>
            )}

            {/* ── Break History ── */}
            {breaks.length > 0 && (
                <div className={styles.card}>
                    <div className={styles.cardGlass} />
                    <div className={styles.cardInner}>
                        <div className={styles.sectionLabel}><LuHistory size={15} /> Historial de hoy</div>
                        <div className={styles.historyList}>
                            {[...breaks].reverse().map(br => (
                                <div
                                    key={br.id}
                                    className={`${styles.historyItem} ${br.completed ? styles.historyDone : styles.historyCancelled}`}
                                >
                                    <div className={styles.historyIcon}>
                                        {br.completed ? <LuCircleCheck size={16} /> : <LuCoffee size={16} />}
                                    </div>
                                    <div className={styles.historyInfo}>
                                        <span className={styles.historyDuration}>{br.minutes} min</span>
                                        <span className={styles.historyTime}>
                                            {fmtTime(br.startedAt)}{br.endedAt ? ` → ${fmtTime(br.endedAt)}` : ' (activo)'}
                                        </span>
                                    </div>
                                    <span className={styles.historyStatus}>
                                        {br.completed ? 'completado' : br.endedAt ? 'cancelado' : 'en curso'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Productivity;
