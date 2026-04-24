import useReveal from '../hooks/useReveal.js'

export default function Opening() {
    const revealRef = useReveal()

    return (
        <>
            {/* Full screen name section */}
            <section className="opening">
                <h1 className="opening-name">Krisha</h1>

                <p className="opening-line">
                    This is for you. All of it — from here,<br />
                    from me, across every kilometre between us.
                </p>

                <div className="opening-scroll-hint">
                    <span>Keep reading</span>
                    <div className="scroll-line" />
                </div>
            </section>

            {/* Portrait photo below */}
            <div className="section-full" style={{ background: 'var(--parchment)', paddingBottom: 0 }}>
                <div ref={revealRef} className="opening-photo-wrap reveal">
                    <img
                        className="opening-portrait"
                        src="/photos/updated/intro_potrait.jpg"
                        alt="Krisha"
                    />
                    <p className="opening-photo-caption">
                        You looked like that. You still do. Effortlessly.
                    </p>
                </div>
            </div>
        </>
    )
}
