import { useState, useEffect } from 'react'
import useReveal from '../hooks/useReveal.js'

// Target: July 10, 2026 — when Krisha comes home
const JULY_DATE = new Date('2026-07-10T00:00:00')

function getDaysLeft() {
    const now = new Date()
    const diff = JULY_DATE - now
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

export default function UntilJuly() {
    const [days, setDays] = useState(getDaysLeft())
    const r1 = useReveal()
    const r2 = useReveal()
    const r3 = useReveal()
    const r4 = useReveal()

    useEffect(() => {
        const id = setInterval(() => setDays(getDaysLeft()), 60000)
        return () => clearInterval(id)
    }, [])

    return (
        <section className="july-section">
            <div className="july-inner">

                <div ref={r1} className="reveal">
                    <span className="section-label">Until we meet again</span>
                    <h2 className="july-heading">July.</h2>
                </div>

                <div ref={r2} className="reveal july-body">
                    <p>
                        Here is what I know: you are coming home in July. That is a real
                        thing. Not a maybe, not a "hopefully" — a date on a calendar, a
                        flight that exists, a reunion that is already happening in slow motion
                        from both ends.
                    </p>
                    <p>
                        I am a fool while choosing a perfect someting for you, but I have a list
                        of things that I want to do with you once you are here. I swear to god, you
                        will run out of things to carry with you. I am sorry for not sending something in
                        person, but I promise I will make it up to you when you are here. I miss you so much.
                        I can't wait to hug you and never let you go.
                    </p>
                </div>

                <div ref={r3} className="reveal">
                    <div className="countdown-block">
                        <div className="countdown-number">{days}</div>
                        <div className="countdown-label">days until July</div>
                    </div>
                </div>

                <div ref={r4} className="reveal">
                    <div className="july-body">
                        <p>
                            That number will keep getting smaller. Every single day it gets smaller.
                            And on the day it hits zero, I will be at the gate with too many feelings
                            and very little composure. You've been warned.
                        </p>
                    </div>

                    <p className="july-closing">
                        Happy Birthday, Krisha.<br />
                        <em>We are both just counting down now.</em>
                    </p>
                </div>

            </div>
        </section>
    )
}
