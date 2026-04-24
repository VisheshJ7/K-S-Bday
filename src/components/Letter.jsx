import useReveal from '../hooks/useReveal.js'

export default function Letter() {
    const r1 = useReveal()
    const r2 = useReveal()
    const r3 = useReveal()

    return (
        <section className="letter-section">
            <div className="letter-inner">

                <div ref={r1} className="reveal">
                    <span className="section-label">A letter for you</span>
                    <p className="letter-salutation">Happy Birthday, Krisha.</p>
                </div>

                <div ref={r2} className="reveal letter-body">
                    <p>
                        I have been thinking about what to say all week. People get lucky in life,
                        but I've won the jackpot since the day I met you. I wanted to let you know
                        that it doesn't matter how many mistakes you make and how deep a hell hole
                        you dig for yourselves, <strong>I will jump into that hole with you.</strong>
                    </p>

                    <p>
                        You give me reasons to believe that people actually do something for you
                        without asking anything in return. Thank you for merely existing and giving
                        me a reason to be kind, selfless and worthy of someone's love. I hope
                        whatever pain you receive, we share it evenly, and I hope whatever Joy we
                        receive, <strong>God's favour is biased towards you.</strong>
                    </p>

                    <p>
                        I miss you — not as a passing feeling, not the way you miss a song you
                        haven't heard in a while. I miss you the way you miss something that belongs
                        in the room and isn't there. It's a specific absence. You would know it if
                        you could feel it from there.
                    </p>

                    <p>
                        And whatever you are going through right now — I know some of it. I know
                        enough to say this: <strong>you are not carrying it alone.</strong> Even
                        when the nights there are quiet, and the distance feels like it has weight —
                        I am here. I am not going anywhere.
                    </p>
                </div>

                <div ref={r3} className="reveal">
                    <div className="letter-sign">
                        I Love You, K.<br />
                        <em style={{ fontSize: '0.9em', opacity: 0.8 }}>— Your's Truly, V </em>
                    </div>
                </div>

            </div>
        </section>
    )
}
