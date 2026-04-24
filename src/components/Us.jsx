import useReveal from '../hooks/useReveal.js'

// Together photos — updated set. Main portrait kept the same.
const togetherPhotos = [
    { src: '/photos/together/IMG_6696.jpg', rot: '-1.5deg' },
    { src: '/photos/together/IMG_4080_Original.JPG', rot: '2deg' },
    { src: '/photos/together/4DCF2649-0523-411A-9D0F-49D3D2C5D88A.jpg', rot: '-1deg' },
    { src: '/photos/together/F115F648-89A1-4B36-8C71-0A616D7EA8E4.JPG', rot: '1.5deg' },
    { src: '/photos/together/IMG_2750.PNG', rot: '-0.5deg' },
    { src: '/photos/together/IMG_3991_Original.JPG', rot: '2.5deg' },
]

export default function Us() {
    const r1 = useReveal()
    const r2 = useReveal()
    const r3 = useReveal()

    return (
        <section className="us-section">
            <div className="us-inner">

                <div ref={r1} className="reveal">
                    <span className="section-label">Us</span>
                    <p className="us-intro">
                        "You are the kind of person people don't forget.
                        The kind who makes the room feel different just by being in it.
                        I have proof."
                    </p>
                </div>

                {/* Main together photo — full width editorial — kept the same */}
                <div ref={r2} className="reveal us-photo-block">
                    <img
                        src="/photos/together/8FBFAF82-7BCD-4988-87FB-1C3B830723D5.JPG"
                        alt="Us together"
                    />
                    <p className="us-photo-caption">
                        This one. This is my favourite kind of us.
                    </p>
                </div>

                {/* Polaroid cluster — more together moments */}
                <div ref={r3} className="reveal" style={{ marginTop: '48px' }}>
                    <div className="collage-grid polaroid-row">
                        {togetherPhotos.slice(0, 3).map((p, i) => (
                            <div key={i} className="polaroid" style={{ '--rot': p.rot }}>
                                <img src={p.src} alt="Us together" />
                            </div>
                        ))}
                    </div>
                    <div className="collage-grid polaroid-row" style={{ marginTop: '20px' }}>
                        {togetherPhotos.slice(3).map((p, i) => (
                            <div key={i} className="polaroid" style={{ '--rot': p.rot }}>
                                <img src={p.src} alt="Us together" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="us-text reveal" ref={useReveal()}>
                    <p>
                        These are not decoration. These are evidence — of real moments,
                        real laughter, real love. Of a friendship that doesn't care
                        how many time zones are between us.
                    </p>
                    <p>
                        <em>"Distance is real, and so is love."</em> Both of those things
                        are true right now. And when you feel only the first one — come back
                        here. Look at these. Remember that someone, somewhere, is smiling at
                        the exact same photos right now and missing you more than words can hold.
                    </p>
                </div>

            </div>
        </section>
    )
}
