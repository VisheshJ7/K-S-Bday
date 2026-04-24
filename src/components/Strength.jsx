import useReveal from '../hooks/useReveal.js'

export default function Strength() {
    const r1 = useReveal()
    const r2 = useReveal()
    const r3 = useReveal()
    const r4 = useReveal()

    return (
        <section className="strength-section">
            <div className="strength-inner">

                <div ref={r1} className="reveal">
                    <span className="section-label">For when it gets hard</span>
                    <h2 className="strength-heading">
                        You are stronger<br />than this moment.
                    </h2>
                </div>

                <div ref={r2} className="reveal strength-body">
                    <p>
                        I'm not going to tell you it isn't hard. I know it is. I know there are
                        days when the quiet is a specific kind of loud, and being far
                        from family makes everything cost a little more — more energy, more
                        courage, more of yourself than you expected to give.
                    </p>
                    <p>
                        You don't have to pretend otherwise. Not here, not with me.
                    </p>
                </div>

                <div ref={r3} className="reveal">
                    <blockquote className="strength-quote">
                        "What she is carrying is real. And she is not carrying it alone."
                    </blockquote>
                </div>

                <div ref={r4} className="reveal strength-body">
                    <p>
                        But I want you to also know this: the fact that you are still here, still
                        going, still picking up the day and doing what needs doing — that is not
                        a small thing. That is, in fact, <strong>the whole thing.</strong>
                    </p>
                    <p>
                        You are not failing. You are moving through something difficult, quietly,
                        with more grace than you give yourself credit for. And on the other side
                        of this chapter is something that will make sense of all of it. I genuinely
                        believe that. I believe it about you.
                    </p>
                </div>

            </div>
        </section>
    )
}
