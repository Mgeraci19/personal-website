import Head from 'next/head';
import data from '../data/keyboard.json';
import styles from '../styles/Keyboard.module.css';

// Voyager column stagger in px, mirrored on the right half.
const STAGGER = [20, 20, 12, 0, 12, 20];

function Key({ k, thumb }) {
    const cls = [styles.key];
    if (thumb) cls.push(styles.thumb);
    if (k && typeof k === 'object' && k.type === 'held') {
        cls.push(styles.held);
        return <div className={cls.join(' ')}><span>held</span></div>;
    }
    const tap = k && typeof k === 'object' ? k.t || '' : k || '';
    const hold = k && typeof k === 'object' ? k.h || '' : '';
    if (!tap && !hold) cls.push(styles.empty);
    if (String(tap).length > 7) cls.push(styles.long);
    return (
        <div className={cls.join(' ')}>
            <span>{tap}</span>
            {hold && <span className={styles.hold}>{hold}</span>}
        </div>
    );
}

function Half({ keys, side }) {
    const thumbs = side === 0 ? keys.slice(48, 50) : keys.slice(50, 52);
    return (
        <div className={`${styles.half} ${side === 0 ? styles.left : styles.right}`}>
            <div className={styles.cols}>
                {[0, 1, 2, 3, 4, 5].map((c) => (
                    <div
                        key={c}
                        className={styles.col}
                        style={{ paddingTop: side === 0 ? STAGGER[c] : STAGGER[5 - c] }}
                    >
                        {[0, 1, 2, 3].map((r) => (
                            <Key key={r} k={keys[r * 12 + side * 6 + c]} />
                        ))}
                    </div>
                ))}
            </div>
            <div className={styles.thumbs}>
                <Key k={thumbs[0]} thumb />
                <Key k={thumbs[1]} thumb />
            </div>
        </div>
    );
}

export default function Keyboard() {
    return (
        <>
            <Head>
                <title>Keyboard</title>
                <meta name="description" content="ZSA Voyager QMK layer map: QWERTY, home-row mods, three thumb layers." />
            </Head>
            <h1>Keyboard</h1>
            <p>
                A ZSA Voyager with hand-edited QMK firmware. QWERTY with home-row mods, and three hold
                layers on the thumbs.
            </p>
            <div className={styles.legend}>
                <span><i style={{ background: 'var(--kb-nav)' }} /><b>Space</b> hold → NAV</span>
                <span><i style={{ background: 'var(--kb-win)' }} /><b>Enter</b> hold → WIN</span>
                <span><i style={{ background: 'var(--kb-num)' }} /><b>Backspace</b> hold → NUM</span>
            </div>

            {data.layers.map((layer) => (
                <section key={layer.name} className={`${styles.layer} ${styles[layer.name.toLowerCase()]}`}>
                    <header className={styles.layerHead}>
                        <span className={styles.layerName}>{layer.name}</span>
                        <span className={styles.how}>{layer.how}</span>
                    </header>
                    <p className={styles.note}>{layer.note}</p>
                    <div className={styles.boardWrap}>
                        <div className={styles.board}>
                            <Half keys={layer.keys} side={0} />
                            <Half keys={layer.keys} side={1} />
                        </div>
                    </div>
                    {layer.name === 'BASE' && (
                        <div className={styles.combos}>
                            <div className={styles.combosTitle}>Combos (press the two keys together)</div>
                            <ul>
                                {data.combos.map((c) => (
                                    <li key={c.keys.join('+')}>
                                        <span className={styles.comboKeys}>{c.keys.join('+')}</span>
                                        {c.action}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </section>
            ))}

            <section className={styles.layer}>
                <header className={styles.layerHead}>
                    <span className={styles.layerName}>Tuning</span>
                </header>
                <ul className={styles.tuning}>
                    <li><b>Chordal Hold:</b> a home-row key becomes a modifier only when the next key is on the other hand.</li>
                    <li><b>Permissive Hold:</b> a quick thumb hold and a tap resolve as layer + key.</li>
                    <li><b>Flow Tap (150 ms):</b> home-row keys are always letters during fast typing.</li>
                    <li><b>Layer lock:</b> hold 1 or 2 on the base layer to lock NUM or NAV. The top-left key unlocks.</li>
                </ul>
            </section>

            <details className={styles.source}>
                <summary>keymap.c</summary>
                <pre><code>{data.source}</code></pre>
            </details>
        </>
    );
}
