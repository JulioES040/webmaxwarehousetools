'use client';

import React, { useState } from 'react';
import styles from './DateReplacer.module.css';

interface DateReplacerProps {
    onBack: () => void;
}

const DateReplacer: React.FC<DateReplacerProps> = ({ onBack }) => {
    const [inputText, setInputText] = useState('');
    const [outputText, setOutputText] = useState('');
    const [replaced, setReplaced] = useState(false);
    const [count, setCount] = useState(0);

    const getTodayFormatted = (): string => {
        const now = new Date();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const year = now.getFullYear();
        return `${month}-${day}-${year}`;
    };

    const handleReplace = () => {
        if (!inputText.trim()) return;

        const today = getTodayFormatted();

        // Match dates in formats: MM-DD-YYYY, MM/DD/YYYY, DD-MM-YYYY, DD/MM/YYYY
        // Also YYYY-MM-DD, YYYY/MM/DD
        const dateRegex = /\b(\d{1,2})[-/](\d{1,2})[-/](\d{4})\b|\b(\d{4})[-/](\d{1,2})[-/](\d{1,2})\b/g;

        let matchCount = 0;
        const result = inputText.replace(dateRegex, () => {
            matchCount++;
            return today;
        });

        setOutputText(result);
        setCount(matchCount);
        setReplaced(true);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(outputText);
    };

    const handleClear = () => {
        setInputText('');
        setOutputText('');
        setReplaced(false);
        setCount(0);
    };

    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText();
            setInputText(text);
            setReplaced(false);
        } catch {
            // Clipboard API not available
        }
    };

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.header}>
                <button
                    type="button"
                    className={styles.backBtn}
                    onClick={onBack}
                    id="date-replacer-back"
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <line x1="19" y1="12" x2="5" y2="12" />
                        <polyline points="12 19 5 12 12 5" />
                    </svg>
                    Back to Dashboard
                </button>
                <div className={styles.titleGroup}>
                    <div className={styles.titleIcon}>
                        <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                            <path d="M8 14h.01" />
                            <path d="M12 14h.01" />
                            <path d="M16 14h.01" />
                            <path d="M8 18h.01" />
                            <path d="M12 18h.01" />
                        </svg>
                    </div>
                    <div>
                        <h2 className={styles.title}>Date Replacer</h2>
                        <p className={styles.subtitle}>
                            Paste your text with old dates and replace them all with today&apos;s date.
                        </p>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className={styles.content}>
                {/* Input Panel */}
                <div className={styles.panel}>
                    <div className={styles.panelHeader}>
                        <span className={styles.panelLabel}>Input Text</span>
                        <div className={styles.panelActions}>
                            <button
                                type="button"
                                className={styles.actionBtn}
                                onClick={handlePaste}
                                title="Paste from clipboard"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2" />
                                    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                                </svg>
                                Paste
                            </button>
                            <button
                                type="button"
                                className={styles.actionBtn}
                                onClick={handleClear}
                                title="Clear all"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="3 6 5 6 21 6" />
                                    <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                                </svg>
                                Clear
                            </button>
                        </div>
                    </div>
                    <textarea
                        id="date-replacer-input"
                        className={styles.textarea}
                        value={inputText}
                        onChange={(e) => {
                            setInputText(e.target.value);
                            setReplaced(false);
                        }}
                        placeholder={`Paste your text here, for example:\n\nRejected.Reason:canceled on ACE Requester: USER Date: 02-24-2026\nRejected.Reason:ASIN removed Requester: USER Date: 02-25-2026\nRejected.Reason:different product Requester:USER Date:02-24-2026`}
                        rows={12}
                    />
                </div>  

                {/* Action Button */}
                <div className={styles.replaceSection}>
                    <button
                        id="date-replacer-btn"
                        type="button"
                        className={styles.replaceBtn}
                        onClick={handleReplace}
                        disabled={!inputText.trim()}
                    >
                        <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="1 4 1 10 7 10" />
                            <polyline points="23 20 23 14 17 14" />
                            <path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15" />
                        </svg>
                        Replace all dates with today
                    </button>
                    <span className={styles.todayLabel}>
                        Today: <strong>{getTodayFormatted()}</strong>
                    </span>
                </div>

                {/* Output Panel */}
                {replaced && (
                    <div className={`${styles.panel} ${styles.outputPanel}`}>
                        <div className={styles.panelHeader}>
                            <span className={styles.panelLabel}>
                                Output
                                <span className={styles.countBadge}>{count} date{count !== 1 ? 's' : ''} replaced</span>
                            </span>
                            <div className={styles.panelActions}>
                                <button
                                    type="button"
                                    className={`${styles.actionBtn} ${styles.copyBtn}`}
                                    onClick={handleCopy}
                                    title="Copy result"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                                    </svg>
                                    Copy
                                </button>
                            </div>
                        </div>
                        <div className={styles.outputArea} id="date-replacer-output">
                            {outputText.split('\n').map((line, i) => (
                                <div key={i} className={styles.outputLine}>
                                    <span className={styles.lineNumber}>{i + 1}</span>
                                    <span className={styles.lineText}>{line}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DateReplacer;
