'use client';

import React from 'react';
import { Badge, Heading, Text, GlowOrb } from '@/components/atoms';
import { HeroActions, StatItem } from '@/components/molecules';
import styles from './Hero.module.css';

interface HeroStat {
    value: string;
    label: string;
}

interface HeroProps {
    badge?: string;
    title: string;
    highlight?: string;
    subtitle?: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    stats?: HeroStat[];
    onPrimaryClick?: () => void;
    onSecondaryClick?: () => void;
}

const Hero: React.FC<HeroProps> = ({
    badge = 'Welcome',
    title,
    highlight,
    subtitle,
    description,
    primaryCta,
    secondaryCta,
    stats = [],
    onPrimaryClick,
    onSecondaryClick,
}) => {
    return (
        <section id="hero" className={styles.hero}>
            {/* Background decorations */}
            <div className={styles.bgPattern} aria-hidden="true" />
            <div className={styles.gridOverlay} aria-hidden="true" />
            <GlowOrb color="accent" size="lg" className={styles.orbTopRight} />
            <GlowOrb color="primary" size="md" className={styles.orbBottomLeft} />
            <GlowOrb color="secondary" size="sm" className={styles.orbCenter} />

            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    {/* Badge */}
                    <div className={styles.badgeWrapper}>
                        <Badge variant="light" id="hero-badge">
                            <span className={styles.badgeDot} />
                            {badge}
                        </Badge>
                    </div>

                    {/* Heading */}
                    <div className={styles.headingGroup}>
                        <Heading as="h1" size="hero" color="white" id="hero-title">
                            {title}
                            {highlight && (
                                <>
                                    <br />
                                    <span className={styles.highlight}>{highlight}</span>
                                </>
                            )}
                        </Heading>
                        {subtitle && (
                            <Text size="lg" color="muted" weight="light" className={styles.subtitle}>
                                {subtitle}
                            </Text>
                        )}
                    </div>

                    {/* Description */}
                    <Text
                        size="md"
                        color="muted"
                        weight="regular"
                        className={styles.description}
                        id="hero-description"
                    >
                        {description}
                    </Text>

                    {/* CTA Buttons */}
                    <div className={styles.ctaWrapper}>
                        <HeroActions
                            primaryLabel={primaryCta}
                            secondaryLabel={secondaryCta}
                            onPrimaryClick={onPrimaryClick}
                            onSecondaryClick={onSecondaryClick}
                        />
                    </div>

                    {/* Stats */}
                    {stats.length > 0 && (
                        <div className={styles.statsBar}>
                            {stats.map((stat, index) => (
                                <StatItem
                                    key={index}
                                    value={stat.value}
                                    label={stat.label}
                                    id={`hero-stat-${index}`}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Right side visual element */}
                <div className={styles.visual}>
                    <div className={styles.visualCard}>
                        <div className={styles.cardGlow} />
                        <div className={styles.cardContent}>
                            <div className={styles.cardDots}>
                                <span className={styles.dot} style={{ background: '#ff5f57' }} />
                                <span className={styles.dot} style={{ background: '#ffbd2e' }} />
                                <span className={styles.dot} style={{ background: '#28c840' }} />
                            </div>
                            <div className={styles.cardLines}>
                                <div className={styles.codeLine}>
                                    <span className={styles.codeKeyword}>const</span>{' '}
                                    <span className={styles.codeVar}>future</span>{' '}
                                    <span className={styles.codeOp}>=</span>{' '}
                                    <span className={styles.codeFunc}>create</span>
                                    <span className={styles.codeParen}>(</span>
                                    <span className={styles.codeString}>&quot;innovation&quot;</span>
                                    <span className={styles.codeParen}>)</span>
                                    <span className={styles.codeOp}>;</span>
                                </div>
                                <div className={styles.codeLine}>
                                    <span className={styles.codeKeyword}>await</span>{' '}
                                    <span className={styles.codeVar}>future</span>
                                    <span className={styles.codeOp}>.</span>
                                    <span className={styles.codeFunc}>transform</span>
                                    <span className={styles.codeParen}>(</span>
                                    <span className={styles.codeString}>&quot;ideas&quot;</span>
                                    <span className={styles.codeParen}>)</span>
                                    <span className={styles.codeOp}>;</span>
                                </div>
                                <div className={styles.codeLine}>
                                    <span className={styles.codeKeyword}>return</span>{' '}
                                    <span className={styles.codeVar}>future</span>
                                    <span className={styles.codeOp}>.</span>
                                    <span className={styles.codeFunc}>deploy</span>
                                    <span className={styles.codeParen}>(</span>
                                    <span className={styles.codeParen}>)</span>
                                    <span className={styles.codeOp}>;</span>
                                </div>
                            </div>
                            <div className={styles.cardOutput}>
                                <span className={styles.outputPrefix}>→</span>
                                <span className={styles.outputText}>Success: Ready to launch 🚀</span>
                            </div>
                        </div>
                    </div>

                    {/* Floating elements */}
                    <div className={styles.floatingBadge1}>
                        <div className={styles.floatIcon}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                            </svg>
                        </div>
                        <div className={styles.floatInfo}>
                            <span className={styles.floatLabel}>Performance</span>
                            <span className={styles.floatValue}>+99.9%</span>
                        </div>
                    </div>

                    <div className={styles.floatingBadge2}>
                        <div className={styles.floatIcon2}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                                <polyline points="17 6 23 6 23 12" />
                            </svg>
                        </div>
                        <div className={styles.floatInfo}>
                            <span className={styles.floatLabel}>Growth</span>
                            <span className={styles.floatValue}>↑ 420%</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom wave divider */}
            <div className={styles.waveDivider} aria-hidden="true">
                <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className={styles.waveSvg}>
                    <path
                        d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,30 1440,60 L1440,120 L0,120 Z"
                        fill="var(--color-light-warm)"
                    />
                </svg>
            </div>
        </section>
    );
};

export default Hero;
